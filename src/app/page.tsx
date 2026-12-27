import type { Metadata } from "next";
import Link from "next/link";
import Row from "@/components/Row";
import Chapters from "@/components/home/Chapters";
import Ring from "@/components/home/Ring";
import s from "@/components/home/home.module.css";
import { getWorkforceTotals } from "@/data/agents";
import { getAllPosts } from "@/data/blog";
import { SITE_URL, profile } from "@/data/profile";

export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
  openGraph: {
    url: SITE_URL,
    title: `${profile.name} | Founder of Syra AI · Agentrail · CTO of S3Labs`,
    description: `${profile.tagline}. Founder of Syra AI and Agentrail. CTO of S3Labs. ${profile.thesis}.`,
  },
};

const looks = {
  "Syra AI": { ring: "syra", shot: "/work/syra.webp" },
  Agentrail: { ring: "steel", shot: "/work/agentrail.webp" },
  S3Labs: { ring: "s3labs", shot: "/work/s3labs.webp" },
} as const;

const headcount = getWorkforceTotals().orgs;

const companies = profile.roles.map((role) => ({
  ...role,
  ...looks[role.org],
  since:
    profile.projects.find((project) => project.name === role.org)?.year ?? "",
  agents: headcount.find((org) => org.product === role.org)?.count ?? null,
}));

const earlier = profile.projects.filter(
  (project) => !profile.roles.some((role) => role.org === project.name),
);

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
    <main>
      <section className={s.hero}>
        <Ring
          className={s.ring}
          alt={`A machined metal ring of ${agents} blades with a single light travelling from one blade to the next`}
        />
        <div className="shell relative z-[1] mt-auto pb-[clamp(1.75rem,3.4vw,3rem)]">
          <h1 className={`display title-xl ${s.claim}`}>
            Scale with agents,
            <br />
            not headcount.
          </h1>
          <div className={s.sub}>
            <p>
              I&rsquo;m {profile.name}, founder of Syra AI and Agentrail and CTO
              of S3Labs. I build AI products end to end, from idea to launch.
            </p>
            <p>
              {agents} blades, one for each agent.
              <br />
              One human directing them.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="companies" className={`shell ${s.companies}`}>
        <h2 id="companies" className="font-medium text-soft">
          Companies
        </h2>
        <Chapters chapters={companies} total={agents} />
      </section>

      <div className="shell">
        <section className="split">
          <h2>Earlier work</h2>
          <ul className="rows">
            {earlier.map((project) => (
              <Row
                key={project.name}
                name={project.name}
                note={project.year}
                href={project.url}
              >
                {project.description}
              </Row>
            ))}
          </ul>
        </section>

        <section className="split">
          <h2>Milestones</h2>
          <ul className="rows">
            {profile.misc.map((item) => (
              <Row
                key={item.title}
                name={item.title}
                note={item.year}
                href={item.url}
              />
            ))}
          </ul>
        </section>

        <section className="split">
          <h2>Before agents</h2>
          <ul className="rows">
            {profile.experience.map((item) => (
              <Row
                key={item.name}
                name={item.name}
                note={item.year}
                href={item.url}
              />
            ))}
          </ul>
        </section>

        <section className="split">
          <h2>Tech stack</h2>
          <dl className="rows">
            {profile.skills.map((group) => (
              <div
                key={group.category}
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
                      {item}
                    </a>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="split">
          <h2>Writing</h2>
          <div>
            <ul className="rows">
              {getAllPosts()
                .slice(0, 5)
                .map((post) => (
                  <Row
                    key={post.slug}
                    name={post.title}
                    note={post.displayDate}
                    href={`/blog/${post.slug}`}
                  />
                ))}
            </ul>
            <Link href="/blog" className="mt-6 inline-block py-1.5 font-medium">
              <span className="link">All notes</span>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
