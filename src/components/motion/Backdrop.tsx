import s from "./backdrop.module.css";

/**
 * The film behind a page. A photograph until the first input; after that the
 * stage draws the page's scenes on the canvas. See lib/motion/stage.
 */
const Backdrop = ({
  page,
  still,
  alt = "",
  loop,
}: {
  page: string;
  /** The first frame, shown until the film is ready. */
  still?: string;
  alt?: string;
  /** A short video that plays while the first screen is at rest. */
  loop?: string;
}) => (
  <div className={`backdrop ${s.backdrop}`} data-page={page}>
    <div className={s.object}>
      {still ? (
        <picture>
          <source media="(max-aspect-ratio: 19/20)" type="image/avif" srcSet={`/film/${still}-t.avif`} />
          <source type="image/avif" srcSet={`/film/${still}-w.avif`} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/film/${still}-w.webp`} alt={alt} width={1600} height={900} fetchPriority="high" decoding="async" />
        </picture>
      ) : null}
      <canvas aria-hidden />
      {loop ? <video data-loop={loop} muted loop playsInline preload="none" aria-hidden tabIndex={-1} /> : null}
    </div>
  </div>
);

export default Backdrop;
