type BrandMarkProps = {
  className?: string;
  title?: string;
};

/** The brand mark: one solid block, opened into I and H by three curved cuts. */
const BrandMark = ({
  className = "size-5",
  title = "Ikhwanul Husna",
}: BrandMarkProps) => (
  <svg
    viewBox="0 0 96 96"
    fill="currentColor"
    className={`brand-mark shrink-0 ${className}`}
    role={title ? "img" : undefined}
    aria-label={title || undefined}
    aria-hidden={title ? undefined : true}
  >
    <path d="M0 0H32Q32 48 10 96H0Z" />
    <path d="M40 0H63Q63 19.75 59.44 39.5H74.61Q78 19.75 78 0H96V96H58Q66.44 75.75 71.32 55.5H55.98Q50.86 75.75 42 96H19Q40 48 40 0Z" />
  </svg>
);

export default BrandMark;
