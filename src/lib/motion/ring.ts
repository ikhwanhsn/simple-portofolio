import { RING } from "@/lib/ring";

/**
 * Lights single blades of the photographed ring. blades.webp holds the number
 * of the blade at each pixel in red, and 255 in green where there is one.
 */
const VERTEX = `attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}`;
const FRAGMENT = `precision highp float;varying vec2 v;uniform sampler2D ids;uniform sampler2D steel;uniform sampler2D heat;
void main(){vec4 id=texture2D(ids,v);if(id.g<.5){gl_FragColor=vec4(0.);return;}
float h=texture2D(heat,vec2((floor(id.r*255.+.5)+.5)/256.,.5)).r;
float l=dot(texture2D(steel,v).rgb,vec3(.3,.6,.1));
vec3 c=mix(vec3(1.,.24,.05)*(.34+l*1.25),vec3(1.,.62,.36),smoothstep(.72,1.,h)*l*.7);
gl_FragColor=vec4(min(c,1.)*h,h);}`;

const picture = async (src: string) => {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
};

/** Heat of every blade, 0 to 1. */
export type Heat = (blade: number) => number;

export const lightRing = async (canvas: HTMLCanvasElement, still: boolean) => {
  const [ids, steel] = await Promise.all([picture("/ring/blades.webp"), picture("/ring/steel.webp")]);
  /* No sharper than it is shown: every frame fills the whole picture. */
  const sharp = Math.min(1, (canvas.clientWidth * Math.min(devicePixelRatio, 2)) / RING.width) || 1;
  canvas.width = Math.round(RING.width * sharp);
  canvas.height = Math.round(RING.height * sharp);
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!gl) return null;
  const program = gl.createProgram() as WebGLProgram;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type) as WebGLShader;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(program, 0, "p");
  gl.vertexAttribPointer(gl.getAttribLocation(program, "p"), 2, gl.FLOAT, false, 0, 0);
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.viewport(0, 0, canvas.width, canvas.height);
  const texture = (unit: number, name: string, filter: number) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.uniform1i(gl.getUniformLocation(program, name), unit);
  };
  texture(0, "ids", gl.NEAREST);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, ids);
  texture(1, "steel", gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, steel);
  texture(2, "heat", gl.NEAREST);

  const now = new Float32Array(RING.blades);
  const goal = new Float32Array(RING.blades);
  const wait = new Float32Array(RING.blades);
  const bytes = new Uint8Array(RING.blades);
  let handle = 0;
  let clock = 0;

  const paint = () => {
    now.forEach((heat, i) => (bytes[i] = Math.round(heat * 255)));
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, RING.blades, 1, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, bytes);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const tick = (time: number) => {
    const dt = Math.min(0.05, (time - clock) / 1000);
    clock = time;
    let busy = false;
    for (let i = 0; i < RING.blades; i += 1) {
      if (wait[i] > 0) {
        wait[i] -= dt;
        busy = true;
        continue;
      }
      const gap = goal[i] - now[i];
      if (Math.abs(gap) < 0.004) now[i] = goal[i];
      else {
        now[i] += gap * (1 - Math.exp(-dt * (gap > 0 ? 16 : 6)));
        busy = true;
      }
    }
    paint();
    handle = busy ? requestAnimationFrame(tick) : 0;
  };

  let pixels: Uint8ClampedArray | undefined;
  return {
    /** Moves the light. It runs outward from one blade, step seconds per blade. */
    set: (heat: Heat, from = 0, step = 0) => {
      for (let i = 0; i < RING.blades; i += 1) {
        goal[i] = heat(i);
        const away = Math.abs(i - from);
        wait[i] = goal[i] === now[i] ? 0 : Math.min(away, RING.blades - away) * step;
      }
      if (still) {
        now.set(goal);
        paint();
      } else if (!handle) {
        clock = performance.now();
        handle = requestAnimationFrame(tick);
      }
    },
    /** The blade at a point of the picture, both from 0 to 1. */
    at: (x: number, y: number) => {
      if (!pixels) {
        const copy = document.createElement("canvas");
        copy.width = RING.width;
        copy.height = RING.height;
        const context = copy.getContext("2d", { willReadFrequently: true });
        if (!context) return null;
        context.drawImage(ids, 0, 0);
        pixels = context.getImageData(0, 0, RING.width, RING.height).data;
      }
      const i = (Math.floor(y * RING.height) * RING.width + Math.floor(x * RING.width)) * 4;
      return pixels[i + 1] > 128 ? pixels[i] : null;
    },
    stop: () => {
      cancelAnimationFrame(handle);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
};

export type RingLight = NonNullable<Awaited<ReturnType<typeof lightRing>>>;
