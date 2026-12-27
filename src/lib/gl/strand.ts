import { agentOrgs } from "@/data/agents";
import { compile, type Scene } from "./stage";

const SEG = 150;

export type Org = { id: string; count: number };

/** Strands per organisation, in the order they leave the cord. */
export const orgs: Org[] = agentOrgs.map((org) => ({
  id: org.id,
  count: 1 + org.leads.reduce((n, lead) => n + 1 + lead.micros.length, 0),
}));

/** Vertical position of each organisation's sheaf, -1 to 1, sized by headcount. */
export function layout(gap = 0.05) {
  const total = orgs.reduce((n, org) => n + org.count, 0);
  const room = 2 - gap * (orgs.length - 1);
  let top = -1;
  return orgs.map((org) => {
    const size = (org.count / total) * room;
    const slot = { ...org, top, size };
    top += size + gap;
    return slot;
  });
}

const VERT = `
in vec4 a;      /* t along strand, side, strand index within org, org index */
in vec4 b;      /* org count, slot top, slot size, seed */
in vec3 c;
uniform vec2 size;
uniform float time, tall, dpr;
uniform vec2 pointer;
out float side, tt, shade;
out vec3 tint;
const float TAU = 6.2831853;

float smootherstep(float a, float b, float x) {
  x = clamp((x - a) / (b - a), 0., 1.);
  return x * x * x * (x * (x * 6. - 15.) + 10.);
}
vec3 path(float t) {
  float n = b.x, k = a.z;
  float u = (k + .5) / n;
  float mid = b.y + b.z * .5;

  /* one cord, then six sheaves, then every strand on its own line */
  float split = smootherstep(.22, .74, t);
  float open = smootherstep(.56, 1.02, t);
  float seed = b.w * TAU;
  float rest = tall > .5 ? 0. : .42;

  float ring = sqrt(fract(b.w * 7.13 + k * .618));
  float turn = seed + k * 2.39996;
  float twist = turn + t * 14. - time * .28;
  float rc = .06 * ring;
  float rs = (.018 + .024 * n / 50.) * ring;

  float sway = sin(t * 5. - time * .35 + a.w * 1.7) * .022 * split * (1. - open);
  vec2 cord = rc * vec2(cos(twist), sin(twist)) + vec2(rest + sin(t * 6. - time * .3) * .02, 0.);
  vec2 sheaf = vec2(mid * .96 + sway, 0.) + rs * vec2(cos(twist), sin(twist));
  vec2 line = vec2(b.y + b.z * u, 0.);
  vec2 q = mix(cord, sheaf, split);
  q = mix(q, line, open);
  float bow = sin(time * .5 + u * 5. + a.w) * .006 * open * (1. - smoothstep(.93, 1., t));
  float reach = (pointer.y - q.x) ;
  q.x += reach * .05 * exp(-reach * reach * 9.) * open * (1. - smoothstep(.95, 1., t));
  return vec3(t, q.x + bow, q.y);
}

vec4 place(vec3 q) {
  vec2 s = tall > .5 ? vec2(q.y * .9, 1.02 - q.x * 1.86) : vec2(q.x * 1.66 - 1., -q.y * .8 + .02);
  s += (tall > .5 ? vec2(q.z, 0.) : vec2(0., q.z)) * pointer.x * .25;
  return vec4(s, -q.z * 3., 1.);
}

void main() {
  float t = a.x;
  vec3 q0 = path(t), q1 = path(t + .004);
  vec4 s0 = place(q0), s1 = place(q1);
  vec2 dir = normalize((s1.xy - s0.xy) * size + vec2(1e-5));
  float open = smoothstep(.56, .97, t);
  float w = mix(tall > .5 ? 2. : 3.2, tall > .5 ? .55 : .95, open) * dpr;
  s0.xy += vec2(-dir.y, dir.x) * a.y * w / size;
  side = a.y;
  tt = t;
  shade = q0.z;
  tint = c;
  gl_Position = s0;
}`;

const FRAG = `
in float side, tt, shade;
in vec3 tint;
uniform float time;
uniform vec3 paper;
out vec4 o;
void main() {
  float round = sqrt(max(0., 1. - side * side));
  float open = smoothstep(.56, .97, tt);
  vec3 col = tint * (.42 + .62 * round);
  float hi = pow(max(0., 1. - abs(side + .35) * 1.5), 2.);
  col += hi * .32 * (1. - open);
  float deep = clamp(shade / .055, -1., 1.);
  col = mix(col, col * .38, (1. - open) * smoothstep(.35, -.8, deep));
  o = vec4(mix(col, tint, open * .75), 1.);
}`;

const TINT: Record<string, [number, number, number]> = {
  helix: [0.94, 0.27, 0.04],
  coo: [0.1, 0.1, 0.11],
  uof: [0.02, 0.36, 0.25],
  apex: [0.42, 0.43, 0.45],
  other: [0.55, 0.56, 0.58],
  desk: [0.66, 0.67, 0.69],
};

/** One cord that opens into six sheaves and then 256 strands, one per agent. */
export const strand: Scene = async (gl) => {
  const slots = layout();
  const data: number[] = [];
  const index: number[] = [];
  let base = 0;
  slots.forEach((slot, o) => {
    for (let k = 0; k < slot.count; k += 1) {
      const seed = (((o * 97 + k * 31) * 0.618034) % 1 + 1) % 1;
      const j = 0.9 + 0.2 * seed;
      const tint = TINT[slot.id].map((v) => v * j);
      for (let s = 0; s <= SEG; s += 1) {
        for (const side of [-1, 1]) {
          data.push(s / SEG, side, k, o, slot.count, slot.top, slot.size, seed, ...tint);
        }
        if (s < SEG) {
          const i = base + s * 2;
          index.push(i, i + 1, i + 2, i + 1, i + 3, i + 2);
        }
      }
      base += (SEG + 1) * 2;
    }
  });
  const cord = compile(gl, VERT, FRAG);
  const array = gl.createVertexArray();
  gl.bindVertexArray(array);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(index), gl.STATIC_DRAW);
  (
    [
      ["a", 4, 0],
      ["b", 4, 16],
      ["c", 3, 32],
    ] as const
  ).forEach(([name, n, offset]) => {
    const at = gl.getAttribLocation(cord.program, name);
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, n, gl.FLOAT, false, 44, offset);
  });
  gl.enable(gl.DEPTH_TEST);

  return ({ width, height, dpr, time, pointer }) => {
    gl.clearColor(1, 1, 1, 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.useProgram(cord.program);
    gl.uniform2f(cord.at("size"), width, height);
    gl.uniform1f(cord.at("time"), time);
    gl.uniform1f(cord.at("dpr"), dpr);
    gl.uniform1f(cord.at("tall"), width / height < 0.9 ? 1 : 0);
    gl.uniform2f(cord.at("pointer"), pointer.x, pointer.y);
    gl.drawElements(gl.TRIANGLES, index.length, gl.UNSIGNED_INT, 0);
  };
};
