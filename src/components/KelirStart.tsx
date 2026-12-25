"use client";

import { useEffect, useRef } from "react";

const TRIGGERS = ["pointermove", "pointerdown", "scroll"] as const;

/**
 * Lights the lamp the first time the visitor moves, touches or scrolls while
 * the hero is on screen. Until then the server-rendered SVG is the hero, so
 * loading the page costs no rendering work.
 */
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

    const life = new AbortController();
    const waiting = new AbortController();
    const quiet = { signal: life.signal, passive: true } as const;
    let down = false;
    let stop: (() => void) | undefined;

    const load = () => import("@/lib/kelir-scene");
    const warm = () => {
      if ("requestIdleCallback" in window) {
        window.requestIdleCallback(() => void load());
      } else {
        setTimeout(() => void load(), 300);
      }
    };
    if (document.readyState === "complete") warm();
    else window.addEventListener("load", warm, { ...quiet, once: true });

    const light = async (event: Event) => {
      if (event.type === "pointerdown") down = true;
      if (root.getBoundingClientRect().bottom <= 0) return;
      waiting.abort();
      const { startKelir } = await load();
      if (life.signal.aborted) return;
      stop = startKelir(root, label.current, {
        event: event instanceof PointerEvent ? event : null,
        pressed: () => down,
      });
    };
    TRIGGERS.forEach((type) =>
      window.addEventListener(type, light, {
        signal: waiting.signal,
        passive: true,
      }),
    );
    const release = () => {
      down = false;
    };
    window.addEventListener("pointerup", release, quiet);
    window.addEventListener("pointercancel", release, quiet);

    return () => {
      life.abort();
      waiting.abort();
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
