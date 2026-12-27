"use client";

import { useState, type PointerEvent } from "react";
import { finHeights } from "@/components/Fins";
import { formatUsd } from "@/lib/syra";

type SparklineProps = {
  values: number[];
  label: string;
};

/** Closing prices as blades: the last one is lit until you point at another. */
const Sparkline = ({ values, label }: SparklineProps) => {
  const [active, setActive] = useState<number | null>(null);
  if (values.length < 2) return null;

  const heights = finHeights(values);
  const lit = active ?? values.length - 1;
  const point = (event: PointerEvent<SVGSVGElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const at = Math.floor(
      ((event.clientX - box.left) / box.width) * values.length,
    );
    setActive(Math.min(values.length - 1, Math.max(0, at)));
  };

  return (
    <figure className="relative pt-12">
      <p
        className="pointer-events-none absolute top-0 -translate-x-1/2 whitespace-nowrap font-medium tabular-nums text-hot transition-opacity duration-100"
        style={{
          left: `clamp(3rem, ${((lit + 0.5) / values.length) * 100}%, calc(100% - 3rem))`,
          opacity: active == null ? 0 : 1,
        }}
        aria-live="polite"
      >
        {formatUsd(values[lit])}
      </p>
      <svg
        role="img"
        aria-label={label}
        viewBox={`0 0 ${values.length} 100`}
        preserveAspectRatio="none"
        className="fins h-[clamp(13rem,42svh,30rem)] cursor-crosshair touch-pan-y"
        onPointerMove={point}
        onPointerDown={point}
        onPointerLeave={() => setActive(null)}
      >
        {heights.map((height, i) => (
          <rect
            key={i}
            className="fin"
            data-hot={i === lit ? "" : undefined}
            x={i}
            y={100 - height}
            width={0.94}
            height={height}
          />
        ))}
        <rect width={values.length} height={100} fill="transparent" />
      </svg>
      <figcaption className="sr-only">{label}</figcaption>
    </figure>
  );
};

export default Sparkline;
