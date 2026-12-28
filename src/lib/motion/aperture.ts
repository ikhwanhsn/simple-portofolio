/**
 * The next page opens through an iris: straight blades that twist as they draw
 * back, with a line of light along their edge. Both pages are clipped to the
 * same shape, a little apart; the light is what shows between them.
 */
const BLADES = 11;
const STEPS = 9;

/** The outline of the opening at a given reach and twist, as clip-path points. */
const outline = (x: number, y: number, reach: number, twist: number) => {
  const points: string[] = [];
  for (let i = 0; i <= BLADES; i += 1)
    for (const [turn, out] of [[0, 1], [0.86, 1.09]]) {
      const angle = ((i + turn) / BLADES) * Math.PI * 2 + twist;
      points.push(`${(x + Math.cos(angle) * reach * out).toFixed(1)}px ${(y + Math.sin(angle) * reach * out).toFixed(1)}px`);
    }
  return points;
};

export const aperture = (x: number, y: number) => {
  const w = innerWidth;
  const h = innerHeight;
  /* The flat of a blade is closer than its corner, hence the extra reach. */
  const far = Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) * 1.12;
  const frame = ["0px 0px", `${w}px 0px`, `${w}px ${h}px`, `0px ${h}px`, "0px 0px"];
  const next: Keyframe[] = [];
  const last: Keyframe[] = [];
  for (let i = 0; i < STEPS; i += 1) {
    const t = i / (STEPS - 1);
    const reach = far * t ** 1.4;
    const twist = (1 - t) * -1.7;
    next.push({ clipPath: `polygon(${outline(x, y, reach, twist).join()})` });
    const hole = outline(x, y, reach + 2 + 9 * Math.sin(Math.PI * t), twist);
    last.push({ clipPath: `polygon(evenodd, ${[...frame, ...hole, hole[0], frame[0]].join()})` });
  }
  const timing = { duration: w < 760 ? 440 : 540, easing: "cubic-bezier(0.3, 0, 0.3, 1)", fill: "both" as const };
  const root = document.documentElement;
  root.animate(next, { ...timing, pseudoElement: "::view-transition-new(root)" });
  root.animate(last, { ...timing, pseudoElement: "::view-transition-old(root)" });
};
