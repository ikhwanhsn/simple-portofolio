"use client";

import { useEffect, useRef } from "react";

/** The article as a stack of blades beside the text; read ones light up. */
const ReadingRail = ({ widths }: { widths: number[] }) => {
  const rail = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const blades = rail.current?.children;
    const paragraphs =
      document.querySelectorAll<HTMLElement>("[data-paragraph]");
    if (!blades) return;
    const seen = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          const index = Number((entry.target as HTMLElement).dataset.paragraph);
          const read = entry.isIntersecting || entry.boundingClientRect.top < 0;
          blades[index]?.toggleAttribute("data-read", read);
        }),
      { rootMargin: "0px 0px -45% 0px" },
    );
    paragraphs.forEach((paragraph) => seen.observe(paragraph));
    return () => seen.disconnect();
  }, []);

  return (
    <div
      ref={rail}
      aria-hidden
      className="sticky top-[18svh] hidden max-h-[64svh] flex-col gap-1.5 lg:flex"
    >
      {widths.map((width, i) => (
        <span
          key={i}
          className="h-3 min-h-1 shrink bg-gradient-to-b from-[#8f8b84] to-[#1a1918] transition-colors duration-300 data-[read]:from-hot data-[read]:to-[#7a1f04]"
          style={{ width: `${width}%` }}
        />
      ))}
    </div>
  );
};

export default ReadingRail;
