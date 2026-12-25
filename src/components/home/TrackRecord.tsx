import { profile } from "@/data/profile";

const skillLinks: Record<string, string> = {
  "Next.js": "https://nextjs.org/",
  React: "https://react.dev/",
  TypeScript: "https://www.typescriptlang.org/",
  Tailwind: "https://tailwindcss.com/",
  Solana: "https://solana.com/",
  x402: "https://www.x402.org/",
  MCP: "https://modelcontextprotocol.io/",
  "AI Agents": "https://www.syraa.fun/",
  Wagmi: "https://wagmi.sh/",
  RainbowKit: "https://www.rainbowkit.com/",
  Ethers: "https://docs.ethers.org/",
  "web3.js": "https://solana.com/docs/clients/javascript",
  Redux: "https://redux.js.org/",
  Zustand: "https://zustand-demo.pmnd.rs/",
  "Node.js": "https://nodejs.org/",
  Express: "https://expressjs.com/",
  MongoDB: "https://www.mongodb.com/",
};

const Row = ({
  name,
  year,
  url,
}: {
  name: string;
  year: string;
  url: string | null;
}) => {
  const line = (
    <>
      <span className="w-14 shrink-0 text-greyText">{year}</span>
      <span className={`font-bold ${url ? "slit" : ""}`}>{name}</span>
    </>
  );
  return (
    <li>
      {url ? (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-baseline gap-4 py-2"
        >
          {line}
        </a>
      ) : (
        <span className="flex items-baseline gap-4 py-2">{line}</span>
      )}
    </li>
  );
};

const TrackRecord = () => (
  <section className="shell grid gap-x-16 gap-y-20 pt-24 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:pt-36">
    <div>
      <h2 className="display title-lg">Tech stack</h2>
      <dl className="mt-8 space-y-6">
        {profile.skills.map((group) => (
          <div key={group.category}>
            <dt className="text-greyText">{group.category}</dt>
            <dd className="mt-1 flex flex-wrap gap-x-5 gap-y-1">
              {group.items.map((item) => (
                <a
                  key={item}
                  href={skillLinks[item]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="display title-md py-1"
                >
                  <span className="slit slit-quiet">{item}</span>
                </a>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </div>
    <div className="space-y-16">
      <div>
        <h2 className="display title-md">Milestones</h2>
        <ul className="mt-4">
          {profile.misc.map((item) => (
            <Row
              key={item.title}
              name={item.title}
              year={item.year}
              url={item.url}
            />
          ))}
        </ul>
      </div>
      <div>
        <h2 className="display title-md">Before agents</h2>
        <ul className="mt-4">
          {profile.experience.map((item) => (
            <Row
              key={item.name}
              name={item.name}
              year={item.year}
              url={item.url}
            />
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default TrackRecord;
