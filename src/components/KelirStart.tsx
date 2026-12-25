"use client";

import { useEffect, useRef } from "react";

/** Lights the lamp once the page has loaded and the main thread is idle. */
const KelirStart = () => {
  const label = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const root =
      label.current?.parentElement?.querySelector<HTMLElement>("[data-kelir]");
    if (
      !root ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let stop: (() => void) | undefined;
    let cancelled = false;
    const light = async () => {
      const { startKelir } = await import("@/lib/kelir-scene");
      if (!cancelled) stop = startKelir(root, label.current);
    };
    const whenIdle = () => {
      if (cancelled) return;
      if ("requestIdleCallback" in window) {
        window.requestIdleCallback(() => void light(), { timeout: 2500 });
      } else {
        setTimeout(() => void light(), 300);
      }
    };

    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", whenIdle);
      stop?.();
    };
  }, []);

  return (
    <p
      ref={label}
      aria-hidden
      className="pointer-events-none absolute left-0 top-0 z-10 whitespace-nowrap bg-ember px-3 py-1.5 text-base font-bold leading-tight text-ink opacity-0 transition-opacity duration-150"
    >
      <span className="block font-display text-2xl leading-none" />
      <span className="block" />
    </p>
  );
};

export default KelirStart;
