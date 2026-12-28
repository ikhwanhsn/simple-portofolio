"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { RingLight } from "@/lib/motion/ring";

/** Loads the light for a photographed ring the first time it is asked for. */
export const useRing = () => {
  const canvas = useRef<HTMLCanvasElement>(null);
  const asked = useRef(false);
  const [ring, setRing] = useState<RingLight | null>(null);

  const arm = useCallback(() => {
    if (asked.current || !canvas.current) return;
    asked.current = true;
    const target = canvas.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    import("@/lib/motion/ring")
      .then(({ lightRing }) => lightRing(target, still))
      .then((light) => {
        if (target.isConnected) setRing(light);
        else light?.stop();
      })
      .catch(() => {
        asked.current = false;
      });
  }, []);

  useEffect(() => () => ring?.stop(), [ring]);

  return { canvas, ring, arm };
};
