"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";
import Still from "@/components/Still";

type Org = {
  id: string;
  name: string;
  product: string;
  count: number;
  href: string;
};
type Agent = { name: string; role: string; org: string };

const WIDTH = 1100;
const HEIGHT = 957;
const PICTURES = {
  helix: "syra",
  coo: "s3labs",
  uof: "uof",
  "other-group": "other",
} as const;

type Blades = {
  ids: Uint8ClampedArray;
  light: Uint8ClampedArray;
  pixels: number[][];
};

const readPixels = async (src: string) => {
  const image = new Image();
  image.src = src;
  await image.decode();
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) throw new Error("no 2d context");
  context.drawImage(image, 0, 0, WIDTH, HEIGHT);
  return context.getImageData(0, 0, WIDTH, HEIGHT).data;
};

/** blades.webp holds the blade number in red, and 255 in green where one is. */
const loadBlades = async (): Promise<Blades> => {
  const [ids, light] = await Promise.all([
    readPixels("/ring/blades.webp"),
    readPixels("/ring/steel.webp"),
  ]);
  const pixels: number[][] = Array.from({ length: 256 }, () => []);
  for (let i = 0; i < ids.length; i += 4) {
    if (ids[i + 1] > 128) pixels[ids[i]].push(i);
  }
  return { ids, light, pixels };
};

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
  const canvas = useRef<HTMLCanvasElement>(null);
  const blades = useRef<Blades | null>(null);
  const loading = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  const [armed, setArmed] = useState(false);
  const [org, setOrg] = useState<string | null>(null);
  const [blade, setBlade] = useState<number | null>(null);

  const pick = ({ x, y }: { x: number; y: number }) => {
    last.current = { x, y };
    const ids = blades.current?.ids;
    if (!ids) return;
    const i = (Math.floor(y * HEIGHT) * WIDTH + Math.floor(x * WIDTH)) * 4;
    setBlade(ids[i + 1] > 128 ? ids[i] : null);
  };

  const arm = () => {
    setArmed(true);
    if (loading.current) return;
    loading.current = true;
    loadBlades()
      .then((loaded) => {
        blades.current = loaded;
        if (last.current) pick(last.current);
      })
      .catch(() => {
        loading.current = false;
      });
  };

  useEffect(() => {
    const context = canvas.current?.getContext("2d");
    if (!context) return;
    context.clearRect(0, 0, WIDTH, HEIGHT);
    if (blade == null || !blades.current) return;
    const { light, pixels } = blades.current;
    const frame = context.createImageData(WIDTH, HEIGHT);
    for (const i of pixels[blade]) {
      const level = 0.55 + (light[i] / 255) * 0.9;
      frame.data[i] = 255 * Math.min(1, level);
      frame.data[i + 1] = 74 * level;
      frame.data[i + 2] = 18 * level;
      frame.data[i + 3] = 255;
    }
    context.putImageData(frame, 0, 0);
  }, [blade]);

  const find = (event: PointerEvent<HTMLElement>) => {
    arm();
    const box = event.currentTarget.getBoundingClientRect();
    pick({
      x: (event.clientX - box.left) / box.width,
      y: (event.clientY - box.top) / box.height,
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
                <span className="display title-md tabular-nums">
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
            width={WIDTH}
            height={HEIGHT}
            priority
            className="absolute inset-0"
          />
          {armed
            ? orgs.map((item) => (
                <div
                  key={item.id}
                  className="absolute inset-0 transition-opacity duration-500"
                  style={{ opacity: org === item.id ? 1 : 0 }}
                >
                  <Still
                    name={PICTURES[item.id as keyof typeof PICTURES]}
                    alt=""
                    width={WIDTH}
                    height={HEIGHT}
                    priority
                  />
                </div>
              ))
            : null}
          <canvas
            ref={canvas}
            width={WIDTH}
            height={HEIGHT}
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
