"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";
import Still from "@/components/Still";
import { useRing } from "@/components/useRing";
import { RING } from "@/lib/ring";

type Org = {
  id: string;
  name: string;
  product: string;
  count: number;
  href: string;
  /** First and one past the last blade. */
  blades: [number, number];
};
type Agent = { name: string; role: string; org: string };

/** The ring as the staff list: every blade is one named agent. */
const Workforce = ({
  orgs,
  agents,
  children,
}: {
  orgs: Org[];
  agents: Agent[];
  children: ReactNode;
}) => {
  const { canvas, ring, arm } = useRing();
  const last = useRef<{ x: number; y: number } | null>(null);
  const greeted = useRef(false);
  const [org, setOrg] = useState<string | null>(null);
  const [blade, setBlade] = useState<number | null>(null);

  const pick = ({ x, y }: { x: number; y: number }) => {
    last.current = { x, y };
    if (ring) setBlade(ring.at(x, y));
  };

  useEffect(() => {
    if (!ring) return;
    if (!greeted.current) {
      /* Roll call: the light goes once round the whole workforce. */
      greeted.current = true;
      ring.set(() => 1, 0, 0.006);
      const rest = window.setTimeout(() => ring.set(() => 0, 0, 0.006), 380);
      if (last.current) setBlade(ring.at(last.current.x, last.current.y));
      return () => window.clearTimeout(rest);
    }
    const group = orgs.find((item) => item.id === org);
    if (blade != null) {
      ring.set((i) => {
        const away = Math.min(Math.abs(i - blade), RING.blades - Math.abs(i - blade));
        return away === 0 ? 1 : Math.exp(-away / 2.2) * 0.5;
      });
    } else if (group) {
      const [from, to] = group.blades;
      ring.set((i) => (i >= from && i < to ? 1 : 0), from, 0.004);
    } else ring.set(() => 0);
  }, [ring, blade, org, orgs]);

  const find = (event: PointerEvent<HTMLElement>) => {
    arm();
    const box = event.currentTarget.getBoundingClientRect();
    pick({
      x: Math.min(0.999, Math.max(0, (event.clientX - box.left) / box.width)),
      y: Math.min(0.999, Math.max(0, (event.clientY - box.top) / box.height)),
    });
  };

  const agent = blade == null ? null : agents[blade];
  const group = orgs.find((item) => item.id === org);

  return (
    <div className="relative grid gap-x-10 gap-y-8 md:min-h-[max(46rem,100svh)] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="relative z-[1] pt-32 md:pt-44">{children}</div>
      <div className="relative z-[1] order-3 md:order-none md:col-start-1 md:row-start-2 md:self-end md:pb-10">
        <h2 className="font-medium text-soft">Orgs</h2>
        <ul className="rows mt-4" onPointerEnter={arm} onFocus={arm}>
          {orgs.map((item) => (
            <li
              key={item.id}
              onPointerEnter={() => setOrg(item.id)}
              onPointerLeave={() => setOrg(null)}
              onFocus={() => setOrg(item.id)}
              onBlur={() => setOrg(null)}
            >
              <a
                href={item.href}
                className="flex items-baseline justify-between gap-4 py-4"
              >
                <span>
                  <span className="display title-md hover-hot">
                    {item.name}
                  </span>
                  <span className="ml-3 text-soft">{item.product}</span>
                </span>
                <span className="display title-md tabular-nums" data-m="roll">
                  {item.count}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="md:col-start-2 md:row-span-2 md:row-start-1 md:self-center md:pt-10">
        <div
          className="relative aspect-[1100/957] w-full cursor-crosshair touch-pan-y md:-ml-[10%] md:w-[114%]"
          onPointerEnter={arm}
          onPointerDown={find}
          onPointerMove={find}
          onPointerLeave={(event) => {
            if (event.pointerType !== "touch") setBlade(null);
          }}
        >
          <Still
            name="steel"
            alt={`A ring of ${agents.length} metal blades, one for each agent`}
            width={RING.width}
            height={RING.height}
            priority
            className="absolute inset-0"
          />
          <canvas
            ref={canvas}
            aria-hidden
            className="absolute inset-0 size-full"
          />
        </div>
        <p
          className="relative min-h-[4rem] text-soft md:-mt-6 md:text-right"
          aria-hidden
        >
          {agent ? (
            <>
              <span className="title-md font-medium text-text">
                {agent.name}
              </span>
              <br />
              {agent.role}, {agent.org}
            </>
          ) : group ? (
            `${group.count} of ${agents.length} agents work on ${group.product}`
          ) : (
            "Point at or tap a blade to see which agent it is."
          )}
        </p>
      </div>
    </div>
  );
};

export default Workforce;
