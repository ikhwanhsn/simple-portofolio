/**
 * The shadow screen.
 *
 * The hero illustration is server-rendered SVG. This module rasterises it once
 * into a single texture, one puppet depth per colour channel, then projects it
 * from a point light: a puppet at height z above the cloth, lit from height h,
 * puts at cloth point p whatever sits at p + (lamp - p) * z / h. Penumbra width
 * grows with the same ratio and is read straight from the mip chain, so a
 * soft shadow costs no more than a sharp one.
 */

type Cut = { x: number; y: number; name: string; role: string; org: string };

const VERTEX = `#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D uTex;
uniform vec2 uRes;
uniform vec2 uLamp;
uniform vec4 uSafe;
uniform vec2 uStep;
uniform float uTexScale, uScale, uTime, uLift, uNear, uDark, uFlame;
out vec4 color;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

vec2 sway(vec2 q, float speed, float amount) {
  float height = 1.0 - q.y / uRes.y;
  q.x += sin(uTime * speed + amount) * amount * height * uLift;
  return q;
}

float layer(vec2 q, int channel, float lod) {
  vec2 e = vec2(0.42, 0.24) * exp2(lod) / uTexScale;
  vec4 s = textureLod(uTex, (q + e) / uRes, lod)
         + textureLod(uTex, (q - e) / uRes, lod)
         + textureLod(uTex, (q + vec2(-e.y, e.x)) / uRes, lod)
         + textureLod(uTex, (q + vec2(e.y, -e.x)) / uRes, lod);
  return s[channel] * 0.25;
}

float shadowAt(vec2 p, float z, int channel, float speed, float amount) {
  float t = min(z * uLift * uNear, 0.62);
  vec2 q = sway(p + (uLamp - p) * t, speed, amount);
  float penumbra = 13.0 * t / (1.0 - t) + 0.35 * length(p - uLamp) * t * t;
  return layer(q, channel, max(0.0, log2(penumbra * uTexScale)));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y * uScale - gl_FragCoord.y) / uScale;

  float edge = mix(uSafe.z, uStep.x, smoothstep(uStep.y - 30.0, uStep.y + 30.0, p.y));
  vec2 away = max(uSafe.xy - p, p - vec2(edge, uSafe.w));
  float open = smoothstep(-16.0, 70.0, max(away.x, away.y));
  float strength = mix(0.1, 1.0, open) * mix(0.15, 1.0, smoothstep(60.0, 120.0, p.y));

  float kayon = shadowAt(p, 0.055, 0, 0.55, 5.0) * mix(0.12, 1.0, smoothstep(64.0, 104.0, p.y));
  float far   = shadowAt(p, 0.15, 1, 0.8, 9.0) * strength;
  float near  = shadowAt(p, 0.25, 2, 0.65, 15.0) * strength;

  float reach = max(uRes.x, uRes.y) * mix(0.62, 0.44, min(1.0, uNear - 1.0));
  float d = length(p - uLamp) / reach;
  float glow = uFlame / (1.0 + d * d * 2.6);

  float weave = sin(p.x * 2.1) * sin(p.y * 2.1) * 0.012 + (hash(floor(p * 1.5)) - 0.5) * 0.02;
  float folds = sin(p.x * 0.008 + sin(p.y * 0.004 + uTime * 0.16) * 1.6) * 0.018;

  vec3 cloth = mix(vec3(0.69, 0.79, 0.42), vec3(0.835, 0.915, 0.58), smoothstep(0.22, 0.66, glow));
  cloth = mix(cloth, vec3(0.965, 1.0, 0.82), smoothstep(0.6, 1.0, glow));
  cloth *= 1.0 + weave + folds;
  vec3 front = cloth;
  front = mix(front, front * vec3(0.60, 0.13, 0.05) + vec3(0.03, 0.0, 0.0), near * 0.8);
  front = mix(front, front * vec3(0.56, 0.12, 0.05) + vec3(0.03, 0.0, 0.0), far * 0.94);
  front = mix(front, vec3(0.09, 0.067, 0.059), kayon * 0.985);

  vec3 back = mix(vec3(0.085, 0.045, 0.06), vec3(0.36, 0.165, 0.115), smoothstep(0.2, 1.0, glow));
  back *= 1.0 + (weave + folds) * 1.6;
  back *= 1.0 - 0.72 * max(kayon, max(far, near));
  float lit = 0.42 + 0.78 * glow;
  vec2 toward = (uLamp - p) * uLift * uNear;
  float kf = layer(sway(p - toward * 0.012, 0.55, 5.0), 0, 0.0);
  float ff = layer(sway(p - toward * 0.035, 0.8, 9.0), 1, 0.0) * strength;
  float nf = layer(sway(p - toward * 0.06, 0.65, 15.0), 2, 0.0) * strength;
  back = mix(back, vec3(0.93, 0.30, 0.175) * lit, kf);
  back = mix(back, vec3(0.90, 0.77, 0.56) * lit, ff);
  back = mix(back, vec3(0.68, 0.86, 0.43) * lit, nf);

  vec2 f = (p - uLamp) / vec2(9.0, 26.0);
  f.x += sin(uTime * 7.0 + f.y * 2.0) * 0.16 * (0.6 - f.y);
  float body = length(vec2(f.x / max(0.18, 0.55 + f.y * 0.55), f.y));
  float flame = smoothstep(1.0, 0.72, body) * uLift;
  back = mix(back, mix(vec3(1.0, 0.72, 0.30), vec3(1.0, 0.98, 0.86), smoothstep(0.75, 0.2, body)), flame);

  color = vec4(mix(front, back, uDark), 1.0);
}`;

const REST_SPEED = 0.05;
const SLEEP_AFTER = 24_000;
/** Average frame gap, in ms, past which the scene gets cheaper or steps aside. */
const TOO_SLOW = 42;

/** Longest slice of startup work, in ms, before the page gets a frame back. */
const SLICE = 6;

const nextFrame = () =>
  new Promise<void>((resolve) => {
    requestAnimationFrame(() => setTimeout(resolve));
  });

type FirstInput = { event: PointerEvent | null; pressed: () => boolean };

export function startKelir(
  root: HTMLElement,
  label: HTMLElement | null,
  first: FirstInput,
) {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  const gl = canvas.getContext("webgl2", {
    alpha: false,
    antialias: false,
    depth: false,
    powerPreference: "low-power",
  });
  if (!gl) return () => {};

  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return shader;
  };
  const program = gl.createProgram()!;
  gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
  gl.bindAttribLocation(program, 0, "a");
  gl.linkProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(
    gl.TEXTURE_2D,
    gl.TEXTURE_MIN_FILTER,
    gl.LINEAR_MIPMAP_LINEAR,
  );
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  let uniform: Record<string, WebGLUniformLocation | null> = {};

  const kayonSvg = root.querySelector<SVGSVGElement>("[data-kayon]")!;
  const text = root.parentElement!.querySelector<HTMLElement>("[data-safe]");
  const listeners = new AbortController();
  const on = { signal: listeners.signal, passive: true } as const;

  let width = 0;
  let height = 0;
  let kayonBox = { x: 0, y: 0, w: 1 };
  let rest = { x: 0, y: 0 };
  const lamp = { x: 0, y: 0 };
  const target = { x: 0, y: 0 };
  let near = 1;
  let lift = 0;
  let dark = document.documentElement.classList.contains("dark") ? 1 : 0;
  let held = false;
  let pointer = false;
  let visible = true;
  let frame = 0;
  let quality = 1;
  let slow = 0;
  let sampled = 0;
  let stopped = false;
  let last = 0;
  let clock = 0;
  let touched = performance.now();
  let cuts: Cut[] | null = null;
  let asked = false;
  let ready = false;
  let disposed = false;
  let painting = 0;

  const fit = () => {
    const scale = Math.min(window.devicePixelRatio || 1, 1.5) * quality;
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform1f(uniform.uScale, scale);
  };

  /** Waits for the driver without blocking on it, then binds the program. */
  const link = async () => {
    const parallel = gl.getExtension("KHR_parallel_shader_compile");
    do await nextFrame();
    while (
      !disposed &&
      parallel &&
      !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)
    );
    if (disposed || !gl.getProgramParameter(program, gl.LINK_STATUS))
      return false;
    gl.useProgram(program);
    uniform = Object.fromEntries(
      [
        "uRes",
        "uLamp",
        "uSafe",
        "uStep",
        "uTexScale",
        "uScale",
        "uTime",
        "uLift",
        "uNear",
        "uDark",
        "uFlame",
      ].map((name) => [name, gl.getUniformLocation(program, name)]),
    );
    return true;
  };

  /** Rasterises the puppets in slices. False if a newer paint replaced it. */
  const paint = async () => {
    const turn = ++painting;
    let slice = performance.now();
    const breathe = async () => {
      if (performance.now() - slice > SLICE) {
        await nextFrame();
        slice = performance.now();
      }
      return !disposed && turn === painting;
    };
    const box = root.getBoundingClientRect();
    width = box.width;
    height = box.height;
    const scale = Math.min(window.devicePixelRatio || 1, 1.5);
    const k = kayonSvg.getBoundingClientRect();
    const s = text?.getBoundingClientRect();
    const heading = text?.querySelector("h1")?.getBoundingClientRect();
    const copy = Array.from(text?.children ?? [])
      .slice(1)
      .map((el) => el.getBoundingClientRect().right - box.left);
    const top = box.top;
    const left = box.left;

    const sheet = document.createElement("canvas");
    sheet.width = Math.round(width * scale);
    sheet.height = Math.round(height * scale);
    const out = sheet.getContext("2d")!;
    const layer = document.createElement("canvas");
    layer.width = sheet.width;
    layer.height = sheet.height;
    const pen = layer.getContext("2d")!;

    const depths = [
      [".kayon", "#f00"],
      [".far", "#0f0"],
      [".near", "#00f"],
    ].map(([selector, ink]) => ({
      ink,
      puppets: Array.from(
        root.querySelectorAll<SVGSVGElement>(`${selector} svg`),
        (svg) => ({ svg, at: svg.getBoundingClientRect() }),
      ).filter(({ at }) => at.width > 0),
    }));
    out.fillStyle = "#000";
    out.fillRect(0, 0, sheet.width, sheet.height);
    for (const { ink, puppets } of depths) {
      pen.setTransform(1, 0, 0, 1, 0, 0);
      pen.clearRect(0, 0, layer.width, layer.height);
      for (const { svg, at } of puppets) {
        const unit = (at.width / svg.viewBox.baseVal.width) * scale;
        pen.setTransform(
          unit,
          0,
          0,
          unit,
          (at.left - left) * scale,
          (at.top - top) * scale,
        );
        for (const node of Array.from(svg.querySelectorAll("path"))) {
          const path = new Path2D(node.getAttribute("d")!);
          const kind = node.classList[0];
          const isCut = kind === "cut" || kind === "knife";
          pen.globalCompositeOperation = isCut
            ? "destination-out"
            : "source-over";
          pen.fillStyle = pen.strokeStyle = ink;
          if (kind !== "knife" && kind !== "rod") pen.fill(path);
          if (kind === "knife" || kind === "rod" || kind === "bead") {
            pen.lineCap = "round";
            pen.lineWidth = parseFloat(getComputedStyle(node).strokeWidth);
            pen.setLineDash(kind === "bead" ? [0, 31] : []);
            pen.stroke(path);
          }
          if (!(await breathe())) return false;
        }
      }
      out.globalCompositeOperation = "lighter";
      out.drawImage(layer, 0, 0);
      out.globalCompositeOperation = "source-over";
    }
    await nextFrame();
    if (disposed || turn !== painting) return false;
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, sheet);
    gl.generateMipmap(gl.TEXTURE_2D);
    await nextFrame();
    if (disposed || turn !== painting) return false;

    fit();
    kayonBox = { x: k.left - left, y: k.top - top, w: k.width / 1200 };
    rest = { x: kayonBox.x + k.width / 2, y: kayonBox.y + k.height * 0.42 };
    gl.uniform4f(
      uniform.uSafe,
      s ? s.left - box.left - 24 : -999,
      s ? s.top - box.top - 24 : -999,
      s ? s.right - box.left + 24 : -998,
      s ? s.bottom - box.top + 24 : -998,
    );
    gl.uniform2f(
      uniform.uStep,
      Math.max(-998, ...copy) + 16,
      heading ? heading.bottom - box.top : -998,
    );
    gl.uniform2f(uniform.uRes, width, height);
    gl.uniform1f(uniform.uTexScale, scale);
    return true;
  };

  const name = () => {
    if (!label) return;
    let found: Cut | null = null;
    if (pointer && cuts) {
      const x = (lamp.x - kayonBox.x) / kayonBox.w;
      const y = (lamp.y - kayonBox.y) / kayonBox.w;
      let best = 34 * 34;
      for (const cut of cuts) {
        const d = (cut.x - x) ** 2 + (cut.y - y) ** 2;
        if (d < best) {
          best = d;
          found = cut;
        }
      }
    }
    if (found) {
      const line = `${found.role}, ${found.org}`;
      if (label.dataset.name !== found.name + line) {
        label.dataset.name = found.name + line;
        label.firstElementChild!.textContent = found.name;
        label.lastElementChild!.textContent = line;
      }
      const flip = lamp.x > width - 240;
      label.style.transform = `translate(${Math.round(lamp.x + (flip ? -22 : 22))}px, ${Math.round(lamp.y - 58)}px)${flip ? " translateX(-100%)" : ""}`;
    }
    label.style.opacity = found ? "1" : "0";
  };

  const draw = (now: number) => {
    frame = 0;
    if (sampled < 0) sampled += 1;
    else if (now - last < 1000) {
      slow += now - last;
      sampled += 1;
    }
    if (sampled === 8) {
      const average = slow / sampled;
      slow = 0;
      sampled = -2;
      if (average > TOO_SLOW) {
        if (quality < 1) {
          stopped = true;
          root.removeAttribute("data-live");
          if (label) label.style.opacity = "0";
          return;
        }
        quality = 0.6;
        fit();
      }
    }
    const idle = !pointer && now - touched > 3000;
    if (idle && now - last < 30) {
      frame = requestAnimationFrame(draw);
      return;
    }
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    clock += dt;

    lift = Math.min(1, lift + dt / 1.8);
    const eased = 1 - Math.pow(1 - lift, 3);
    if (!pointer) {
      target.x = rest.x + Math.sin(clock * 0.42) * width * 0.16;
      target.y = rest.y + Math.sin(clock * 0.31 + 1) * height * 0.1;
    }
    const follow = 1 - Math.exp(-dt * (pointer ? 9 : 1.6));
    lamp.x += (target.x - lamp.x) * follow;
    lamp.y += (target.y - lamp.y) * follow;
    near += ((held ? 2.6 : 1) - near) * (1 - Math.exp(-dt * 6));
    const side = document.documentElement.classList.contains("dark") ? 1 : 0;
    dark = side;

    gl.uniform2f(uniform.uLamp, lamp.x, lamp.y);
    gl.uniform1f(uniform.uTime, clock);
    gl.uniform1f(uniform.uLift, eased);
    gl.uniform1f(uniform.uNear, near);
    gl.uniform1f(uniform.uDark, dark);
    gl.uniform1f(
      uniform.uFlame,
      1 + Math.sin(clock * 11) * Math.sin(clock * 6.3) * REST_SPEED * 0.5,
    );
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    name();

    if (visible && now - touched < SLEEP_AFTER)
      frame = requestAnimationFrame(draw);
  };

  const wake = () => {
    touched = performance.now();
    if (ready && !frame && visible && !stopped && !document.hidden) {
      last = performance.now();
      slow = 0;
      sampled = -2;
      frame = requestAnimationFrame(draw);
    }
  };

  const aim = (event: PointerEvent) => {
    const box = root.getBoundingClientRect();
    target.x = event.clientX - box.left;
    target.y = event.clientY - box.top;
    pointer = true;
    if (!asked) {
      asked = true;
      fetch("/kayon.json")
        .then((res) => res.json())
        .then((data: Cut[]) => (cuts = data))
        .catch(() => {});
    }
    wake();
  };

  const stage = root.parentElement!;
  stage.addEventListener("pointermove", aim, on);
  stage.addEventListener(
    "pointerdown",
    (event) => {
      if ((event.target as Element).closest("a, button")) return;
      held = true;
      aim(event);
    },
    on,
  );
  const release = () => {
    held = false;
    wake();
  };
  window.addEventListener("pointerup", release, on);
  window.addEventListener(
    "pointercancel",
    () => {
      pointer = false;
      release();
    },
    on,
  );
  stage.addEventListener(
    "pointerleave",
    () => {
      pointer = false;
      wake();
    },
    on,
  );
  window.addEventListener("scroll", wake, on);
  document.addEventListener("visibilitychange", wake, on);

  const themes = new MutationObserver(wake);
  themes.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });

  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake();
  });
  seen.observe(root);

  let queued = 0;
  const resized = () => {
    const box = root.getBoundingClientRect();
    return box.width !== width || Math.abs(box.height - height) >= 2;
  };
  const sized = new ResizeObserver(() => {
    if (!ready || !resized()) return;
    window.clearTimeout(queued);
    queued = window.setTimeout(() => {
      void paint().then((done) => done && wake());
    }, 120);
  });
  sized.observe(root);

  canvas.addEventListener("webglcontextlost", () => {
    root.removeAttribute("data-live");
    stopped = true;
  });

  const lifted = first.event?.pointerType !== "mouse" && !first.pressed();
  if (first.event && !lifted && stage.contains(first.event.target as Node)) {
    const onControl = (first.event.target as Element).closest("a, button");
    held = first.pressed() && !onControl;
    aim(first.event);
  }

  const open = async () => {
    if (!(await link())) return;
    do if (!(await paint())) return;
    while (resized());
    Object.assign(lamp, rest);
    if (!pointer) Object.assign(target, rest);
    root.append(canvas);
    ready = true;
    touched = last = performance.now();
    draw(last);
    root.dataset.live = "";
  };
  void open();

  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    window.clearTimeout(queued);
    listeners.abort();
    themes.disconnect();
    seen.disconnect();
    sized.disconnect();
    canvas.remove();
    root.removeAttribute("data-live");
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  };
}
