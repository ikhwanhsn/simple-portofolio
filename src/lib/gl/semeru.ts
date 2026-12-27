import { compile, loadImage, type Scene } from "./stage";

const COLS = 352;
const ROWS = 368;
/** One grid cell is two 37.85 m elevation samples; distances are in km. */
const CELL = 0.0757;

const VERT = `
in vec3 a;
uniform mat4 view;
out vec3 p;
out vec2 uv;
void main() {
  p = a;
  uv = vec2(a.x / ${(COLS * CELL).toFixed(4)}, a.z / ${(ROWS * CELL).toFixed(4)});
  gl_Position = view * vec4(a, 1.);
}`;

const FRAG = `
in vec3 p;
in vec2 uv;
uniform sampler2D slope;
uniform vec3 sun, eye;
uniform float unit, time;
uniform vec3 paper, ink;
out vec4 o;

float hash(vec2 q) { return fract(sin(dot(q, vec2(41.3, 289.1))) * 43758.5); }
float noise(vec2 q) {
  vec2 i = floor(q), f = fract(q);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

/* One family of engraved lines. s is the coordinate the burin follows. Line
   spacing is held near a constant size on the page by moving between octaves. */
float cut(float s, float tone, float pitch) {
  float w = length(vec2(dFdx(s), dFdy(s)));
  float lod = log2(w * pitch);
  float base = floor(lod), k = fract(lod);
  float gap = exp2(base);
  float px = w / gap;
  float a = abs(fract(s / gap) - .5) * 2.;
  float b = abs(fract(s / gap / 2.) - .5) * 2.;
  float edge = 1.6 * px;
  float full = smoothstep(1. - tone - edge, 1. - tone + edge, a);
  /* alternate lines of this octave retire as the next one takes over */
  float odd = step(.5, fract(s / gap / 2. + .25));
  float keep = mix(1., 1. - k, odd);
  float thin = smoothstep(1. - tone * keep - edge, 1. - tone * keep + edge, a);
  return thin * smoothstep(.0, .06, tone * keep);
}

void main() {
  vec2 g = (texture(slope, uv).xy * 255. - 128.) / 110.;
  vec3 n = normalize(vec3(-g.x * 1.5, 1., -g.y * 1.5));
  float d = distance(eye, p);
  float far = smoothstep(7., 34., d);

  float cloud = smoothstep(.52, .78, noise(p.xz * .33 + vec2(time * .035, time * .012)) * .7
    + noise(p.xz * .9 + vec2(time * .05, 0.)) * .3);
  float light = max(dot(n, sun), 0.);
  light *= 1. - .55 * cloud;
  float tone = 1. - smoothstep(.02, .92, light);
  tone = mix(.06, .8, pow(tone, 1.15));

  /* morning mist pools on the caldera floor */
  float mist = smoothstep(2.42, 2.02, p.y / 1.5) * smoothstep(3., 9., d);
  tone *= 1. - .78 * mist;
  tone *= 1. - .5 * far;

  float s1 = p.z * .8 + p.y * 1.35 + p.x * .12;
  float s2 = p.x * .9 - p.z * .35 + p.y * .5;
  float a = cut(s1, clamp(tone, .03, .78), unit);
  float b = cut(s2, clamp((tone - .42) * 1.35, 0., .55), unit);
  float ink1 = max(a, b);
  o = vec4(mix(paper, ink, ink1 * mix(1., .62, far)), 1.);
}`;

const SKY_VERT = `
in vec2 a;
void main() { gl_Position = vec4(a, .9999, 1.); }`;
const SKY_FRAG = `
uniform vec2 size;
uniform float horizon, unit, time;
uniform vec2 disc;
uniform vec3 paper, ink;
out vec4 o;
float hash(vec2 q) { return fract(sin(dot(q, vec2(41.3, 289.1))) * 43758.5); }
float noise(vec2 q) {
  vec2 i = floor(q), f = fract(q);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
void main() {
  float y = (gl_FragCoord.y - horizon) / unit;
  vec2 q = vec2(gl_FragCoord.x / unit, y);
  float bank = noise(vec2(q.x * .009 - time * .02, q.y * .07)) * .5 + noise(vec2(q.x * .021 - time * .03, q.y * .16)) * .3
    + noise(vec2(q.x * .06 - time * .04, q.y * .3)) * .2;
  float tone = .30 * exp(-pow(max(y, 0.) / 20., 2.2));
  bank -= .3 * exp(-length(q - disc) / 16.);
  tone *= smoothstep(.66, .30, bank);
  tone *= smoothstep(-.6, .6, length(q - disc) - 12.);
  /* the side the words sit on stays clear */
  tone *= smoothstep(.12, .62, gl_FragCoord.x / size.x + y * -.004);
  float px = 1. / unit;
  float l = abs(fract(y + .5) - .5) * 2.;
  float line = smoothstep(1. - tone - 2. * px, 1. - tone + 2. * px, l) * smoothstep(0., .05, tone);
  o = vec4(mix(paper, ink, line * .7), 1.);
}`;

type Vec = [number, number, number];
const sub = (a: Vec, b: Vec): Vec => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a: Vec, b: Vec): Vec => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unit = (a: Vec): Vec => {
  const l = Math.hypot(...a);
  return [a[0] / l, a[1] / l, a[2] / l];
};

/** Mount Semeru and the Tengger caldera from the north rim, drawn as an engraving. */
export const semeru: Scene = async (gl) => {
  const [heights, slope] = await Promise.all([
    loadImage("/directions/semeru-height.webp"),
    loadImage("/directions/semeru-slope.webp"),
  ]);
  const board = document.createElement("canvas");
  board.width = COLS;
  board.height = ROWS;
  const pen = board.getContext("2d", { willReadFrequently: true })!;
  pen.drawImage(heights, 0, 0);
  const raw = pen.getImageData(0, 0, COLS, ROWS).data;

  const points = new Float32Array(COLS * ROWS * 3);
  for (let i = 0; i < COLS * ROWS; i += 1) {
    const km = ((raw[i * 4] * 256 + raw[i * 4 + 1]) * 2) / 1000;
    points[i * 3] = (i % COLS) * CELL;
    points[i * 3 + 1] = km * 1.5;
    points[i * 3 + 2] = Math.floor(i / COLS) * CELL;
  }
  const faces = new Uint32Array((COLS - 1) * (ROWS - 1) * 6);
  let f = 0;
  for (let r = 0; r < ROWS - 1; r += 1) {
    for (let c = 0; c < COLS - 1; c += 1) {
      const i = r * COLS + c;
      faces.set([i, i + 1, i + COLS, i + 1, i + COLS + 1, i + COLS], f);
      f += 6;
    }
  }

  const land = compile(gl, VERT, FRAG);
  const sky = compile(gl, SKY_VERT, SKY_FRAG);
  const landArray = gl.createVertexArray();
  gl.bindVertexArray(landArray);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, faces, gl.STATIC_DRAW);
  const at = gl.getAttribLocation(land.program, "a");
  gl.enableVertexAttribArray(at);
  gl.vertexAttribPointer(at, 3, gl.FLOAT, false, 0, 0);
  const skyArray = gl.createVertexArray();
  gl.bindVertexArray(skyArray);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const skyAt = gl.getAttribLocation(sky.program, "a");
  gl.enableVertexAttribArray(skyAt);
  gl.vertexAttribPointer(skyAt, 2, gl.FLOAT, false, 0, 0);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, slope);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.enable(gl.DEPTH_TEST);

  const paper: Vec = [0.914, 0.925, 0.914];
  const ink: Vec = [0.063, 0.145, 0.122];

  return ({ width, height, dpr, time, pointer }) => {
    const tall = width / height < 0.9;
    const ref = tall ? { w: 390, h: 844, fov: 0.2, shift: -0.36 } : { w: 1440, h: 900, fov: 0.2, shift: -0.3 };
    const cover = Math.max(width / ref.w, height / ref.h);

    const eye: Vec = [14.6 + pointer.x * 0.55, 5.7 - pointer.y * 0.22, -3.2];
    const look: Vec = [12.4, 3.55, 14];
    const back = unit(sub(eye, look));
    const right = unit(cross([0, 1, 0], back));
    const up = cross(back, right);
    const fy = (1 / ref.fov) * ((ref.h * cover) / height) * 0.5;
    const fx = (fy * height) / width;
    const near = 0.5;
    const far = 80;
    const A = (far + near) / (near - far);
    const B = (2 * far * near) / (near - far);
    /* anchored to the bottom edge, like object-position: bottom */
    const sy = ref.shift * ((ref.h * cover) / height) + ((ref.h * cover) / height - 1);
    const rows = [
      right.map((v) => v * fx).concat(-dot(right, eye) * fx),
      up.map((v, i) => v * fy - back[i] * sy).concat(-dot(up, eye) * fy + dot(back, eye) * sy),
      back.map((v) => v * A).concat(-dot(back, eye) * A + B),
      back.map((v) => -v).concat(dot(back, eye)),
    ];
    const view = new Float32Array(16);
    for (let r = 0; r < 4; r += 1) for (let c = 0; c < 4; c += 1) view[c * 4 + r] = rows[r][c];

    const angle = 0.35 + Math.sin(time * 0.045) * 0.75 - pointer.x * 0.35;
    const sun = unit([-Math.cos(angle) * 1.0, 0.62 + 0.12 * Math.sin(time * 0.045), -0.1 + Math.sin(angle) * 0.75]);
    const pitch = Math.max(4.2 * cover, 4.6 * Math.min(dpr, 1.4));

    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.useProgram(land.program);
    gl.uniformMatrix4fv(land.at("view"), false, view);
    gl.uniform3fv(land.at("sun"), sun);
    gl.uniform3fv(land.at("eye"), eye);
    gl.uniform3fv(land.at("paper"), paper);
    gl.uniform3fv(land.at("ink"), ink);
    gl.uniform1f(land.at("unit"), pitch);
    gl.uniform1f(land.at("time"), time);
    gl.bindVertexArray(landArray);
    gl.drawElements(gl.TRIANGLES, faces.length, gl.UNSIGNED_INT, 0);

    gl.useProgram(sky.program);
    const level = (sy + (fy * back[1]) / Math.hypot(back[0], back[2])) * 0.5 + 0.5;
    gl.uniform1f(sky.at("horizon"), level * height);
    gl.uniform2f(sky.at("size"), width, height);
    gl.uniform2f(sky.at("disc"), (width * (tall ? 0.78 : 0.72) + Math.sin(time * 0.045) * width * 0.03) / pitch, tall ? 17 : 13);
    gl.uniform1f(sky.at("unit"), pitch);
    gl.uniform1f(sky.at("time"), time);
    gl.uniform3fv(sky.at("paper"), paper);
    gl.uniform3fv(sky.at("ink"), ink);
    gl.bindVertexArray(skyArray);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
};
