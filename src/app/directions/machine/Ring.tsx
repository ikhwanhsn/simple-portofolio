"use client";

import { useEffect, useRef } from "react";

const TRIGGERS = ["pointermove", "pointerdown", "scroll", "keydown"] as const;

/** A still photograph until the first input, then the same object turning. */
const Ring = ({ alt, className }: { alt: string; className?: string }) => {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const life = new AbortController();
    const waiting = new AbortController();
    const { signal } = life;
    let push = 0;
    let handle = 0;
    let visible = true;
    let lastY = scrollY;

    const settle = () => {
      push *= 0.94;
      video.playbackRate = Math.min(2.6, 0.7 + push);
      handle = push > 0.02 ? requestAnimationFrame(settle) : 0;
    };
    const nudge = (amount: number) => {
      push = Math.min(1.9, push + amount);
      if (!handle) handle = requestAnimationFrame(settle);
    };
    const start = () => {
      waiting.abort();
      video.src = video.canPlayType('video/webm; codecs="av01.0.05M.08"')
        ? "/directions/ring.webm"
        : "/directions/ring.mp4";
      video.playbackRate = 0.7;
      video.addEventListener("playing", () => (video.dataset.live = "true"), { once: true, signal });
      void video.play().catch(() => undefined);
      window.addEventListener(
        "pointermove",
        (event) => {
          if (event.pointerType !== "touch") nudge(Math.min(0.06, Math.abs(event.movementX) / 500));
        },
        { signal, passive: true },
      );
      window.addEventListener(
        "scroll",
        () => {
          nudge(Math.min(0.12, Math.abs(scrollY - lastY) / 500));
          lastY = scrollY;
        },
        { signal, passive: true },
      );
    };
    TRIGGERS.forEach((type) =>
      window.addEventListener(type, start, { signal: waiting.signal, passive: true, once: true }),
    );
    const seen = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting === visible) return;
      visible = entry.isIntersecting;
      if (!video.src) return;
      if (visible) void video.play().catch(() => undefined);
      else video.pause();
    });
    seen.observe(video);

    return () => {
      life.abort();
      waiting.abort();
      seen.disconnect();
      cancelAnimationFrame(handle);
    };
  }, []);

  return (
    <div className={className}>
      <picture>
        <source media="(max-width: 760px)" srcSet="/directions/ring-tall.webp" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/directions/ring-wide.webp" alt={alt} width={1440} height={1254} fetchPriority="high" />
      </picture>
      <video ref={ref} muted loop playsInline preload="none" aria-hidden />
    </div>
  );
};

export default Ring;
