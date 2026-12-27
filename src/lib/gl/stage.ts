export type Frame = {
  gl: WebGL2RenderingContext;
  width: number;
  height: number;
  dpr: number;
  time: number;
  pointer: { x: number; y: number };
};

export type Scene = (gl: WebGL2RenderingContext) => Promise<(frame: Frame) => void>;

export function compile(gl: WebGL2RenderingContext, vert: string, frag: string) {
  const program = gl.createProgram()!;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vert],
    [gl.FRAGMENT_SHADER, frag],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, `#version 300 es\nprecision highp float;\n${source}`);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(shader) ?? "shader failed");
    }
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) ?? "link failed");
  }
  const cache = new Map<string, WebGLUniformLocation | null>();
  return {
    program,
    at(name: string) {
      if (!cache.has(name)) cache.set(name, gl.getUniformLocation(program, name));
      return cache.get(name)!;
    },
  };
}

/** Frames slower than this, sustained, mean there is no usable GPU. */
const SLOW_MS = 90;

export async function runStage(canvas: HTMLCanvasElement, scene: Scene) {
  const still = new URLSearchParams(location.search).get("still");
  const gl = canvas.getContext("webgl2", {
    alpha: false,
    antialias: true,
    powerPreference: "high-performance",
    preserveDrawingBuffer: still !== null,
  });
  if (!gl) return () => {};

  const draw = await scene(gl);
  const life = new AbortController();
  const target = { x: 0, y: 0 };
  const pointer = { x: 0, y: 0 };
  let scale = Math.min(devicePixelRatio, 2);
  let visible = true;
  let handle = 0;
  let previous = 0;
  let time = 0;
  let slow = 0;
  let frames = 0;

  const fit = () => {
    canvas.width = Math.round(canvas.clientWidth * scale);
    canvas.height = Math.round(canvas.clientHeight * scale);
  };
  const paint = () => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    draw({
      gl,
      width: canvas.width,
      height: canvas.height,
      dpr: scale,
      time,
      pointer,
    });
  };
  const stop = () => {
    cancelAnimationFrame(handle);
    life.abort();
    resize.disconnect();
    seen.disconnect();
  };
  const tick = (now: number) => {
    const gap = previous ? now - previous : 16;
    previous = now;
    const step = Math.min(gap, 50) / 1000;
    time += step;
    const ease = 1 - Math.exp(-step * 2.4);
    pointer.x += (target.x - pointer.x) * ease;
    pointer.y += (target.y - pointer.y) * ease;
    paint();
    frames += 1;
    if (frames === 2) canvas.dataset.live = "true";
    if (frames > 4) slow = gap > 34 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 12) {
      slow = 0;
      if (scale > 1) {
        scale = Math.max(1, scale * 0.7);
        fit();
      } else if (gap > SLOW_MS) {
        delete canvas.dataset.live;
        return stop();
      }
    }
    if (visible) handle = requestAnimationFrame(tick);
  };

  const resize = new ResizeObserver(() => {
    fit();
    if (frames) paint();
  });
  const seen = new IntersectionObserver(([entry]) => {
    const next = entry.isIntersecting;
    if (next && !visible) {
      previous = 0;
      handle = requestAnimationFrame(tick);
    }
    visible = next;
  });
  resize.observe(canvas);
  seen.observe(canvas);
  fit();

  window.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType === "touch") return;
      target.x = (event.clientX / innerWidth) * 2 - 1;
      target.y = (event.clientY / innerHeight) * 2 - 1;
    },
    { signal: life.signal, passive: true },
  );

  if (still !== null) {
    time = Number(still);
    paint();
    canvas.dataset.live = "true";
    return stop;
  }
  handle = requestAnimationFrame(tick);
  return stop;
}

export async function loadImage(src: string) {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
}
