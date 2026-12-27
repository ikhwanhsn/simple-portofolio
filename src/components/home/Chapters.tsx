"use client";

import { useEffect, useRef, useState } from "react";
import Still from "@/components/Still";
import s from "./home.module.css";

type Chapter = {
  org: string;
  title: string;
  url: string;
  description: string;
  since: string;
  agents: number | null;
  shot: string;
  ring: "syra" | "steel" | "s3labs";
};

const Chapters = ({
  chapters,
  total,
}: {
  chapters: Chapter[];
  total: number;
}) => {
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.i));
          }
        }),
      { rootMargin: "-55% 0px -44% 0px" },
    );
    root.current
      ?.querySelectorAll("[data-i]")
      .forEach((node) => seen.observe(node));
    return () => seen.disconnect();
  }, []);

  const count = chapters[active].agents;

  return (
    <div ref={root} className={s.chapters}>
      <div className={s.stage} aria-hidden>
        <div className={s.stack}>
          {chapters.map((chapter, i) => (
            <div key={chapter.org} data-on={i === active}>
              <Still name={chapter.ring} alt="" width={1100} height={957} />
            </div>
          ))}
        </div>
        <p className={s.count}>
          {count
            ? `${count} of ${total} agents`
            : "Shipped by an agent workforce"}
        </p>
      </div>
      <div className={s.panels}>
        {chapters.map((chapter, i) => (
          <article key={chapter.org} data-i={i} className={s.panel}>
            <h3 className="display title-xl">{chapter.org}</h3>
            <p className={s.role}>
              {chapter.title}, since {chapter.since}
            </p>
            <p className={s.about}>{chapter.description}</p>
            <a
              href={chapter.url}
              target="_blank"
              rel="noopener noreferrer"
              className={s.screen}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={chapter.shot}
                alt={`${chapter.org} website`}
                width={1400}
                height={777}
                loading="lazy"
                decoding="async"
              />
              <span className="hover-hot mt-3.5 inline-block font-medium">
                Visit {chapter.org}
              </span>
            </a>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Chapters;
