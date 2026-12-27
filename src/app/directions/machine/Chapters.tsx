"use client";

import { useEffect, useRef, useState } from "react";
import s from "./machine.module.css";

type Chapter = {
  org: string;
  title: string;
  url: string;
  description: string;
  since: string;
  agents: number | null;
  shot: string;
  ring: string;
};

const Chapters = ({ chapters }: { chapters: Chapter[] }) => {
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.i));
        }),
      { rootMargin: "-55% 0px -44% 0px" },
    );
    root.current?.querySelectorAll("[data-i]").forEach((node) => seen.observe(node));
    return () => seen.disconnect();
  }, []);

  return (
    <div ref={root} className={s.chapters}>
      <div className={s.stage} aria-hidden>
        <div className={s.stack}>
          {chapters.map((chapter, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={chapter.org}
              src={chapter.ring}
              alt=""
              width={1100}
              height={957}
              loading="lazy"
              decoding="async"
              data-on={i === active}
            />
          ))}
        </div>
        <p className={s.count}>
          {chapters[active].agents ? `${chapters[active].agents} of 256 agents` : "Shipped by an agent workforce"}
        </p>
      </div>
      <div className={s.panels}>
        {chapters.map((chapter, i) => (
          <article key={chapter.org} data-i={i} data-on={i === active} className={s.panel}>
            <h3>{chapter.org}</h3>
            <p className={s.role}>
              {chapter.title}, since {chapter.since}
            </p>
            <p className={s.about}>{chapter.description}</p>
            <a href={chapter.url} target="_blank" rel="noopener noreferrer" className={s.screen}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={chapter.shot} alt={`${chapter.org} website`} width={1400} height={777} loading="lazy" decoding="async" />
              <span>Visit {chapter.org}</span>
            </a>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Chapters;
