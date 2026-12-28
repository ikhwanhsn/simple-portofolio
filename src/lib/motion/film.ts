/**
 * A path-traced film whose playhead is the scroll position.
 *
 * Each scene is one file: a table of byte offsets, then every frame as an AVIF,
 * coarse to fine, so a half-loaded scene already plays end to end.
 */
export type SceneId = "A" | "B" | "C" | "D" | "E" | "F" | "one" | "voice" | "deck" | "dial";

type Scene = { blobs: (Blob | undefined)[]; loading: boolean };

/** The order frames are stored in: every 8th, then the gaps between them. */
const packOrder = (count: number) => {
  const order: number[] = [];
  for (const step of [8, 4, 2, 1])
    for (let i = 0; i < count; i += step)
      if (step === 8 || i % (step * 2) !== 0) order.push(i);
  return order;
};

export const createFilm = (
  canvas: HTMLCanvasElement,
  tall: boolean,
  counts: Record<SceneId, number>,
) => {
  canvas.width = tall ? 720 : 1600;
  canvas.height = tall ? 1440 : 900;
  const context = canvas.getContext("2d", { alpha: false });
  const scenes = new Map<SceneId, Scene>();
  const frames = new Map<string, ImageBitmap>();
  const decoding = new Set<string>();
  const life = new AbortController();
  const capacity = tall ? 18 : 22;
  let wanted: [SceneId, number][] = [];
  let last = "";
  let failed = !context;

  const load = async (id: SceneId) => {
    if (scenes.has(id) || failed) return;
    const scene: Scene = { blobs: [], loading: true };
    scenes.set(id, scene);
    try {
      const response = await fetch(`/film/${tall ? "t" : "w"}${id}.bin`, {
        signal: life.signal,
      });
      if (!response.ok || !response.body) throw new Error("film missing");
      const order = packOrder(counts[id]);
      const head = 4 * (order.length + 1);
      const reader = response.body.getReader();
      let buffer = new Uint8Array(Number(response.headers.get("content-length")) || 1 << 20);
      let filled = 0;
      let done = 0;
      let offsets: Uint32Array | undefined;
      for (;;) {
        const { value, done: ended } = await reader.read();
        if (value) {
          if (filled + value.length > buffer.length) {
            const bigger = new Uint8Array((filled + value.length) * 2);
            bigger.set(buffer.subarray(0, filled));
            buffer = bigger;
          }
          buffer.set(value, filled);
          filled += value.length;
        }
        if (!offsets && filled >= head) offsets = new Uint32Array(buffer.slice(0, head).buffer);
        while (offsets && done < order.length && offsets[done + 1] <= filled) {
          scene.blobs[order[done]] = new Blob(
            [buffer.slice(offsets[done], offsets[done + 1])],
            { type: "image/avif" },
          );
          done += 1;
        }
        if (ended) break;
      }
      if (done < order.length) throw new Error("film cut short");
    } catch {
      if (!life.signal.aborted && !scene.blobs.length) scenes.delete(id);
    } finally {
      scene.loading = false;
    }
  };

  const decode = () => {
    for (const [id, i] of wanted) {
      if (decoding.size >= 3) return;
      const key = id + i;
      const blob = scenes.get(id)?.blobs[i];
      if (!blob || frames.has(key) || decoding.has(key)) continue;
      decoding.add(key);
      createImageBitmap(blob)
        .then((bitmap) => {
          if (life.signal.aborted) return bitmap.close();
          frames.set(key, bitmap);
          trim();
        })
        .catch(() => {
          failed = true;
        })
        .finally(() => {
          decoding.delete(key);
          if (!life.signal.aborted && !failed) decode();
        });
    }
  };

  /** Drops the frames furthest from the playhead. */
  const trim = () => {
    if (frames.size <= capacity) return;
    const keep = new Set(wanted.map(([id, i]) => id + i));
    for (const [key, bitmap] of Array.from(frames)) {
      if (frames.size <= capacity) return;
      if (keep.has(key)) continue;
      bitmap.close();
      frames.delete(key);
    }
  };

  const nearest = (id: SceneId, at: number) => {
    const count = counts[id];
    for (let gap = 0; gap < count; gap += 1) {
      if (frames.has(id + (at - gap))) return at - gap;
      if (frames.has(id + (at + gap))) return at + gap;
    }
    return -1;
  };

  /** Draws the scene at a fractional frame. False when nothing is ready yet. */
  const draw = (id: SceneId, at: number, direction: number, next?: SceneId) => {
    if (failed || !context) return false;
    const top = counts[id] - 1;
    const position = Math.min(top, Math.max(0, at));
    const base = Math.floor(position);
    const list: [SceneId, number][] = [];
    const blobs = scenes.get(id)?.blobs ?? [];
    const want = (i: number) => {
      if (i >= 0 && i <= top) list.push([id, i]);
    };
    want(base);
    want(base + 1);
    for (let i = 1; i < 9; i += 1) {
      want(direction < 0 ? base - i : base + 1 + i);
      if (i < 4) want(direction < 0 ? base + 1 + i : base - i);
    }
    /* While the fine frames are still arriving, keep the coarse ones ready. */
    if (blobs[base] === undefined) {
      const coarse = Math.round(position / 8) * 8;
      want(coarse);
      want(coarse + 8 * direction);
    }
    /* The opening of the next scene is ready before the page gets there. */
    if (next) [0, 1, 2].forEach((i) => list.push([next, i]));
    wanted = list;
    decode();

    const lower = nearest(id, base);
    if (lower < 0) return last.startsWith(id);
    const part = position - base;
    const upper = lower === base ? frames.get(id + (base + 1)) : undefined;
    const stamp = id + lower + (upper ? part.toFixed(2) : "");
    if (stamp === last) return true;
    last = stamp;
    context.globalAlpha = 1;
    context.drawImage(frames.get(id + lower) as ImageBitmap, 0, 0);
    if (upper && part > 0.01) {
      context.globalAlpha = part;
      context.drawImage(upper, 0, 0);
    }
    return true;
  };

  return {
    load,
    draw,
    ready: (id: SceneId) => scenes.get(id)?.loading === false,
    get failed() {
      return failed;
    },
    stop: () => {
      life.abort();
      frames.forEach((bitmap) => bitmap.close());
      frames.clear();
    },
  };
};
