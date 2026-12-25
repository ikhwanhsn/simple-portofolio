"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Marks which project is on the screen. Markup and art stay server-rendered;
 * this only writes data-active, and CSS moves the puppets.
 */
const WorkStage = ({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) => {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = stage.current;
    if (!root) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>(".work-item"));
    const show = (item: Element) => {
      root.dataset.active = String(items.indexOf(item as HTMLElement));
    };

    const narrow = window.matchMedia("(max-width: 767px)").matches;
    const seen = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => entry.isIntersecting && show(entry.target)),
      { rootMargin: narrow ? "-62% 0px -37% 0px" : "-50% 0px -49% 0px" },
    );
    items.forEach((item) => seen.observe(item));

    const pick = (event: Event) => {
      const item = (event.target as Element).closest(".work-item");
      if (item) show(item);
    };
    root.addEventListener("pointerover", pick);
    root.addEventListener("focusin", pick);
    return () => {
      seen.disconnect();
      root.removeEventListener("pointerover", pick);
      root.removeEventListener("focusin", pick);
    };
  }, []);

  return (
    <div ref={stage} data-active="0" className={className}>
      {children}
    </div>
  );
};

export default WorkStage;
