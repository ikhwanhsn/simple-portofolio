"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Still from "@/components/Still";
import { useRing } from "@/components/useRing";
import { RING } from "@/lib/ring";

const range = (node: HTMLElement) =>
  (node.dataset.blades ?? "0,0").split(",").map(Number) as [number, number];

/** Keeps the ring beside the staff list and lights the team being read about. */
const Roster = ({ children }: { children: ReactNode }) => {
  const list = useRef<HTMLDivElement>(null);
  const { canvas, ring, arm } = useRing();

  useEffect(() => {
    const node = list.current;
    if (!node) return;
    const near = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && arm(),
      { rootMargin: "60% 0px" },
    );
    near.observe(node);
    return () => near.disconnect();
  }, [arm]);

  useEffect(() => {
    const node = list.current;
    if (!node || !ring) return;
    const life = new AbortController();
    const teams = Array.from(
      node.querySelectorAll<HTMLElement>("[data-blades]"),
    );
    let shown: HTMLElement | null = null;
    let held: HTMLElement | null = null;
    let handle = 0;
    const show = (team: HTMLElement | null) => {
      if (team === shown) return;
      shown?.removeAttribute("data-lit");
      shown = team;
      team?.setAttribute("data-lit", "");
      if (!team) return ring.set(() => 0);
      const [from, to] = range(team);
      const org = team.closest<HTMLElement>("[data-org]");
      const [first, end] = org
        ? (org.dataset.org ?? "0,0").split(",").map(Number)
        : [from, to];
      ring.set(
        (i) => (i >= from && i < to ? 1 : i >= first && i < end ? 0.42 : 0),
        from,
        0.012,
      );
    };
    /* Measured once per size, so scrolling never asks for layout. */
    let boxes: { team: HTMLElement; top: number; bottom: number }[] = [];
    const measure = () => {
      boxes = teams.map((team) => {
        const { top, bottom } = team.getBoundingClientRect();
        return { team, top: top + scrollY, bottom: bottom + scrollY };
      });
      later();
    };
    const look = () => {
      handle = 0;
      if (held) return show(held);
      const line = scrollY + innerHeight * (innerWidth < 768 ? 0.6 : 0.5);
      let best: HTMLElement | null = null;
      let gap = innerHeight * 0.45;
      for (const { team, top, bottom } of boxes) {
        const away = Math.max(0, top - line, line - bottom);
        if (away < gap) {
          gap = away;
          best = team;
        }
      }
      show(best);
    };
    const later = () => {
      if (!handle) handle = requestAnimationFrame(look);
    };
    const hold = (event: Event) => {
      held = (event.target as Element).closest<HTMLElement>("[data-blades]");
      later();
    };
    const release = () => {
      held = null;
      later();
    };
    const { signal } = life;
    addEventListener(
      "scroll",
      () => {
        held = null;
        later();
      },
      { signal, passive: true },
    );
    const resized = new ResizeObserver(measure);
    resized.observe(document.body);
    node.addEventListener("pointerover", hold, { signal, passive: true });
    node.addEventListener("pointerleave", release, { signal, passive: true });
    measure();
    return () => {
      life.abort();
      resized.disconnect();
      cancelAnimationFrame(handle);
      shown?.removeAttribute("data-lit");
    };
  }, [ring]);

  return (
    <div ref={list} className="roster">
      <div className="roster-ring" aria-hidden>
        <div className="roster-disc">
          <Still name="steel" alt="" width={RING.width} height={RING.height} />
          <canvas ref={canvas} />
        </div>
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
};

export default Roster;
