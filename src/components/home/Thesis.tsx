import Link from "next/link";
import { Shape, type ShapeName } from "@/components/art/Puppet";
import { profile } from "@/data/profile";

/** The brand mark at full size: one human, six agents on rods. */
const agents: { name: ShapeName; at: string; reach: string }[] = [
  { name: "hexagon", at: "left-[12%] top-[8%] w-[17%]", reach: "9deg" },
  { name: "square", at: "right-[12%] top-[8%] w-[17%]", reach: "-8deg" },
  { name: "circle", at: "left-0 top-[37%] w-[19%]", reach: "12deg" },
  { name: "diamond", at: "right-0 top-[37%] w-[19%]", reach: "-12deg" },
  { name: "triangle", at: "left-[14%] top-[66%] w-[16%]", reach: "15deg" },
  { name: "pentagon", at: "right-[14%] top-[66%] w-[16%]", reach: "-15deg" },
];

const Thesis = () => (
  <section
    data-sway
    className="mt-28 overflow-clip bg-ember text-ink [--cut:rgb(228_73_43)] [--leather:rgb(23_17_15)] -mb-28 md:mt-40"
  >
    <div className="shell grid items-center gap-x-10 gap-y-6 py-20 md:grid-cols-2 md:py-28">
      <Link href="/blog/scale-with-agents-not-headcount" className="block">
        <h2 className="display title-xl">{profile.thesis}</h2>
        <p className="mt-8 font-bold">
          <span className="slit">Read the thesis</span>
        </p>
      </Link>
      <div
        className="relative mx-auto aspect-square w-full max-w-[34rem]"
        aria-hidden
      >
        <svg
          viewBox="0 0 200 400"
          className="puppet absolute left-[36%] top-[14%] h-[86%] w-[28%]"
        >
          <path
            className="leather"
            d="M100 22a42 42 0 1 1 0 84a42 42 0 1 1 0-84ZM44 172a56 56 0 0 1 112 0L142 356q-3 32-32 32H90q-29 0-32-32Z"
          />
          <path className="knife" d="M66 184q34 22 68 0M72 236h56M76 300h48" />
          <path
            className="cut"
            d="M100 150l8 14-8 14-8-14ZM100 246c10 14 10 30 0 44-10-14-10-30 0-44Z"
          />
        </svg>
        {agents.map(({ name, at, reach }) => (
          <div
            key={name}
            className={`swing absolute ${at} origin-[50%_260%]`}
            style={{ "--reach": reach } as React.CSSProperties}
          >
            <Shape name={name} rod={0} />
          </div>
        ))}
        <svg viewBox="0 0 100 100" className="absolute inset-0 -z-0">
          <path
            d="M29 27l10 11M71 27l-10 11M20 47h17M80 47h-17M29 68l9-10M71 68l-9-10"
            stroke="rgb(23 17 15)"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  </section>
);

export default Thesis;
