"use client";

import { usePathname, useRouter } from "next/navigation";
import { aperture } from "@/lib/motion/aperture";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

const TRIGGERS = ["pointermove", "pointerdown", "wheel", "touchstart", "scroll", "keydown"] as const;
const MOTION = "(scripting: enabled) and (prefers-reduced-motion: no-preference)";

type Transition = { ready: Promise<void>; skipTransition: () => void };
type Openable = { startViewTransition?: (change: () => Promise<unknown>) => Transition };

/** Once the visitor has touched the site, later pages move from the start. */
let awake = false;

/**
 * Starts the motion of each page on the first input, and opens the next page
 * through an aperture of blades. Without it every page is a finished still.
 */
const Motion = () => {
  const pathname = usePathname();
  const router = useRouter();
  const arrived = useRef<(() => void) | null>(null);
  const [round, setRound] = useState(0);

  useLayoutEffect(() => {
    arrived.current?.();
    arrived.current = null;
  }, [pathname]);

  useEffect(() => {
    if (!window.matchMedia(MOTION).matches) return;
    const waiting = new AbortController();
    let stop: (() => void) | undefined;
    let gone = false;
    const start = async () => {
      waiting.abort();
      awake = true;
      try {
        const { startStage } = await import("@/lib/motion/stage");
        if (!gone) stop = startStage();
      } catch {
        /* the photographs stay */
      }
    };
    if (awake || scrollY > 0) void start();
    else
      TRIGGERS.forEach((type) =>
        window.addEventListener(type, start, { signal: waiting.signal, passive: true, once: true }),
      );
    return () => {
      gone = true;
      waiting.abort();
      stop?.();
    };
  }, [pathname, round]);

  useEffect(() => {
    const life = new AbortController();
    const { signal } = life;
    /* The error page replaces a page without a change of address. */
    window.addEventListener("restage", () => setRound((n) => n + 1), { signal });

    if (!(document as Openable).startViewTransition || !window.matchMedia(MOTION).matches)
      return () => life.abort();
    window.addEventListener(
      "click",
      (event) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const link = (event.target as Element).closest?.("a");
        if (!link || link.target || link.hasAttribute("download") || link.origin !== location.origin) return;
        if (link.pathname === location.pathname || link.hash) return;
        event.preventDefault();
        const box = link.getBoundingClientRect();
        const x = event.clientX || box.left + box.width / 2;
        const y = event.clientY || box.top + box.height / 2;
        void open(x, y, () => {
          const there = new Promise<void>((done) => {
            arrived.current = done;
          });
          router.push(link.pathname + link.search);
          return there;
        });
      },
      { signal, capture: true },
    );
    return () => life.abort();
  }, [router]);

  return null;
};

/** Longest wait for a page that was not loaded ahead; after that it just opens. */
const PATIENCE = 350;

const open = async (x: number, y: number, go: () => Promise<void>) => {
  let late = false;
  const transition = (document as Openable).startViewTransition?.(() => {
    return Promise.race([
      go(),
      new Promise<void>((done) =>
        setTimeout(() => {
          late = true;
          done();
        }, PATIENCE),
      ),
    ]);
  });
  if (!transition) return;
  try {
    await transition.ready;
    if (late) return transition.skipTransition();
    aperture(x, y);
  } catch {
    /* skipped: the page is already there */
  }
};

export default Motion;
