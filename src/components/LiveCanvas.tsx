"use client";

import { useEffect, useRef } from "react";

const SCENES = {
  semeru: () => import("@/lib/gl/semeru").then((m) => m.semeru),
  strand: () => import("@/lib/gl/strand").then((m) => m.strand),
};

const TRIGGERS = ["pointermove", "pointerdown", "scroll", "keydown"] as const;

/**
 * The picture is the hero until the visitor first moves, touches or scrolls.
 * Only then is any WebGL downloaded or drawn, so loading the page stays idle.
 */
const LiveCanvas = ({
  scene,
  wide,
  tall,
  alt,
  className,
}: {
  scene: keyof typeof SCENES;
  wide: string;
  tall: string;
  alt: string;
  className?: string;
}) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const waiting = new AbortController();
    let gone = false;
    let stop: (() => void) | undefined;
    const start = async () => {
      waiting.abort();
      try {
        const [{ runStage }, draw] = await Promise.all([import("@/lib/gl/stage"), SCENES[scene]()]);
        if (gone) return;
        stop = await runStage(canvas, draw);
        if (gone) stop();
      } catch {
        /* the still picture remains */
      }
    };
    TRIGGERS.forEach((type) =>
      window.addEventListener(type, start, { signal: waiting.signal, passive: true, once: true }),
    );
    return () => {
      gone = true;
      waiting.abort();
      stop?.();
    };
  }, [scene]);

  return (
    <div className={className}>
      <picture>
        <source media="(max-aspect-ratio: 9/10)" srcSet={tall} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={wide} alt={alt} fetchPriority="high" decoding="async" />
      </picture>
      <canvas ref={ref} aria-hidden />
    </div>
  );
};

export default LiveCanvas;
