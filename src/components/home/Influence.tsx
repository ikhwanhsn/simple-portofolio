import Link from "next/link";
import InfluenceEntries from "@/components/InfluenceEntries";
import Still from "@/components/Still";
import { influence, influenceGroups } from "@/data/influence";
import { figureSource, figures } from "@/data/proof";

const { impressions } = figures;

const Influence = () => (
  <section id="influence" aria-labelledby="influence-title">
    <div className="band">
      <Still name="now" alt="" width={1800} height={800} />
      <div className="shell absolute inset-x-0 bottom-[8%] z-[1]">
        <h2 id="influence-title" className="display title-xl">
          Influence
        </h2>
        <p className="lede mt-6 max-w-[40ch]">
          The other half of my work is public: speaking for tools I use, and
          mentoring people who build.
        </p>
        <p className="mt-8">
          <span className="display title-lg block tabular-nums">
            {impressions.value}
          </span>
          <span className="mt-2 block">{impressions.label}</span>
          <span className="block text-soft">{figureSource(impressions)}</span>
        </p>
      </div>
    </div>

    <div className="shell">
      {influenceGroups.map((group, i) => (
        <section
          key={group.id}
          className={`split ${i === 0 ? "!mt-[clamp(2.5rem,5vw,5rem)]" : ""}`}
        >
          <h2>{group.label}</h2>
          <InfluenceEntries
            entries={influence.filter(
              (entry) => entry.home && entry.group === group.id,
            )}
          />
        </section>
      ))}
      <div className="split !mt-6">
        <Link
          href="/influence"
          className="inline-block justify-self-start py-1.5 font-medium md:col-start-2"
        >
          <span className="link">All influence work</span>
        </Link>
      </div>
    </div>
  </section>
);

export default Influence;
