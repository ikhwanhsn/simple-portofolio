type StillProps = {
  name:
    | "about"
    | "blog"
    | "hero"
    | "lost"
    | "now"
    | "other"
    | "s3labs"
    | "steel"
    | "syra"
    | "uof";
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
};

/** One rendered photograph of the ring, sized for the screen it lands on. */
const Still = ({
  name,
  alt,
  width,
  height,
  priority,
  className,
}: StillProps) => (
  <picture className={className}>
    <source
      media="(max-width: 760px)"
      type="image/avif"
      srcSet={`/ring/${name}-s.avif`}
    />
    <source type="image/avif" srcSet={`/ring/${name}.avif`} />
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      src={`/ring/${name}.webp`}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  </picture>
);

export default Still;
