/** The steel every chart blade is cut from. Rendered once, in the layout. */
export const FinSteel = () => (
  <svg width="0" height="0" className="absolute" aria-hidden>
    <defs>
      <linearGradient id="fin-steel" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#efece7" />
        <stop offset="0.14" stopColor="#a29e97" />
        <stop offset="0.5" stopColor="#3f3d3a" />
        <stop offset="1" stopColor="#0c0c0b" />
      </linearGradient>
      <linearGradient id="fin-hot" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#ff9a66" />
        <stop offset="0.2" stopColor="#e8420f" />
        <stop offset="1" stopColor="#4a1303" />
      </linearGradient>
    </defs>
  </svg>
);

/** Heights from 0 to 100, scaled between the lowest and highest value. */
export const finHeights = (values: number[], floor = 14) => {
  const low = Math.min(...values);
  const span = Math.max(...values) - low || 1;
  return values.map((value) => floor + ((value - low) / span) * (100 - floor));
};

/** A row of upright blades, one per value. */
const Fins = ({
  values,
  last,
  motion,
  className = "",
}: {
  values: number[];
  last?: boolean;
  /** The light strikes the blades one after another; see lib/motion. */
  motion?: boolean;
  className?: string;
}) => (
  <svg
    viewBox={`0 0 ${values.length} 100`}
    preserveAspectRatio="none"
    aria-hidden
    data-m={motion ? "fins" : undefined}
    data-span={motion ? "0.5" : undefined}
    className={`fins ${className}`}
  >
    {finHeights(values).map((height, i) => (
      <rect
        key={i}
        className="fin"
        data-hot={last && i === values.length - 1 ? "" : undefined}
        x={i}
        y={100 - height}
        width={0.94}
        height={height}
      />
    ))}
  </svg>
);

export default Fins;
