import { circle, leaf } from "@/lib/kayon";

/**
 * Cut-leather puppets as plain path data. `solid` is leather, `cut` is light
 * passing through it, `line` is a thin knife line.
 */
export type Piece = { solid: string; cut?: string; line?: string };

const TAU = Math.PI * 2;
const r = Math.round;

const polygon = (n: number, radius: number, turn: number, cx = 100, cy = 100) =>
  `M${Array.from({ length: n }, (_, i) => {
    const a = turn + (i / n) * TAU;
    return `${r(cx + Math.cos(a) * radius)} ${r(cy + Math.sin(a) * radius)}`;
  }).join("L")}Z`;

const rays = (
  cx: number,
  cy: number,
  from: number,
  length: number,
  width: number,
  n: number,
  turn = 0,
) =>
  Array.from({ length: n }, (_, i) => {
    const a = turn + (i / n) * TAU;
    return leaf(
      cx + Math.cos(a) * from,
      cy + Math.sin(a) * from,
      a,
      length,
      width,
    );
  }).join("");

/** The six agents of the brand mark, 200 x 200 each. */
const UP = -Math.PI / 2;
export const agentShapes: Record<
  "hexagon" | "square" | "diamond" | "pentagon" | "triangle" | "circle",
  Piece
> = {
  hexagon: {
    solid: polygon(6, 94, UP),
    line: polygon(6, 78, UP),
    cut: circle(100, 100, 13) + rays(100, 100, 24, 40, 10, 6, UP),
  },
  square: {
    solid: "M20 20H180V180H20Z",
    line: "M34 34H166V166H34Z",
    cut:
      circle(100, 100, 14) +
      rays(100, 100, 26, 52, 10, 4, Math.PI / 4) +
      rays(100, 100, 28, 28, 7, 4),
  },
  diamond: {
    solid: polygon(4, 98, 0),
    line: polygon(4, 78, 0),
    cut:
      circle(100, 100, 11) +
      rays(100, 100, 22, 42, 9, 4) +
      rays(100, 100, 20, 20, 6, 4, Math.PI / 4),
  },
  pentagon: {
    solid: polygon(5, 96, UP, 100, 106),
    line: polygon(5, 78, UP, 100, 106),
    cut: circle(100, 106, 12) + rays(100, 106, 22, 40, 10, 5, UP),
  },
  triangle: {
    solid: "M100 14L190 176H10Z",
    line: "M100 48L161 159H39Z",
    cut:
      circle(100, 122, 12) +
      rays(100, 122, 20, 34, 9, 3, UP) +
      rays(100, 122, 18, 15, 5, 3, -UP),
  },
  circle: {
    solid: circle(100, 100, 92),
    line: circle(100, 100, 77),
    cut: circle(100, 100, 13) + rays(100, 100, 24, 42, 9, 8),
  },
};

export type Figure = {
  back: Piece;
  body: Piece;
  /** Upper arm, forearm and prop, drawn hanging straight down from (0, 0). */
  prop: Piece;
};

/** Profile face, neck, shoulders and waist shared by the three figures. */
const FACE =
  "M168 214C150 196 150 160 180 146L226 150C238 160 246 168 300 190C306 193 304 199 298 199L262 200L268 208L256 212C260 222 250 230 226 230L220 252C250 252 270 256 284 266C276 292 246 306 238 330C234 346 236 356 240 366H162C166 352 166 342 160 328C150 304 122 290 116 264C132 254 152 252 176 252C180 238 178 226 168 214Z";
const FACE_CUT = `${leaf(222, 186, -0.1, 34, 7)}${leaf(178, 268, 0.5, 34, 8)}${leaf(222, 268, Math.PI - 0.5, 34, 8)}${circle(200, 300, 8)}`;
const FACE_LINE =
  "M132 270Q200 292 268 272M172 346H232M214 172Q230 166 244 176";

export const ARM: { upper: Piece; fore: Piece } = {
  upper: {
    solid: `M-15 0C-15 -20 15 -20 15 0L11 112C11 128 -11 128 -11 112Z`,
    cut: circle(0, 0, 5) + leaf(0, 24, Math.PI / 2, 44, 6),
    line: "M-9 84H9M-9 92H9",
  },
  fore: {
    solid: `M-12 0C-12 -16 12 -16 12 0L8 92C16 98 18 112 12 126L22 158L12 156L6 134L4 164L-5 164L-5 134L-14 154L-21 150L-12 122C-16 110 -14 98 -8 92Z`,
    cut: circle(0, 0, 4) + leaf(0, 18, Math.PI / 2, 40, 5),
    line: "M-8 78H8M-8 85H8",
  },
};

const scales = (
  rows: number,
  top: number,
  gap: number,
  half: (y: number) => number,
) =>
  Array.from({ length: rows }, (_, i) => {
    const y = top + i * gap;
    const w = half(y);
    const n = 3 + i;
    const step = (w * 2) / n;
    return Array.from(
      { length: n },
      (_, k) =>
        `M${r(200 - w + k * step)} ${y}q${r(step / 2)} ${r(gap * 0.95)} ${r(step)} 0`,
    ).join("");
  }).join("");

export const figures: Record<"syra" | "agentrail" | "s3labs", Figure> = {
  syra: {
    back: {
      solid: circle(196, 150, 128),
      line: circle(196, 150, 116),
      cut: rays(196, 150, 88, 24, 8, 20, 0.08) + circle(196, 150, 78),
    },
    body: {
      solid: `${FACE}M172 162C146 136 158 96 194 92C214 90 230 100 234 116C222 106 206 110 206 122C206 134 228 134 232 158ZM160 362H242C262 440 300 520 312 604Q200 634 88 604C100 520 138 440 160 362Z`,
      line: `${FACE_LINE}${scales(5, 404, 40, (y) => 36 + (y - 362) * 0.29)}M94 592Q200 620 306 592`,
      cut: `${FACE_CUT}${leaf(182, 136, -1.2, 32, 8)}${circle(200, 378, 9)}`,
    },
    prop: {
      solid: circle(0, 0, 40),
      line: circle(0, 0, 31),
      cut: "M-6 -20H6V20H-6ZM-18 -4H-10V4H-18ZM10 -4H18V4H10Z",
    },
  },
  agentrail: {
    back: {
      solid:
        "M150 250C60 236 28 150 62 74C84 24 150 -2 206 22C252 42 262 92 232 118C206 140 168 122 172 94C176 74 200 72 206 88C214 62 178 48 150 66C112 90 118 156 176 176Z",
      line: "M150 232C76 218 48 148 78 84C100 44 150 22 196 38",
      cut: [0, 1, 2, 3, 4, 5, 6]
        .map((i) => {
          const a = 2.55 + i * 0.36;
          return leaf(158 + Math.cos(a) * 62, 132 + Math.sin(a) * 70, a, 24, 6);
        })
        .join(""),
    },
    body: {
      solid: `${FACE}M176 158C172 130 190 116 210 116C228 116 238 134 232 158ZM160 362H242C258 420 268 500 336 604H64C132 500 144 420 160 362Z`,
      line: `${FACE_LINE}M180 372C172 440 150 520 116 598M222 372C230 440 250 520 284 598`,
      cut: `${FACE_CUT}${[0, 1, 2, 3, 4, 5, 6]
        .map((i) => {
          const y = 386 + i * (24 + i * 1.6);
          const w = 26 + i * 10.5;
          const h = 8 + i * 1.6;
          return `M${200 - w} ${r(y)}H${200 + w}L${r(200 + w + 3)} ${r(y + h)}H${r(200 - w - 3)}Z`;
        })
        .join("")}`,
    },
    prop: {
      solid:
        "M-7 -74H7V54H-7ZM-34 -96H34C40 -96 44 -88 44 -80C44 -70 40 -64 34 -64H-34L-48 -80Z",
      line: "M-28 -80H32",
    },
  },
  s3labs: {
    back: {
      solid:
        "M158 22H242V44H230V96C262 116 284 146 288 186H112C116 146 138 116 170 96V44H158Z",
      line: "M182 44V102C156 118 138 140 130 170H270C262 140 244 118 218 102V44",
      cut:
        circle(156, 150, 7) +
        circle(244, 156, 6) +
        circle(232, 130, 9) +
        circle(200, 76, 6),
    },
    body: {
      solid: `${FACE}M174 160C172 134 186 124 204 124C222 124 236 136 230 158ZM160 362H242V404C262 452 330 520 330 574C330 600 312 608 290 608H112C90 608 72 600 72 574C72 520 140 452 160 404Z`,
      line: `${FACE_LINE}M152 440H250M100 552C134 528 166 576 200 552C234 528 266 576 302 552`,
      cut: `${FACE_CUT}${circle(182, 514, 14)}${circle(226, 486, 10)}${circle(204, 460, 7)}${circle(236, 528, 7)}${circle(158, 536, 6)}${circle(150, 490, 6)}${leaf(120, 590, 0, 40, 6)}${leaf(182, 590, 0, 40, 6)}${leaf(244, 590, 0, 40, 6)}`,
    },
    prop: {
      solid: "M-14 -64H14V-56H10V30C10 46 -10 46 -10 30V-56H-14Z",
      cut: "M-5 -12H5V28C5 36 -5 36 -5 28Z",
    },
  },
};

const pennant = (x: number, y: number, flip: number, w: number, h: number) =>
  `M${x} ${y}C${x + flip * w * 0.35} ${y - 16} ${x + flip * w * 0.6} ${y + 14} ${x + flip * w} ${y - 4}L${x + flip * w * 0.78} ${y + h / 2}L${x + flip * w} ${y + h}C${x + flip * w * 0.6} ${y + h + 14} ${x + flip * w * 0.35} ${y + h - 14} ${x} ${y + h}Z`;

const candle = (x: number, y: number, h: number) =>
  `M${x - 13} ${y}H${x - 3}V${y - 20}H${x + 3}V${y}H${x + 13}V${y + h}H${x + 3}V${y + h + 20}H${x - 3}V${y + h}H${x - 13}Z`;

/** One raised hand, wrist at (x, 560), fingers up. */
const hand = (x: number, top: number, lean: number) =>
  `M${x - 20} 604L${x - 15 + lean * 0.4} ${top + 130}C${x - 34 + lean} ${top + 100} ${x - 40 + lean} ${top + 70} ${x - 44 + lean} ${top + 48}L${x - 34 + lean} ${top + 46}L${x - 22 + lean} ${top + 78}L${x - 24 + lean} ${top + 12}L${x - 13 + lean} ${top + 10}L${x - 7 + lean} ${top + 66}L${x - 3 + lean} ${top}H${x + 8 + lean}L${x + 8 + lean} ${top + 66}L${x + 18 + lean} ${top + 12}L${x + 28 + lean} ${top + 15}L${x + 22 + lean} ${top + 90}C${x + 22 + lean} ${top + 112} ${x + 18 + lean * 0.8} ${top + 122} ${x + 15 + lean * 0.4} ${top + 134}L${x + 20} 604Z`;

/** Still emblems, 400 x 640 like the figures. */
export const emblems: Record<"tabriiz" | "nation" | "goumkm", Piece> = {
  tabriiz: {
    solid: `${circle(200, 158, 122)}${hand(80, 268, 24)}${hand(200, 300, 0)}${hand(320, 268, -24)}M30 590H370V616H30Z`,
    line: `${circle(200, 158, 106)}${circle(200, 158, 54)}`,
    cut: `${rays(200, 158, 62, 38, 11, 12)}M200 118L226 158L200 198L174 158Z${[80, 200, 320].map((x) => leaf(x, 570, -Math.PI / 2, 70, 7)).join("")}`,
  },
  nation: {
    solid: `M192 20H208V610H192ZM86 120H98V610H86ZM302 120H314V610H302Z${pennant(208, 40, 1, 150, 92)}${pennant(86, 140, -1, 78, 70)}${pennant(314, 170, 1, 78, 70)}${candle(56, 420, 90)}${candle(142, 350, 130)}${candle(256, 280, 150)}${candle(348, 340, 110)}M20 590H380V616H20Z`,
    line: "M226 60C262 50 286 76 326 62M226 112C262 102 286 126 326 114",
    cut: `${circle(270, 88, 13)}${leaf(142, 372, Math.PI / 2, 86, 6)}${leaf(256, 304, Math.PI / 2, 100, 6)}${leaf(56, 434, Math.PI / 2, 60, 6)}${leaf(348, 360, Math.PI / 2, 70, 6)}${[60, 130, 200, 270].map((x) => leaf(x, 603, 0, 50, 5)).join("")}`,
  },
  goumkm: {
    solid:
      "M60 150H340L384 262C384 296 340 296 330 268C324 296 282 296 274 268C268 296 226 296 218 268C212 296 170 296 164 268C158 296 116 296 108 268C100 296 58 296 52 268C40 292 16 288 16 262ZM52 280H68V400H332V280H348V616H52ZM186 92H214V150H186ZM150 60C150 30 250 30 250 60L238 96H162ZM84 400C84 350 148 350 148 400ZM160 400C160 340 236 340 236 400ZM248 400C248 356 316 356 316 400Z",
    line: "M60 182H352M76 424H324M76 594H324M116 150L104 252M172 150L162 252M228 150L238 252M284 150L296 252",
    cut: `${rays(130, 510, 18, 34, 9, 8)}${circle(130, 510, 10)}${rays(270, 510, 18, 34, 9, 8)}${circle(270, 510, 10)}${circle(116, 384, 6)}${circle(198, 376, 7)}${circle(282, 386, 6)}${leaf(172, 68, 0, 56, 9)}`,
  },
};
