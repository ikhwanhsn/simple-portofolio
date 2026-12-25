import { agentOrgs, countOrgAgents, type AgentOrg } from "@/data/agents";

/**
 * Draws the kayon (gunungan), the tree-shaped leaf that opens and closes a
 * wayang performance, from the live agent roster. Every orchestrator is a
 * rosette on the trunk, every lead a round cut, every micro a leaf-shaped cut.
 * Units are a 1200 x 1840 viewBox, rounded to integers to keep the markup small.
 */
export const KAYON_VIEWBOX = "0 0 1200 1840";

export type KayonCut = {
  x: number;
  y: number;
  name: string;
  role: string;
  org: string;
};

export type KayonArt = {
  body: string;
  veins: string;
  gate: string;
  human: string;
  orgs: { id: string; name: string; d: string }[];
  cuts: KayonCut[];
};

const CX = 600;
const r = Math.round;

const HALF_OUTLINE: [number, number][][] = [
  [
    [606, 150],
    [650, 250],
    [742, 352],
  ],
  [
    [850, 474],
    [1010, 640],
    [1084, 850],
  ],
  [
    [1150, 1040],
    [1176, 1190],
    [1110, 1290],
  ],
  [
    [1062, 1362],
    [980, 1376],
    [916, 1384],
  ],
  [
    [968, 1420],
    [980, 1500],
    [944, 1664],
  ],
];

function outline(scale = 1): string {
  const sx = (x: number) => r(CX + (x - CX) * scale);
  const sy = (y: number) => r(888 + (y - 888) * scale);
  const right = HALF_OUTLINE.map(
    (c) => `C${c.map(([x, y]) => `${sx(x)} ${sy(y)}`).join(" ")}`,
  ).join("");
  const points = [[CX, 16], ...HALF_OUTLINE.flat()] as [number, number][];
  const back = points.map(([x, y]) => [2 * CX - x, y]).reverse();
  let left = "";
  for (let i = 1; i < back.length; i += 3) {
    left += `C${back
      .slice(i, i + 3)
      .map(([x, y]) => `${sx(x)} ${sy(y)}`)
      .join(" ")}`;
  }
  return `M${CX} ${sy(16)}${right}Q${CX} ${sy(1716)} ${sx(2 * CX - 944)} ${sy(1664)}${left}Z`;
}

export const circle = (x: number, y: number, radius: number) => {
  const d = r(radius);
  return `M${r(x - radius)} ${r(y)}a${d} ${d} 0 1 0 ${2 * d} 0a${d} ${d} 0 1 0 ${-2 * d} 0Z`;
};

/** A leaf-shaped knife cut starting at (x, y), pointing along `angle`. */
export const leaf = (
  x: number,
  y: number,
  angle: number,
  length: number,
  width: number,
) => {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const p = (along: number, across: number) =>
    `${r(along * c - across * s)} ${r(along * s + across * c)}`;
  return `M${r(x)} ${r(y)}c${p(length * 0.2, width)} ${p(length * 0.72, width * 0.8)} ${p(length, 0)}c${p(-length * 0.28, -width * 0.8)} ${p(-length * 0.8, -width)} ${p(-length, 0)}Z`;
};

type Slot = { x: number; y: number; angle: number; size: number };

/** Branch rows from the roots up: trunk height, sprigs per side, reach. */
const ROWS: [number, number, number][] = [
  [1240, 4, 418],
  [1100, 4, 414],
  [960, 4, 376],
  [824, 4, 326],
  [692, 3, 250],
  [566, 3, 196],
  [452, 2, 124],
  [350, 1, 62],
];

function buildSlots() {
  const slots: Slot[] = [];
  const veins: string[] = [];
  ROWS.forEach(([y, count, reach], row) => {
    const start = row < 4 ? 116 : row < 6 ? 98 : 80;
    const lift = 40 + reach * 0.16;
    for (const side of [-1, 1]) {
      veins.push(
        `M${CX + side * 40} ${y + 66}C${r(CX + side * reach * 0.4)} ${y + 84} ${r(CX + side * reach * 0.82)} ${r(y + 74 - lift * 0.35)} ${CX + side * reach} ${r(y + 52 - lift)}`,
      );
    }
    for (let i = 0; i < count; i += 1) {
      const t = count === 1 ? 0 : i / (count - 1);
      const dx = count === 1 ? reach : start + (reach - start) * t;
      const bend = Math.pow(dx / reach, 2) * lift;
      for (const side of [-1, 1]) {
        veins.push(
          `M${r(CX + side * dx)} ${r(y + 54 - bend)}v${r(20 - 12 * (dx / reach))}`,
        );
      }
      for (const side of [-1, 1]) {
        const lean = 0.08 + (dx / 452) * 0.62;
        slots.push({
          x: CX + side * dx,
          y: y + 36 - bend,
          angle: -Math.PI / 2 + side * lean,
          size: row > 5 ? 0.72 : row > 3 ? 0.76 : 0.96,
        });
      }
    }
  });
  slots.push({ x: CX, y: 262, angle: -Math.PI / 2, size: 0.95 });
  return { slots, veins: veins.join("") };
}

function rosette(y: number, radius: number) {
  let d = circle(CX, y, radius * 0.4);
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    d += leaf(
      CX + Math.cos(a) * radius * 0.6,
      y + Math.sin(a) * radius * 0.6,
      a,
      radius * 0.62,
      radius * 0.2,
    );
  }
  return d;
}

export function buildKayon(orgs: AgentOrg[] = agentOrgs): KayonArt {
  const { slots, veins } = buildSlots();
  const cuts: KayonCut[] = [];
  const total = orgs.reduce((n, org) => n + countOrgAgents(org), 0);
  let next = 0;
  let trunkY = 1262;

  const drawn = orgs.map((org) => {
    const share = countOrgAgents(org) / total;
    const radius = 34 + share * 76;
    let d = rosette(trunkY, radius);
    cuts.push({
      x: CX,
      y: trunkY,
      name: org.orchestrator,
      role: "Orchestrator",
      org: org.name,
    });
    trunkY -= 172;

    org.leads.forEach((lead) => {
      const slot = slots[next % slots.length];
      next += 1;
      const { x, y, angle, size } = slot;
      d += circle(x, y, 11 * size);
      cuts.push({ x, y, name: lead.name, role: lead.role, org: org.name });
      const n = lead.micros.length;
      const spread = Math.min(2.2, 0.6 * (n - 1));
      lead.micros.forEach((micro, i) => {
        const a = angle + (n === 1 ? 0 : -spread / 2 + (spread * i) / (n - 1));
        const middle = 1 - Math.abs(n === 1 ? 0 : (i / (n - 1)) * 2 - 1);
        const length = (56 + middle * 26) * size;
        const sx = x + Math.cos(a) * 20 * size;
        const sy = y + Math.sin(a) * 20 * size;
        d += leaf(sx, sy, a, length, (n > 4 ? 9 : 15) * size);
        cuts.push({
          x: r(sx + (Math.cos(a) * length) / 2),
          y: r(sy + (Math.sin(a) * length) / 2),
          name: micro.name,
          role: micro.focus,
          org: org.name,
        });
      });
    });
    return { id: org.id, name: org.name, d };
  });

  const trunk = [-1, 1]
    .map(
      (s) =>
        `M${CX + s * 76} 1330C${CX + s * 58} 1100 ${CX + s * 74} 800 ${CX + s * 16} 330`,
    )
    .join("");
  const roofs = [0, 1, 2]
    .map((i) => {
      const w = 236 - i * 62;
      const y = 1440 - i * 34;
      return `M${CX - w} ${y}Q${CX - w * 0.5} ${y - 6} ${CX} ${y - 30}Q${CX + w * 0.5} ${y - 6} ${CX + w} ${y}`;
    })
    .join("");
  const posts = [-1, 1]
    .map((s) =>
      [112, 150, 188]
        .map((dx) => `M${CX + s * dx} 1476V${1640 - dx * 0.08}`)
        .join(""),
    )
    .join("");

  const steps = [-1, 1]
    .map((s) =>
      [0, 1, 2]
        .map((i) =>
          leaf(
            CX + s * (232 + i * 36),
            1640 - i * 9,
            -Math.PI / 2 + s * 0.12,
            150 - i * 26,
            12,
          ),
        )
        .join(""),
    )
    .join("");

  return {
    body: outline(),
    veins: outline(0.945) + veins + trunk + roofs + posts,
    gate: `${steps}M${CX - 78} 1642V1536Q${CX - 78} 1462 ${CX} 1456Q${CX + 78} 1462 ${CX + 78} 1536V1642Q${CX} 1654 ${CX - 78} 1642Z`,
    human: `${circle(CX, 1504, 17)}M${CX - 24} 1546Q${CX - 24} 1525 ${CX} 1525Q${CX + 24} 1525 ${CX + 24} 1546L${CX + 18} 1649H${CX - 18}Z`,
    orgs: drawn,
    cuts,
  };
}
