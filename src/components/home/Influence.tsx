import Row from "@/components/Row";
import Still from "@/components/Still";
import {
  influence,
  influencePeriod,
  type InfluenceEntry,
} from "@/data/influence";

const current = influence.filter((entry) => entry.current);
const helped = influence.filter((entry) => !entry.current);

const Feature = ({ entry }: { entry: InfluenceEntry }) => {
  const name = `${entry.org} ${entry.title}`;
  return (
    <div>
      <h4 className="display title-lg">
        {entry.url ? (
          <a
            href={entry.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover-hot"
          >
            {name}
          </a>
        ) : (
          name
        )}
      </h4>
      <p className="mt-4 text-soft">{influencePeriod(entry)}</p>
      <p className="lede mt-5 max-w-[46ch]">{entry.description}</p>
    </div>
  );
};

const Entries = ({ entries }: { entries: InfluenceEntry[] }) => {
  const rows = entries.filter((entry) => !entry.featured);
  return (
    <div className="space-y-14">
      {entries
        .filter((entry) => entry.featured)
        .map((entry) => (
          <Feature key={entry.org} entry={entry} />
        ))}
      {rows.length > 0 ? (
        <ul className="rows">
          {rows.map((entry) => (
            <Row
              key={entry.org}
              name={`${entry.org} ${entry.title}`}
              note={influencePeriod(entry)}
              href={entry.url}
              image={entry.image}
            >
              {entry.description}
            </Row>
          ))}
        </ul>
      ) : null}
    </div>
  );
};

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
      </div>
    </div>

    <div className="shell">
      <div className="split !mt-[clamp(2.5rem,5vw,5rem)]">
        <h3>Now</h3>
        <Entries entries={current} />
      </div>
      <div className="split">
        <h3>Projects I&rsquo;ve helped</h3>
        <Entries entries={helped} />
      </div>
    </div>
  </section>
);

export default Influence;
