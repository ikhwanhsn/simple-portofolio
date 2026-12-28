import type { Metadata } from "next";
import Link from "next/link";
import Row from "@/components/Row";
import Chapters from "@/components/home/Chapters";
import Influence from "@/components/home/Influence";
import Backdrop from "@/components/motion/Backdrop";
import s from "@/components/home/home.module.css";
import { getWorkforceTotals } from "@/data/agents";
import { getAllPosts } from "@/data/blog";
import { collaboration, telegram } from "@/data/contact";
import { SITE_URL, profile } from "@/data/profile";
import { recognition } from "@/data/proof";

export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
  openGraph: {
    url: SITE_URL,
    title: `${profile.name} | ${profile.tagline}`,
    description: `${profile.positions} ${profile.thesis}.`,
  },
};

const looks: Record<string, { id: "syra" | "s3labs"; shot: string }> = {
  "Syra AI": { id: "syra", shot: "/work/syra.webp" },
  S3Labs: { id: "s3labs", shot: "/work/s3labs.webp" },
};

const headcount = getWorkforceTotals().orgs;

const companies = profile.roles.map((role) => ({
  ...role,
  since:
    profile.projects.find((project) => project.name === role.org)?.year ?? "",
}));

const featured = companies
  .filter((company) => company.featured)
  .map((company) => ({
    ...company,
    ...looks[company.org],
    agents: headcount.find((org) => org.product === company.org)?.count ?? 0,
  }));

const others = companies.filter((company) => !company.featured);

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

export default function Home() {
  const { agents } = profile.workforce;
  return (
    <main className={s.main}>
      <Backdrop
        page="home"
        still="open"
        loop="loop"
        alt={`A machined metal ring of ${agents} blades with a single light travelling from one blade to the next`}
      />
      <section id="open" className={s.open} aria-labelledby="founder">
        <div className={s.hero}>
          <div className="shell relative z-[1] mt-auto pb-[clamp(1.75rem,3.4vw,3rem)]">
            <h1 className={`display title-xl ${s.claim}`} data-m="shear">
              Founder and voice
              <br />
              in web3 and AI.
            </h1>
            <div className={s.sub}>
              <p data-m="part">
                I&rsquo;m {profile.name}, founder of Syra AI and founder &amp;
                CTO of S3Labs. I&rsquo;m also an{" "}
                <a href="#influence" className="link">
                  influencer
                </a>
                : Capy AI Ambassador today, mentor and judge for web3 builders
                before that.
              </p>
              <p data-m="part">
                {collaboration}
                <br />
                <a
                  href={telegram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link font-medium"
                >
                  Message me on Telegram
                </a>
              </p>
            </div>
          </div>
        </div>
        <div className={s.intro}>
          <div className={s.introPin}>
            <div
              className={`shell ${s.introText}`}
              data-m="depth"
              data-delay="0.5"
              data-span="0.42"
            >
              <h2 id="founder" className="font-medium text-soft">
                Founder
              </h2>
              <p className="display">
                Two companies, and a first-place team win at{" "}
                <a
                  href={recognition[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link"
                >
                  Startup Village Bogor
                </a>{" "}
                in March 2026.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Chapters chapters={featured} total={agents} />

      <section className={s.after} aria-label="Also building and recognition">
        <div className="shell">
          <div className="split" data-m="tick" data-span="0.8">
            <h3>Also building</h3>
            <ul className="rows">
              {others.map((company) => (
                <Row
                  key={company.org}
                  name={company.org}
                  note={company.title}
                  href={company.url}
                  motion="scribe"
                >
                  {company.description}
                </Row>
              ))}
            </ul>
          </div>
          <div className="split" data-m="tick" data-span="0.9">
            <h3>Recognition</h3>
            <ul className="rows">
              {recognition
                .filter((item) => item.home)
                .map((item) => (
                  <Row
                    key={item.title}
                    name={item.title}
                    note={item.date}
                    href={item.url}
                    motion="scribe"
                  >
                    {item.description}
                  </Row>
                ))}
            </ul>
          </div>
        </div>
      </section>

      <Influence />

      <div className="shell relative z-[1]">
        <section className="split" data-m="tick" data-span="0.95">
          <h2>Writing</h2>
          <div>
            <ul className="rows" data-m="fan" data-span="0.42">
              {getAllPosts()
                .slice(0, 5)
                .map((post) => (
                  <Row
                    key={post.slug}
                    name={post.title}
                    note={post.displayDate}
                    href={`/blog/${post.slug}`}
                    rollNote
                  />
                ))}
            </ul>
            <Link href="/blog" className="mt-6 inline-block py-1.5 font-medium">
              <span className="link" data-t="All notes">All notes</span>
            </Link>
          </div>
        </section>
        <section className="split" data-m="tick" data-span="0.8">
          <h2>Before agents</h2>
          <ul className="rows">
            {profile.experience.map((item) => (
              <Row
                key={item.name}
                name={item.name}
                note={item.year}
                href={item.url}
                motion="scribe"
                rollNote
              />
            ))}
          </ul>
        </section>

        <section className="split" data-m="tick" data-span="1">
          <h2>Tech stack</h2>
          <dl className="rows">
            {profile.skills.map((group) => (
              <div
                key={group.category}
                data-m="bolt"
                data-span="0.36"
                className="grid gap-x-8 gap-y-1 py-[1.05rem] md:grid-cols-[9rem_1fr]"
              >
                <dt className="text-soft">{group.category}</dt>
                <dd className="flex flex-wrap gap-x-6">
                  {group.items.map((item) => (
                    <a
                      key={item}
                      href={skillLinks[item]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="title-md hover-hot py-1 font-medium"
                    >
                      <span data-t={item}>{item}</span>
                    </a>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </main>
  );
}
