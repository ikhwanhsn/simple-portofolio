import s from "./home.module.css";

type Chapter = {
  id: "syra" | "s3labs";
  org: string;
  title: string;
  url: string;
  description: string;
  since: string;
  agents: number;
  shot: string;
};

/** The two companies. Behind them the ring stands up and lights their share. */
const Chapters = ({
  chapters,
  total,
}: {
  chapters: Chapter[];
  total: number;
}) => (
  <div className={s.after}>
    {chapters.map((chapter) => (
      <article key={chapter.org} id={chapter.id} className={s.chapter}>
        <div className={`shell ${s.pin}`}>
          <picture className={s.key}>
            <source
              media="(max-aspect-ratio: 19/20)"
              type="image/avif"
              srcSet={`/film/${chapter.id}-t.avif`}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/film/${chapter.id}-w.avif`}
              alt=""
              width={1600}
              height={900}
              loading="lazy"
              decoding="async"
            />
          </picture>
          <div className={s.panel}>
            <div className={s.words}>
              <div className={s.hold}>
                <p className={s.count}>
                  <b data-count={chapter.agents}>{chapter.agents}</b> of {total}{" "}
                  agents
                </p>
                <h3
                  className="display title-xl"
                  data-m="slats"
                  data-span="0.42"
                >
                  {chapter.org}
                </h3>
                <p className={s.role} data-m="roll" data-span="0.36">
                  {chapter.title}, since {chapter.since}
                </p>
                <p className={s.about} data-m="light" data-span="0.5">
                  {chapter.description}
                </p>
              </div>
            </div>
            <a
              href={chapter.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`tilt ${s.screen}`}
              data-m="louvre"
              data-span="0.5"
            >
              <span className="face">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={chapter.shot}
                  alt={`${chapter.org} website`}
                  width={1400}
                  height={777}
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span className="mt-3.5 inline-block font-medium">
                <span data-t={`Visit ${chapter.org}`}>Visit {chapter.org}</span>
              </span>
            </a>
          </div>
        </div>
      </article>
    ))}
  </div>
);

export default Chapters;
