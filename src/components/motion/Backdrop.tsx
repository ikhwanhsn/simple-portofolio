"use client";

import { useEffect, useRef } from "react";
import s from "./backdrop.module.css";

const TRIGGERS = ["pointermove", "pointerdown", "wheel", "touchstart", "scroll", "keydown"] as const;
export const MOTION = "(scripting: enabled) and (prefers-reduced-motion: no-preference)";

/**
 * The ring behind the page. A photograph until the first input; after that the
 * film and everything that moves with it are fetched and started.
 */
const Backdrop = ({ alt }: { alt: string }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const backdrop = ref.current;
    if (!backdrop || !window.matchMedia(MOTION).matches) return;
    const waiting = new AbortController();
    let stop: (() => void) | undefined;
    let gone = false;
    const start = async () => {
      waiting.abort();
      try {
        const { startStage } = await import("@/lib/motion/stage");
        if (!gone) stop = startStage(backdrop);
      } catch {
        /* the photographs stay */
      }
    };
    if (scrollY > 0) void start();
    else
      TRIGGERS.forEach((type) =>
        window.addEventListener(type, start, { signal: waiting.signal, passive: true, once: true }),
      );
    return () => {
      gone = true;
      waiting.abort();
      stop?.();
    };
  }, []);

  return (
    <div ref={ref} className={`backdrop ${s.backdrop}`}>
      <div className={s.object}>
      <picture>
        <source media="(max-aspect-ratio: 19/20)" type="image/avif" srcSet="/film/open-t.avif" />
        <source type="image/avif" srcSet="/film/open-w.avif" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/film/open-w.webp" alt={alt} width={1600} height={900} fetchPriority="high" decoding="async" />
      </picture>
      <canvas aria-hidden />
      <video muted loop playsInline preload="none" aria-hidden tabIndex={-1} />
      </div>
    </div>
  );
};

export default Backdrop;
