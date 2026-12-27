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
  className = "",
}: {
  values: number[];
  last?: boolean;
  className?: string;
}) => (
  <svg
    viewBox={`0 0 ${values.length} 100`}
    preserveAspectRatio="none"
    aria-hidden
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
