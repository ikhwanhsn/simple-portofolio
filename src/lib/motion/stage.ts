import { createFilm, type SceneId } from "./film";
import { builders, type Piece } from "./pieces";

const COUNTS: Record<SceneId, number> = { A: 96, B: 40, C: 36, D: 36, E: 72, F: 44, one: 48, voice: 40, deck: 40, dial: 48 };

/**
 * Where each scene plays. from and to are [fraction of the element, fraction of
 * the screen]: the scene starts when those two points meet. beats bends time so
 * a scene can hold where there is something to read.
 */
type Scene = {
  id: SceneId;
  at: string;
  from: [number, number];
  to: [number, number];
  /** Where it ends on a tall screen, when that differs. */
  toTall?: [number, number];
  beats?: [number, number][];
  /** Screens over which the film fades in at the start and out at the end. */
  fade?: [number, number];
  /** Keeps the last frame up until the next scene takes over. */
  hold?: boolean;
  /** Brightness left on phones at the end; text runs over this whole scene. */
  dim?: number;
};
const HOME: Scene[] = [
  { id: "A", at: "#open", from: [0, 0], to: [1, 1], beats: [[0, 0], [0.34, 0.4], [1, 0.95]] },
  { id: "B", at: "#syra", from: [0, 0.95], to: [0, -0.3], fade: [0.25, 0], hold: true },
  { id: "C", at: "#s3labs", from: [0, 0.9], to: [0, -0.3], hold: true },
  { id: "D", at: "#s3labs", from: [1, 1.05], to: [1, 0.05], fade: [0, 0.6] },
  {
    id: "E",
    at: "#influence",
    from: [0, 0.72],
    /* Gone before the heading scrolls up through the number. */
    to: [1, 0.88],
    beats: [[0, 0], [0.5, 0.67], [0.72, 0.79], [1, 1]],
    fade: [0.2, 0.36],
  },
  { id: "F", at: "#contact", from: [0, 0.62], to: [1, 1], toTall: [0, 0.02], beats: [[0, 0], [0.8, 0.97], [1, 1]], fade: [0.3, 0], dim: 0.32 },
];
/** On the inner pages the film plays while the title leaves and the text arrives. */
const opening = (id: SceneId, beats?: [number, number][]): Scene[] => [
  { id, at: "#opening", from: [0, 0], to: [1, 0.42], beats, fade: [0, 0.42] },
];
const PAGES: Record<string, Scene[]> = {
  home: HOME,
  about: [
    { id: "one", at: "#one", from: [0, 0.55], to: [1, 0.55], beats: [[0, 0], [0.16, 0.02], [0.8, 0.94], [1, 1]], fade: [0.35, 0.45] },
  ],
  influence: opening("voice"),
  blog: opening("deck"),
  now: opening("dial"),
};

/**
 * When a piece of the first screen starts to leave, and for how long, in
 * screens. Further down a line stays whole until it is nearly at the header.
 */
const LEAVE: Record<string, [number, number]> = {
  shear: [0.52, 0.5],
  part: [0.45, 0.22],
  blinds: [-0.06, 0.8],
  echo: [0.24, 0.3],
  wave: [0.24, 0.3],
  riffle: [0.2, 0.3],
};

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const smooth = (x: number) => clamp(x) ** 2 * (3 - 2 * clamp(x));
const bend = (x: number, beats?: [number, number][]) => {
  if (!beats) return x;
  const i = Math.max(1, beats.findIndex(([at]) => at >= x));
  const [x0, y0] = beats[i - 1];
  const [x1, y1] = beats[i];
  return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
};

/** Distance from the top of the page, as if nothing were pinned or moved. */
const pageTop = (node: HTMLElement) => {
  let y = 0;
  for (
    let at: HTMLElement | null = node;
    at;
    at = at.offsetParent as HTMLElement | null
  )
    if (getComputedStyle(at).position !== "sticky") y += at.offsetTop;
  return y;
};

/** How far the page scrolls while a pinned ancestor holds this element still. */
const pinned = (node: HTMLElement) => {
  for (let at: HTMLElement | null = node; at; at = at.parentElement)
    if (getComputedStyle(at).position === "sticky")
      return (at.parentElement as HTMLElement).offsetHeight - at.offsetHeight;
  return 0;
};

export const startStage = () => {
  const backdrop = document.querySelector<HTMLElement>(".backdrop");
  const SCENES = PAGES[backdrop?.dataset.page ?? ""] ?? [];
  const life = new AbortController();
  const { signal } = life;
  const root = document.documentElement;
  const find = <T extends HTMLElement>(query: string, from: ParentNode = document) =>
    Array.from(from.querySelectorAll<T>(query));

  const tall = innerWidth / innerHeight < 0.95;
  const object = backdrop?.firstElementChild as HTMLElement | undefined;
  const canvas = backdrop?.querySelector("canvas");
  const loop = backdrop?.querySelector("video");
  const saver = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
  const film = canvas ? createFilm(canvas, tall, COUNTS) : undefined;

  let height = innerHeight;
  let width = innerWidth;
  let scenes: (Scene & { y0: number; y1: number })[] = [];

  /* ---------- Pieces ---------- */
  type Track = { node: HTMLElement; piece?: Piece; top: number; leave: number; start: number; end: number; span: number; delay: number; kind: string; first: boolean; p: number; q: number };
  const tracks: Track[] = [];
  find("[data-m]").forEach((node) => {
    const kind = node.dataset.m as string;
    if (!builders[kind]) return;
    tracks.push({
      node, kind, first: false, top: 0, leave: 0, start: 0, end: 1, p: -1, q: -1,
      span: Number(node.dataset.span) || 0.3,
      delay: Number(node.dataset.delay) || 0,
    });
  });

  /* ---------- Thread: the light once it has left the metal ---------- */
  const thread = document.createElement("canvas");
  thread.className = "thread";
  thread.setAttribute("aria-hidden", "true");
  document.body.append(thread);
  const pen = thread.getContext("2d");
  const ratio = Math.min(devicePixelRatio || 1, 2);
  let route: { y: number; x: number; on: number }[] = [];

  const plan = () => {
    const box = (query: string) => document.querySelector<HTMLElement>(query);
    const start = box("#s3labs");
    const number = box("#influence");
    const after = box("[data-thread=after]");
    const handle = box("[data-thread=end]");
    if (!after || !handle) return;
    const edge = parseFloat(getComputedStyle(handle.closest(".shell") as Element).paddingLeft);
    const margin = Math.max(5, (width - Math.min(width, 1920)) / 2 + edge * 0.45);
    const end = pageTop(handle) + handle.offsetHeight;
    const foot = [
      { y: pageTop(after) + 40, x: margin, on: 1 },
      { y: end - 60, x: margin, on: 1 },
      { y: end, x: margin + edge * 0.55, on: 1 },
    ];
    if (!start || !number) {
      route = [{ y: pageTop(after) - height * 0.25, x: margin, on: 0 }, ...foot];
      return;
    }
    const left = start.offsetHeight + pageTop(start);
    const numberTop = pageTop(number);
    const numberEnd = numberTop + number.offsetHeight;
    route = [
      { y: left - height * 0.3, x: width * (tall ? 0.5 : 0.26), on: 0 },
      { y: left + height * 0.12, x: margin, on: 1 },
      { y: numberTop - height * 0.12, x: margin, on: 1 },
      { y: numberTop + height * 0.3, x: tall ? margin : width * 0.44, on: 0 },
      { y: numberEnd - height * 0.25, x: tall ? margin : width * 0.44, on: 0 },
      ...foot,
    ];
  };
  const along = (y: number) => {
    if (!route.length || y <= route[0].y) return { x: route[0]?.x ?? 0, on: 0 };
    const i = route.findIndex((stop) => stop.y > y);
    if (i < 0) return route[route.length - 1];
    const a = route[i - 1];
    const b = route[i];
    const t = smooth((y - a.y) / (b.y - a.y));
    return { x: a.x + (b.x - a.x) * t, on: a.on + (b.on - a.on) * t };
  };
  let threadShown = false;
  const drawThread = (y: number, speed: number) => {
    if (!pen || !route.length) return;
    const end = route[route.length - 1].y;
    const head = Math.min(end, y + height * 0.66);
    const tail = Math.min(height * 0.62, 220 + Math.abs(speed) * 7);
    const visible = head > route[0].y && head - tail < y + height && head > y;
    if (!visible) {
      if (threadShown) pen.clearRect(0, 0, width, height);
      threadShown = false;
      return;
    }
    threadShown = true;
    pen.clearRect(0, 0, width, height);
    const steps = 26;
    let from = along(head - tail);
    let fromY = head - tail - y;
    for (let i = 1; i <= steps; i += 1) {
      const at = head - tail + (tail * i) / steps;
      const to = along(at);
      const heat = (i / steps) ** 1.8 * to.on;
      if (heat > 0.01) {
        pen.beginPath();
        pen.moveTo(from.x, fromY);
        pen.lineTo(to.x, at - y + 0.5);
        pen.lineWidth = 1 + heat * 2.2;
        pen.strokeStyle = `rgb(255 ${Math.round(60 + heat * 50)} ${Math.round(16 + heat * 26)} / ${heat})`;
        pen.stroke();
      }
      from = to;
      fromY = at - y;
    }
    if (from.on > 0.05) {
      const glow = pen.createRadialGradient(from.x, fromY, 0, from.x, fromY, 26);
      glow.addColorStop(0, `rgb(255 120 60 / ${0.75 * from.on})`);
      glow.addColorStop(0.18, `rgb(255 74 18 / ${0.28 * from.on})`);
      glow.addColorStop(1, "rgb(255 74 18 / 0)");
      pen.fillStyle = glow;
      pen.fillRect(from.x - 26, fromY - 26, 52, 52);
    }
  };

  /* ---------- An article's chart: one blade per sentence, lit as it is read ---------- */
  const chart = document.querySelector<HTMLElement>("[data-reader]");
  const sentences = chart ? find<HTMLElement>("rect", chart) : [];
  const paragraphs = chart ? find("[data-paragraph]") : [];
  let lines: number[] = [];
  let lit = -1;
  const read = (at: number) => {
    if (!chart) return;
    let next = lines.findIndex((line) => line > at);
    if (next < 0) next = lines.length;
    if (next === lit) return;
    sentences.forEach((blade, i) => {
      const state = i === next - 1 ? "now" : i < next ? "read" : "";
      if (blade.dataset.state !== state) blade.dataset.state = state;
    });
    lit = next;
  };

  /* ---------- Layout ---------- */
  const measure = () => {
    /* The address bar on phones changes innerHeight on every scroll. */
    if (innerWidth !== width || Math.abs(innerHeight - height) > 140) height = innerHeight;
    width = innerWidth;
    thread.width = width * ratio;
    thread.height = height * ratio;
    thread.style.height = `${height}px`;
    pen?.setTransform(ratio, 0, 0, ratio, 0, 0);
    scenes = SCENES.flatMap((scene) => {
      const node = document.querySelector<HTMLElement>(scene.at);
      if (!node) return [];
      const y = (point: [number, number]) =>
        pageTop(node) + point[0] * node.offsetHeight - point[1] * height;
      return [{ ...scene, y0: y(scene.from), y1: Math.min(y((tall && scene.toTall) || scene.to), root.scrollHeight - height) }];
    });
    tracks.forEach((track) => {
      track.top = pageTop(track.node);
      track.leave = track.top + pinned(track.node);
      /* Near the foot of the page everything still has to arrive. */
      track.end = Math.min(
        track.top - height * (0.99 - track.delay - track.span),
        root.scrollHeight - height - 8,
      );
      /* What the page opens with is already in place. */
      track.first = track.top < height * 0.97;
      if (track.first) track.end = Math.min(track.end, -1);
      track.start = Math.min(track.top - height * (0.99 - track.delay), track.end - height * 0.12);
      track.p = track.q = -1;
    });
    lines = paragraphs.flatMap((node) => {
      const n = Number(node.dataset.sentences);
      const top = pageTop(node);
      return Array.from({ length: n }, (_, i) => top + ((i + 0.6) / n) * node.offsetHeight);
    });
    lit = -1;
    plan();
    wake();
  };

  /* ---------- Pointer ---------- */
  let px = 0;
  let py = 0;
  let tx = 0;
  let ty = 0;
  const lists = find(".rows").map((list) => ({
    list,
    rows: Array.from(list.children) as HTMLElement[],
    shift: Array.from(list.children).map(() => 0),
    goal: Array.from(list.children).map(() => 0),
    live: false,
  }));
  lists.forEach((entry) => {
    const reach = (event: PointerEvent) => {
      entry.rows.forEach((row, i) => {
        const box = row.getBoundingClientRect();
        const gap = (event.clientY - box.top - box.height / 2) / Math.max(60, box.height);
        entry.goal[i] = Math.exp(-gap * gap * 1.4) * (width < 760 ? 10 : 22);
      });
      entry.live = true;
      wake();
    };
    const leave = () => {
      entry.goal.fill(0);
      entry.live = true;
      wake();
    };
    entry.list.addEventListener("pointermove", (e) => reach(e as PointerEvent), { signal, passive: true });
    entry.list.addEventListener("pointerdown", (e) => reach(e as PointerEvent), { signal, passive: true });
    ["pointerleave", "pointercancel", "pointerup"].forEach((type) =>
      entry.list.addEventListener(type, (e) => {
        if (type !== "pointerup" || (e as PointerEvent).pointerType === "touch") leave();
      }, { signal }),
    );
  });
  find(".tilt").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      const box = card.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      card.style.setProperty("--rx", `${(-y * 9).toFixed(2)}deg`);
      card.style.setProperty("--ry", `${(x * 11).toFixed(2)}deg`);
      card.style.setProperty("--sheen", `${((x + 0.5) * 100).toFixed(1)}%`);
    }, { signal, passive: true });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    }, { signal });
  });
  addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    tx = event.clientX / width - 0.5;
    ty = event.clientY / height - 0.5;
    wake();
  }, { signal, passive: true });

  /* ---------- One loop for the whole page ---------- */
  let y = scrollY;
  let previous = y;
  let direction = 1;
  let handle = 0;
  let clock = 0;
  let touched = performance.now();
  let shownScene = "";
  let opacity = "";
  let header = scrollY;
  let looping = false;
  const counters = find("[data-count]").map((node) => ({ node, to: Number(node.dataset.count), text: node.textContent }));

  const wake = () => {
    touched = performance.now();
    if (!handle && !signal.aborted) {
      clock = touched;
      handle = requestAnimationFrame(tick);
    }
  };

  const playLoop = (on: boolean) => {
    if (!loop || on === looping || saver) return;
    looping = on;
    if (on) {
      if (!loop.src) loop.src = `/film/${loop.dataset.loop}-${tall ? "t" : "w"}.mp4`;
      void loop.play().catch(() => undefined);
    } else loop.pause();
  };

  const tick = (now: number) => {
    const dt = Math.min(0.1, (now - clock) / 1000);
    clock = now;
    const target = scrollY;
    /* A jump, such as the Contact link, cuts; a scroll is given weight. */
    y = Math.abs(target - y) > height * 2.2 ? target : y + (target - y) * (1 - Math.exp(-dt * 13));
    if (Math.abs(target - y) < 0.3) y = target;
    const speed = y - previous;
    if (Math.abs(speed) > 0.2) direction = Math.sign(speed);
    previous = y;

    /* Film */
    let current = scenes[0];
    for (const scene of scenes) if (y >= scene.y0) current = scene;
    if (backdrop && loop && !scenes.length) {
      const near = y < height * 0.9;
      playLoop(near && !document.hidden);
      if (loop.dataset.live !== undefined) loop.style.opacity = "1";
    }
    if (current && backdrop && canvas && film && !saver && !film.failed) {
      const raw = (y - current.y0) / (current.y1 - current.y0);
      const next = scenes[scenes.indexOf(current) + 1];
      const [fadeIn, fadeOut] = current.fade ?? [0, 0];
      let shown = 1;
      if (fadeIn) shown *= clamp((y - current.y0) / (fadeIn * height));
      if (fadeOut) shown *= clamp((current.y1 - y) / (fadeOut * height));
      if (raw > 1 && !current.hold && current.id !== "F") shown = 0;
      if (tall && current.dim) shown *= 0.62 - (0.62 - current.dim) * smooth((raw - 0.9) / 0.5);
      if (y > current.y0 - height * 2.5) film.load(current.id);
      if (next && film.ready(current.id) && next.y0 - y < height * 4) film.load(next.id);
      if (shown > 0) {
        /* At rest the metal keeps breathing, a frame or two either way. */
        const breath = 0.9 * (1 + Math.sin(now / 1300));
        const last = COUNTS[current.id] - 1;
        const u = bend(clamp(raw), current.beats) * last;
        const at = current.id === "A" && raw < 0.04 ? u : u - breath * clamp(raw * 8);
        if (film.draw(current.id, at, direction, raw > 0.6 ? next?.id : undefined)) {
          shownScene = current.id;
          backdrop.dataset.film = "";
          for (const scene of scenes)
            if (scene.y0 <= y) root.dataset[`film${scene.id}`] = "";
        } else {
          /* Not decoded yet: the frame that was up stays, if it led here. */
          const before = scenes[scenes.indexOf(current) - 1];
          if (shownScene !== current.id && !(before?.hold && shownScene === before.id)) shown = 0;
        }
      }
      const inHero = current.id === "A" && raw < 0.06;
      playLoop(inHero && !document.hidden);
      if (loop) loop.style.opacity = inHero ? String(1 - smooth(raw / 0.05)) : "0";
      const nextOpacity = shown.toFixed(3);
      if (nextOpacity !== opacity) canvas.style.opacity = opacity = nextOpacity;
      backdrop.toggleAttribute("data-past", y > scenes[0].y1);

      counters.forEach(({ node, to }, i) => {
        const scene = scenes[i + 1];
        const done = scene ? smooth(((y - scene.y0) / (scene.y1 - scene.y0) - 0.35) / 0.6) : 1;
        const value = String(Math.round(to * done));
        if (node.textContent !== value) node.textContent = value;
      });
    }
    px += (tx - px) * (1 - Math.exp(-dt * 5));
    py += (ty - py) * (1 - Math.exp(-dt * 5));
    if (object) object.style.transform = `perspective(1400px) rotateX(${(-py * 3.4).toFixed(3)}deg) rotateY(${(px * 4.6).toFixed(3)}deg) translate3d(${(-px * 22).toFixed(2)}px, ${(-py * 14).toFixed(2)}px, 0) scale(1.03)`;

    /* Pieces */
    for (const track of tracks) {
      const p = clamp((y - track.start) / (track.end - track.start));
      const [out, over] = (track.first && (track.kind !== "part" || SCENES === HOME) && LEAVE[track.kind]) || [0.1, 0.22];
      const q = clamp((y - Math.max(track.leave - height * out, height * 0.05)) / (height * over));
      if (p === track.p && q === track.q) continue;
      /* Built only when the page gets near, so starting up stays cheap. */
      if (!track.piece) {
        if (y < track.start - height * (0.6 + track.delay)) continue;
        track.piece = builders[track.kind](track.node);
      }
      track.p = p;
      track.q = q;
      track.piece.set(p, q);
    }

    /* Rows lean towards the pointer */
    let moving = false;
    for (const entry of lists) {
      if (!entry.live) continue;
      let settled = true;
      entry.rows.forEach((row, i) => {
        const gap = entry.goal[i] - entry.shift[i];
        entry.shift[i] += gap * (1 - Math.exp(-dt * 12));
        if (Math.abs(gap) > 0.05) settled = false;
        row.style.setProperty("--lean", `${entry.shift[i].toFixed(2)}px`);
      });
      entry.live = !settled;
      moving ||= !settled;
    }

    drawThread(y, target - y);
    read(y + height * 0.62);

    root.toggleAttribute("data-bar", target > height * 0.2);
    if (Math.abs(target - header) > 6) {
      root.dataset.nav = target > 80 && target > header ? "away" : "here";
      header = target;
    }

    const busy = moving || Math.abs(target - y) > 0.01 || Math.abs(tx - px) > 0.002 || Math.abs(ty - py) > 0.002;
    const breathing = opacity !== "0.000" && now - touched < 20000;
    handle = !document.hidden && (busy || breathing || now - touched < 400) ? requestAnimationFrame(tick) : 0;
  };

  addEventListener("scroll", wake, { signal, passive: true });
  addEventListener("resize", measure, { signal, passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) loop?.pause();
    else {
      looping = false;
      wake();
    }
  }, { signal });
  loop?.addEventListener("playing", () => { loop.dataset.live = ""; wake(); }, { signal, once: true });
  const layout = new ResizeObserver(measure);
  layout.observe(document.body);
  measure();
  root.dataset.live = "";
  if (film && !saver && !film.failed) root.dataset.screen = "";

  return () => {
    life.abort();
    cancelAnimationFrame(handle);
    layout.disconnect();
    film?.stop();
    thread.remove();
    loop?.pause();
    loop?.removeAttribute("src");
    tracks.forEach(({ piece }) => piece?.undo());
    counters.forEach(({ node, text }) => (node.textContent = text));
    lists.forEach(({ rows }) => rows.forEach((row) => row.style.removeProperty("--lean")));
    sentences.forEach((blade) => delete blade.dataset.state);
    if (object) object.style.transform = "";
    delete root.dataset.live;
    delete root.dataset.screen;
    SCENES.forEach(({ id }) => delete root.dataset[`film${id}`]);
    delete backdrop?.dataset.film;
    delete root.dataset.nav;
    root.removeAttribute("data-bar");
  };
};
