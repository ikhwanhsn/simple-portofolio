import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import Link from "next/link";
import LiveCanvas from "@/components/LiveCanvas";
import { agentOrgs } from "@/data/agents";
import { profile } from "@/data/profile";
import { companies, earlier, letters, links, nav } from "@/lib/directions";
import { layout } from "@/lib/gl/strand";
import MarketDesk from "./MarketDesk";
import { getMarkets } from "./market";
import s from "./operator.module.css";

const sans = Instrument_Sans({ subsets: ["latin"], weight: "variable", variable: "--instrument" });

export const metadata: Metadata = { title: "Direction C" };
export const revalidate = 60;

const LABELS: Record<string, string> = {
  helix: "Syra AI",
  coo: "S3Labs",
  uof: "Up Only Fund",
  apex: "Founder office",
  other: "Stealth",
  desk: "Research desk",
};

export default async function Operator() {
  const markets = await getMarkets();
  const slots = layout();
  const { agents } = profile.workforce;

  return (
    <main className={`${s.page} ${sans.variable}`}>
      <header className={s.head}>
        <p className={s.name}>{profile.name}</p>
        <nav aria-label="Main">
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      <section className={s.hero}>
        <LiveCanvas
          scene="strand"
          wide="/directions/strand-wide.webp"
          tall="/directions/strand-tall.webp"
          alt={`${agents} strands leave a single cord, one for each agent, grouped by organisation`}
          className={s.cord}
        />
        <div className={s.lead}>
          <h1>
            One founder.
            <br />
            {agents} agents.
          </h1>
          <p>
            {profile.name} is the founder of Syra AI and Agentrail and the CTO of S3Labs, building AI
            products end to end.
          </p>
        </div>
        <ol className={s.ends}>
          {slots.map((slot) => (
            <li
              key={slot.id}
              style={{ "--at": (slot.top + slot.size / 2 + 1) / 2 } as React.CSSProperties}
            >
              <span>{LABELS[slot.id]}</span>
              <strong>{slot.count}</strong>
            </li>
          ))}
        </ol>
      </section>

      <section className={s.ledger} aria-labelledby="ventures">
        <h2 id="ventures">Companies</h2>
        <div className={s.rows}>
          {companies.map((company) => {
            const org = agentOrgs.find((o) => o.product === company.org);
            return (
              <a key={company.org} href={company.url} target="_blank" rel="noopener noreferrer" className={s.row}>
                <h3>{company.org}</h3>
                <p className={s.meta}>
                  {company.title}
                  <br />
                  Since {company.since}
                </p>
                <p className={s.what}>{company.description}</p>
                <p className={s.meta}>
                  {org ? (
                    <>
                      <b>{company.agents}</b> agents
                      <br />
                      {org.leads.length} teams
                    </>
                  ) : (
                    "Studio"
                  )}
                </p>
              </a>
            );
          })}
        </div>
      </section>

      <section className={s.live} aria-labelledby="live">
        <div className={s.intro}>
          <h2 id="live">Live through Syra</h2>
          <p>
            Every price here is served by the Syra API. Move across the chart to read any candle.
          </p>
        </div>
        <MarketDesk markets={markets} />
      </section>

      <section className={s.record}>
        <div>
          <h2>Shipping log</h2>
          <ul>
            {letters.slice(0, 6).map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`}>
                  <time dateTime={post.date}>{post.displayDate}</time>
                  <span>{post.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Record</h2>
          <ul>
            {[...profile.misc.map((m) => ({ ...m, name: m.title })), ...earlier].map((item) => (
              <li key={item.name}>
                <a href={item.url} target="_blank" rel="noopener noreferrer">
                  <time>{item.year}</time>
                  <span>{item.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className={s.foot}>
        <p>{profile.thesis}.</p>
        <ul>
          {links.map((link) => (
            <li key={link.label}>
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </main>
  );
}
