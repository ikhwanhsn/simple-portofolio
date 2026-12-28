import Row from "@/components/Row";
import { influencePeriod, type InfluenceEntry } from "@/data/influence";

const Feature = ({ entry }: { entry: InfluenceEntry }) => {
  const name = `${entry.org} ${entry.title}`;
  return (
    <div>
      <h3 className="display title-lg" data-m="guillotine" data-span="0.42">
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
      </h3>
      <p className="mt-4 text-soft" data-m="roll">{influencePeriod(entry)}</p>
      <p className="lede mt-5 max-w-[46ch]" data-m="light" data-span="0.45">{entry.description}</p>
      {entry.more ? (
        <a
          href={entry.more.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block py-1.5 font-medium"
        >
          <span className="link" data-t={entry.more.label}>{entry.more.label}</span>
        </a>
      ) : null}
    </div>
  );
};

const InfluenceEntries = ({ entries }: { entries: InfluenceEntry[] }) => {
  const features = entries.filter((entry) => entry.featured);
  const rows = entries.filter((entry) => !entry.featured);
  return (
    <div className="space-y-14">
      {features.map((entry) => (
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
              motion="hinge"
            >
              {entry.description}
            </Row>
          ))}
        </ul>
      ) : null}
    </div>
  );
};

export default InfluenceEntries;
