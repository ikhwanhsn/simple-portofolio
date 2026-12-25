import type { BlogPost } from "@/data/blog";
import { circle, leaf } from "@/lib/kayon";

/**
 * Every note gets its own cut leaf, read off the text: one node per section,
 * one leaf-shaped cut per paragraph, as long as the paragraph is wordy.
 */
export function buildPostLeaf(post: BlogPost) {
  const paragraphs = post.sections.flatMap((section, index) =>
    section.paragraphs.map((text, i) => ({
      words: text.split(/\s+/).length,
      opens: i === 0,
      index,
    })),
  );
  const count = paragraphs.length;
  const longest = Math.max(...paragraphs.map((p) => p.words));
  const seed = Array.from(post.slug).reduce(
    (n, c) => (n * 31 + c.charCodeAt(0)) % 997,
    7,
  );
  const half = 92 + (seed % 5) * 11;
  const belly = 250 + (seed % 4) * 38;
  const step = Math.min(56, 360 / count);
  const bottom = 446;
  const top = bottom - step * (count - 0.3);
  let cut = "";
  const line = `M150 ${bottom + 22}V${Math.round(Math.max(64, top - 30))}M112 476Q150 490 188 476`;

  /** Half the leaf's width at height y, minus a margin for the edge. */
  const room = (y: number) => {
    const span =
      y < belly ? (y - 14) / (belly - 14) : (506 - y) / (506 - belly);
    return half * Math.pow(Math.max(0, span), y < belly ? 0.85 : 0.5) - 20;
  };

  paragraphs.forEach((paragraph, i) => {
    const y = bottom - i * step;
    const reach = Math.max(18, room(y - 26));
    const size = 0.55 + 0.45 * (paragraph.words / longest);
    const width = Math.min(21, step * 0.4);
    for (const side of [-1, 1]) {
      const tilt = -0.5 - (i / count) * 0.35;
      cut += leaf(
        150 + side * 8,
        y,
        side === 1 ? tilt : Math.PI - tilt,
        (reach * size) / Math.cos(tilt),
        width,
      );
    }
    if (paragraph.opens) cut += circle(150, y + step * 0.42, 7);
  });

  const l = 150 - half;
  const w = 150 + half;
  return {
    body: `M150 14C158 ${belly * 0.42} ${w - 6} ${belly * 0.6} ${w} ${belly}C${w + 4} ${belly + 90} ${190 + half * 0.2} 476 186 494H114C${110 - half * 0.2} 476 ${l - 4} ${belly + 90} ${l} ${belly}C${l + 6} ${belly * 0.6} 142 ${belly * 0.42} 150 14Z`,
    line,
    cut,
  };
}
