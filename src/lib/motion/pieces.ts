/**
 * How each kind of element moves. A piece is built once, then given a progress
 * p from 0 (just off screen) to 1 (at rest), and q from 0 to 1 as it leaves.
 * The real text always stays in the page; pieces are copies laid over it.
 */
export type Piece = { set: (p: number, q: number) => void; undo: () => void };
type Build = (node: HTMLElement) => Piece;

const clamp = (x: number) => Math.min(1, Math.max(0, x));
export const ease = (x: number) => 1 - (1 - clamp(x)) ** 4;
/** Progress of part i of n when the parts start one after another. */
const part = (p: number, i: number, n: number, overlap = 0.6) =>
  ease((p - (n > 1 ? (i / (n - 1)) * (1 - overlap) : 0)) / overlap);
/** A fixed scatter, so a replayed scroll looks the same. */
const scatter = (i: number) => {
  const x = Math.sin(i * 127.1 + 11.7) * 43758.5453;
  return x - Math.floor(x);
};

const layerFor = (node: HTMLElement) => {
  const layer = document.createElement("span");
  layer.className = "piece-layer";
  layer.setAttribute("aria-hidden", "true");
  node.classList.add("piece");
  return layer;
};

/** Copies of the text, each showing one strip of it. */
const strips = (
  node: HTMLElement,
  clips: string[],
  place: (p: number, i: number, q: number) => string,
  extra?: (layer: HTMLElement) => (p: number, q: number) => void,
): Piece => {
  const layer = layerFor(node);
  const source = document.createElement("span");
  source.innerHTML = node.innerHTML.replace(/<\/?a\b[^>]*>/g, "");
  const parts = clips.map((clip) => {
    const strip = source.cloneNode(true) as HTMLElement;
    strip.style.clipPath = clip;
    layer.append(strip);
    return strip;
  });
  const more = extra?.(layer);
  node.append(layer);
  let state = "";
  return {
    set: (p, q) => {
      const next = p >= 1 && q <= 0 ? "rest" : "cut";
      if (next !== state) node.dataset.piece = state = next;
      if (next === "rest") return;
      layer.style.visibility = p > 0 ? "" : "hidden";
      parts.forEach((strip, i) => (strip.style.transform = place(p, i, q)));
      more?.(p, q);
    },
    undo: () => {
      layer.remove();
      node.classList.remove("piece");
      delete node.dataset.piece;
    },
  };
};

const rows = (n: number) =>
  Array.from({ length: n }, (_, i) => {
    const from = i === 0 ? -20 : (i / n) * 100;
    const to = i === n - 1 ? -20 : 100 - ((i + 1) / n) * 100 - 0.4;
    return `inset(${from}% -30% ${to}% -30%)`;
  });
const columns = (n: number) =>
  Array.from({ length: n }, (_, i) => {
    const from = i === 0 ? -4 : (i / n) * 100;
    const to = i === n - 1 ? -4 : 100 - ((i + 1) / n) * 100 - 0.15;
    return `inset(-20% ${to}% -20% ${from}%)`;
  });

/** The headline is cut into strips that slide apart as the page moves on. */
const shear: Build = (node) => {
  const n = 9;
  return strips(node, rows(n), (_, i, q) => {
    const side = i % 2 ? 1 : -1;
    const reach = 6 + 38 * scatter(i);
    return `translate3d(${side * reach * q ** 1.4}vw, ${(i - n / 2) * q * 0.35}em, 0)`;
  });
};

/** Upright slats that turn from edge-on to flat, like the fins of the drum. */
const slats: Build = (node) => {
  const n = 16;
  return strips(node, columns(n), (p, i, q) => {
    const turn = (1 - part(p, i, n, 0.5)) * 88 - q * 60;
    const across = ((i + 0.5) / n) * 100;
    return `perspective(60rem) translateX(${across - 50}%) rotateY(${turn}deg) translateX(${50 - across}%) translateY(${q * (scatter(i) - 0.5) * 60}%)`;
  });
};

/** Strips arriving from both sides and closing on each other. */
const shuttle: Build = (node) => {
  const n = 7;
  return strips(node, rows(n), (p, i, q) => {
    const side = i % 2 ? 1 : -1;
    const x = (1 - part(p, i, n, 0.7)) * (30 + 50 * scatter(i)) - q * 20 * scatter(i + 3);
    return `translate3d(${side * x}vw, 0, 0)`;
  });
};

/** One diagonal cut. The halves slide along it into register. */
const guillotine: Build = (node) =>
  strips(
    node,
    [
      "polygon(-5% -20%, 64% -20%, 36% 120%, -5% 120%)",
      "polygon(63.7% -20%, 105% -20%, 105% 120%, 35.7% 120%)",
    ],
    (p, i, q) => {
      const away = ((1 - ease(p)) * 0.75 - q * 0.3) * (i ? -1 : 1);
      return `translate3d(${-28 * away}%, ${140 * away}%, 0)`;
    },
    (layer) => {
      const cut = document.createElement("i");
      cut.className = "piece-cut";
      layer.append(cut);
      return (p, q) => {
        const lit = Math.sin(clamp(q > 0 ? 1 - q : p) * Math.PI);
        cut.style.opacity = String(lit);
        cut.style.transform = `scaleY(${0.2 + lit})`;
      };
    },
  );

/** Slats falling into place at different heights. */
const drop: Build = (node) => {
  const n = 22;
  return strips(node, columns(n), (p, i, q) => {
    const fall = 1 - part(p, scatter(i) * n, n, 0.55);
    return `translate3d(0, ${-fall * (90 + 150 * scatter(i + 5)) + q * 80 * (scatter(i) - 0.5)}%, 0) scaleY(${1 + fall * 0.8})`;
  }, (layer) => {
    /* Kept inside the line, so nothing falls across the text above it. */
    layer.classList.add("piece-clip");
    return () => undefined;
  });
};

/** Characters roll up to their value like the wheels of a counter. */
const roll: Build = (node) => {
  const text = node.textContent ?? "";
  const layer = layerFor(node);
  layer.classList.add("piece-roll");
  const wheels = Array.from(text).map((letter, i) => {
    const wheel = document.createElement("span");
    const strip = document.createElement("span");
    const digit = /\d/.test(letter);
    const reel = digit
      ? Array.from({ length: 7 }, (_, k) => String((Number(letter) + 6 - k + 10) % 10)).reverse()
      : [letter, "", ""];
    reel.forEach((mark) => {
      const cell = document.createElement("b");
      cell.textContent = mark === " " ? "\u00a0" : mark;
      strip.append(cell);
    });
    wheel.append(strip);
    layer.append(wheel);
    return { strip, size: reel.length, i };
  });
  node.append(layer);
  let state = "";
  return {
    set: (p) => {
      const next = p >= 1 ? "rest" : "cut";
      if (next !== state) node.dataset.piece = state = next;
      if (next === "rest") return;
      wheels.forEach(({ strip, size, i }) => {
        const left = 1 - part(p, i, wheels.length, 0.6);
        strip.style.transform = `translate3d(0, ${(-left * (size - 1) * 100) / size}%, 0)`;
      });
    },
    undo: () => {
      layer.remove();
      node.classList.remove("piece");
      delete node.dataset.piece;
    },
  };
};

/** A picture closed from separate blades. */
const louvre: Build = (node) => {
  const image = node.querySelector("img");
  const n = innerWidth < 760 ? 8 : 14;
  const layer = document.createElement("span");
  layer.className = "louvre";
  const blades = Array.from({ length: n }, (_, i) => {
    const blade = document.createElement("i");
    blade.style.cssText = `left:${(i / n) * 100}%;width:${100 / n + 0.1}%;background-size:${n * 100}% 100%;background-position:${(i / (n - 1)) * 100}% 0`;
    layer.append(blade);
    return blade;
  });
  let ready = false;
  const fill = () => {
    if (!image || ready) return;
    ready = true;
    blades.forEach((blade) => (blade.style.backgroundImage = `url(${image.currentSrc || image.src})`));
  };
  image?.parentElement?.append(layer);
  let state = "";
  return {
    set: (p) => {
      if (p > 0) fill();
      const next = p >= 1 ? "rest" : "cut";
      if (next !== state) node.dataset.piece = state = next;
      if (next === "rest") return;
      blades.forEach((blade, i) => {
        const open = 1 - part(p, i, n, 0.5);
        blade.style.transform = `perspective(50rem) translate3d(${open * 60}%, 0, ${-open * 12}rem) rotateY(${-open * 92}deg)`;
      });
    },
    undo: () => {
      layer.remove();
      delete node.dataset.piece;
    },
  };
};

/** One line that is many: copies fold back into the single one. */
const echo: Build = (node) => {
  const n = 7;
  const all = Array.from({ length: n }, () => "inset(-20% -30%)");
  const piece = strips(node, all, (p, i, q) => {
    const come = 1 - ease(p);
    const back = n - 1 - i;
    return `translate3d(0, ${back * (come * 52 - q * 34)}%, 0) scale(${1 - back * (come + q) * 0.05})`;
  });
  const copies = Array.from(node.querySelectorAll<HTMLElement>(":scope > .piece-layer > span"));
  copies.forEach((copy, i) => {
    copy.style.opacity = i === n - 1 ? "1" : String(0.08 + 0.3 * (i / n) ** 2);
    copy.style.transformOrigin = "0 50%";
  });
  return piece;
};

/** A voice going through the line: upright strips on a wave that dies down. */
const wave: Build = (node) => {
  const n = 34;
  return strips(node, columns(n), (p, i, q) => {
    const far = i / n;
    const swell = (1 - ease(p)) * 95 + q * 80;
    return `translate3d(0, ${swell * Math.sin(far * 13 - p * 7 + q * 9) * (0.35 + far * 0.65)}%, 0)`;
  });
};

/** Lines turned over like pages, from the top down. */
const riffle: Build = (node) => {
  const n = 8;
  return strips(node, rows(n), (p, i, q) => {
    const turn = (1 - part(p, i, n, 0.5)) * -100 + part(q, n - 1 - i, n, 0.6) * 84;
    const hinge = (i / n) * 100 - 50;
    return `perspective(34rem) translateY(${hinge}%) rotateX(${turn}deg) translateY(${-hinge}%)`;
  });
};

/** The opening photograph is cut into blades that slide apart as it leaves. */
const blinds: Build = (node) => {
  const image = node.querySelector("img");
  const n = innerWidth < 760 ? 7 : 16;
  const layer = document.createElement("span");
  layer.className = "blinds";
  layer.setAttribute("aria-hidden", "true");
  const blades = Array.from({ length: n }, (_, i) => {
    const blade = document.createElement("i");
    const slice = document.createElement("img");
    slice.src = image?.currentSrc || image?.src || "";
    slice.alt = "";
    slice.style.cssText = `width:${n * 100}%;left:${-i * 100}%`;
    blade.style.cssText = `left:${(i / n) * 100}%;width:${100 / n + 0.1}%`;
    blade.append(slice);
    layer.append(blade);
    return blade;
  });
  image?.parentElement?.append(layer);
  let state = "";
  return {
    set: (_, q) => {
      const next = q <= 0 ? "rest" : "cut";
      if (next !== state) node.dataset.piece = state = next;
      if (next === "rest") return;
      blades.forEach((blade, i) => {
        const go = part(q, i, n, 0.7) * 0.4 + q * 0.6;
        blade.style.transform = `translate3d(0, ${(i % 2 ? 1 : -1) * go * (30 + 55 * scatter(i))}%, 0)`;
      });
    },
    undo: () => {
      layer.remove();
      delete node.dataset.piece;
    },
  };
};

/** A chart that is struck by the light: each blade shoots up as it passes. */
const fins: Build = (node) => {
  const blades = Array.from(node.querySelectorAll<SVGRectElement>("rect"));
  const n = blades.length;
  const life = new AbortController();
  const over = node.closest("a") ?? node;
  let state = "";
  const lift = (x: number | null) =>
    blades.forEach((blade, i) => {
      const gap = x === null ? 9 : (i + 0.5) / n - x;
      const near = Math.exp(-((gap * 11) ** 2));
      blade.style.transform = near > 0.02 ? `scaleY(${1 + near * 0.45})` : "";
      blade.toggleAttribute("data-hot", x !== null && Math.abs(gap) < 0.5 / n);
    });
  over.addEventListener("pointermove", (event) => {
    if (state !== "rest" || (event as PointerEvent).pointerType === "touch") return;
    const box = node.getBoundingClientRect();
    lift(((event as PointerEvent).clientX - box.left) / box.width);
  }, { signal: life.signal, passive: true });
  over.addEventListener("pointerleave", () => state === "rest" && lift(null), { signal: life.signal });
  return {
    set: (p) => {
      const next = p >= 1 ? "rest" : "cut";
      if (next !== state) node.dataset.piece = state = next;
      if (next === "rest") return lift(null);
      const head = p * (n + 6);
      blades.forEach((blade, i) => {
        const up = clamp((head - i) / 6);
        const over_ = up < 1 ? Math.sin(up * Math.PI) * 0.3 : 0;
        blade.style.transform = `scaleY(${0.04 + 0.96 * ease(up) + over_})`;
        blade.toggleAttribute("data-hot", head > i && head - i < 2.4);
      });
    },
    undo: () => {
      life.abort();
      lift(null);
      delete node.dataset.piece;
    },
  };
};

/** Everything else is one custom property that the stylesheet reads. */
const css: Build = (node) => ({
  set: (p, q) => {
    node.style.setProperty("--p", ease(p).toFixed(4));
    node.style.setProperty("--q", q.toFixed(4));
    const next = p >= 1 && q <= 0 ? "rest" : p <= 0 ? "wait" : "move";
    if (node.dataset.piece !== next) node.dataset.piece = next;
  },
  undo: () => {
    node.style.removeProperty("--p");
    node.style.removeProperty("--q");
    delete node.dataset.piece;
  },
});

export const builders: Record<string, Build> = {
  shear, slats, shuttle, guillotine, drop, roll, louvre, echo, wave, riffle, blinds, fins,
  scribe: css, hinge: css, bolt: css, fan: css, part: css, light: css, depth: css, tick: css, underline: css, sweep: css,
};
