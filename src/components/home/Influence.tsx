import Link from "next/link";
import InfluenceEntries from "@/components/InfluenceEntries";
import s from "@/components/home/home.module.css";
import { influence, influenceGroups } from "@/data/influence";
import { figureSource, figures } from "@/data/proof";

const { impressions } = figures;
const [whole, rest] = impressions.value.split(".");

const Influence = () => (
  <section aria-labelledby="influence-title" className={s.after}>
    <div id="influence" className={s.number}>
      <div className={s.numberPin}>
        <p className={`display tabular-nums ${s.value}`} aria-hidden>
          {whole}
          <i>.</i>
          {rest}
        </p>
        <div className={`shell ${s.caption}`}>
          <div>
            <h2
              id="influence-title"
              className="display title-xl"
              data-m="shuttle"
              data-span="0.4"
            >
              Influence
            </h2>
            <p
              className="lede mt-5 max-w-[40ch]"
              data-m="light"
              data-span="0.6"
            >
              The other half of my work is public: speaking for tools I use, and
              mentoring people who build.
            </p>
          </div>
          <p>
            <span className="sr-only">{impressions.value} </span>
            <span className="lede block">{impressions.label}</span>
            <span className="block text-soft">{figureSource(impressions)}</span>
          </p>
        </div>
      </div>
    </div>

    <div className="shell">
      {influenceGroups.map((group, i) => (
        <section
          key={group.id}
          className="split"
          data-m="tick"
          data-span="0.9"
          data-thread={i === 0 ? "after" : undefined}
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
          <span className="link" data-t="All influence work">All influence work</span>
        </Link>
      </div>
    </div>
  </section>
);

export default Influence;
