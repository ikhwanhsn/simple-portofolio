"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * One listener for every hand-held thing on the page. Puppets lean toward the
 * pointer and get dragged by scrolling, then CSS springs settle them.
 * Only stages on screen are touched.
 */
const Sway = () => {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const visible = new Set<HTMLElement>();
    const seen = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const stage = entry.target as HTMLElement;
        if (entry.isIntersecting) visible.add(stage);
        else visible.delete(stage);
      });
    });
    document
      .querySelectorAll<HTMLElement>("[data-sway]")
      .forEach((stage) => seen.observe(stage));

    let lean = 0;
    let drag = 0;
    let lastY = window.scrollY;
    let frame = 0;
    let settle = 0;

    const apply = () => {
      frame = 0;
      const value = Math.max(-1, Math.min(1, lean + drag)).toFixed(3);
      visible.forEach((stage) => stage.style.setProperty("--sway", value));
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      lean = (event.clientX / window.innerWidth) * 2 - 1;
      queue();
    };
    const onScroll = () => {
      const y = window.scrollY;
      const next = Math.max(-1, Math.min(1, (y - lastY) / 60));
      lastY = y;
      if (Math.abs(next - drag) > 0.15) {
        drag = next;
        queue();
      }
      window.clearTimeout(settle);
      settle = window.setTimeout(() => {
        drag = 0;
        queue();
      }, 120);
    };

    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      window.clearTimeout(settle);
      seen.disconnect();
    };
  }, [pathname]);

  return null;
};

export default Sway;
