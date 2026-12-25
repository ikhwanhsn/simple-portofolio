import { buildKayon } from "@/lib/kayon";

export const dynamic = "force-static";

export function GET() {
  return Response.json(
    buildKayon().cuts.map(({ x, y, ...cut }) => ({
      x: Math.round(x),
      y: Math.round(y),
      ...cut,
    })),
  );
}
