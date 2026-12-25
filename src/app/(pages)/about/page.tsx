import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Contact from "@/components/Contact";
import PageHead from "@/components/PageHead";
import PageLinks from "@/components/PageLinks";
import { Shape } from "@/components/art/Puppet";
import { SITE_URL, profile } from "@/data/profile";
import profileImage from "../../../../public/img/profile.jpg";

export const metadata: Metadata = {
  title: "About",
  description: `${profile.tagline}. Founder of Syra AI and Agentrail. CTO of S3Labs. ${profile.thesis}.`,
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    title: "About",
    description: `${profile.tagline}. Founder of Syra AI and Agentrail. CTO of S3Labs. ${profile.thesis}.`,
    url: `${SITE_URL}/about`,
  },
};

const experienceNotes: Record<string, string> = {
  Wecash: "sharpened how I ship money products under real user pressure",
  Tabriiz: "taught me Web3 fundraising UX and hackathon-speed execution",
  "Nova Capital":
    "pushed me deeper into capital, markets, and operator judgment",
  "Dry Code": "was where I learned to ship software as a craft, not a demo",
};

const AboutPage = () => {
  return (
    <main>
      <PageHead
        title={`I am ${profile.name}.`}
        art={
          <div className="relative">
            <Image
              src={profileImage}
              alt={`Portrait of ${profile.name}`}
              width={400}
              height={400}
              sizes="(min-width: 768px) 336px, 240px"
              priority
              className="relative z-[1] w-60 border-x-[10px] border-t-[10px] border-ink md:w-[21rem]"
            />
            <Shape
              name="hexagon"
              rod={600}
              className="swing absolute -left-12 top-[22%] w-20 origin-[50%_400%] [--reach:5deg] md:-left-16 md:w-28"
            />
            <Shape
              name="circle"
              rod={600}
              className="swing absolute -right-10 top-[48%] w-16 origin-[50%_400%] [--reach:-6deg] md:-right-14 md:w-24"
            />
          </div>
        }
      >
        <p className="lede mt-6 max-w-[40ch]">
          A builder from {profile.location}. One human. A company of agents. I
          direct the work. They research, ship, earn, and execute.
        </p>
      </PageHead>

      <div className="shell">
        <blockquote className="mt-20 max-w-4xl md:mt-28">
          <p className="display title-lg">“{profile.thesis}.”</p>
          <p className="lede mt-6">
            That line is personal. It is how I choose to live and build.
          </p>
          <Link
            href="/blog/scale-with-agents-not-headcount"
            className="slit mt-4 inline-block font-bold"
          >
            Read the full thesis
          </Link>
        </blockquote>

        <section className="mt-20 grid gap-x-12 gap-y-5 md:mt-28 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <h2 className="display title-md">Who I am</h2>
          <div className="max-w-[60ch] space-y-5">
            <p>
              I care about money, autonomy, and software that keeps working when
              I am offline. I came up through fintech and DeFi interfaces,
              shipping products where clarity and settlement actually mattered.
              That path led me here: building a company where agents are the
              workforce, not a side experiment.
            </p>
            <p>
              I do not want a big office to prove progress. I want systems that
              compound. My job is judgment, taste, strategy, and direction. My
              agents handle the loops I should never do by hand again.
            </p>
          </div>
        </section>

        <section className="mt-20 grid gap-x-12 gap-y-5 md:mt-28 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <h2 className="display title-md">Vision</h2>
          <div className="max-w-[60ch] space-y-5">
            <p>
              I want a world where one person can run a multi-billion-dollar
              company with agents as operators. Not as demos. As real workforce:
              earning, allocating treasury, investing, spending, and growing
              capital onchain.
            </p>
            <p>
              The vision is economic autonomy for machines, directed by humans
              who stay small on purpose. Less headcount theater. More leverage.
              More ownership of the outcome.
            </p>
          </div>
        </section>

        <section className="mt-20 grid gap-x-12 gap-y-5 md:mt-28 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <h2 className="display title-md">Mission</h2>
          <div className="max-w-[60ch] space-y-5">
            <p>
              My mission is to build the rails and the ecosystem that make that
              model real. Through {profile.products.syra.name}, I am building
              machine money for agents on Solana. Through{" "}
              {profile.products.agentrail.name}, I ship agent-native products
              for clients. Through {profile.products.s3labs.name}, I am building
              the AI-powered Web3 ecosystem where products, opportunities, and
              communities help builders move faster.
            </p>
            <p>
              Every week I ask the same question: what can an agent own end to
              end, and what still needs me? If the answer keeps shifting toward
              agents, we are winning.
            </p>
          </div>
        </section>

        <section className="mt-20 grid gap-x-12 gap-y-5 md:mt-28 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <h2 className="display title-md">My agents</h2>
          <div className="max-w-[60ch]">
            <p>These are not side projects. They are how I run the company.</p>
            <ul className="mt-8 space-y-9">
              {profile.roles.map((role) => (
                <li key={role.org}>
                  <h3 className="display title-md">
                    <a
                      href={role.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="slit"
                    >
                      {role.org}
                    </a>
                  </h3>
                  <p className="mt-2 font-bold text-emberText">{role.title}</p>
                  <p className="mt-1">{role.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-20 grid gap-x-12 gap-y-5 md:mt-28 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <h2 className="display title-md">How we work</h2>
          <div className="max-w-[60ch] space-y-5">
            <p>
              I set the destination. Agents run the routes. I review what
              matters, cut what does not, and keep risk boundaries tight.
              Research, monitoring, drafts, integrations, and repeatable
              execution belong to them. Strategy, partnerships, product taste,
              and final calls belong to me.
            </p>
            <p>
              That split is personal. It protects my focus and my life outside
              the screen. I am not trying to become a manager of people. I am
              trying to become a precise operator of systems.
            </p>
          </div>
          <dl className="max-w-[60ch] space-y-3 md:col-start-2">
            {[
              ["Me", "Direction, judgment, narrative, partnerships, risk"],
              ["Agents", "Research, shipping loops, earning flows, execution"],
              [
                "Goal",
                "Multi-billion-dollar scale without headcount dependency",
              ],
            ].map(([who, what]) => (
              <div
                key={who}
                className="grid grid-cols-[6rem_1fr] items-baseline"
              >
                <dt className="display text-2xl">{who}</dt>
                <dd>{what}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-20 grid gap-x-12 gap-y-5 md:mt-28 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <h2 className="display title-md">How I got here</h2>
          <ol className="max-w-[60ch] space-y-6">
            <li className="grid grid-cols-[6rem_1fr] items-baseline">
              <span className="display text-2xl">Now</span>
              <span>
                Running the company through {profile.products.syra.name},{" "}
                {profile.products.agentrail.name}, and{" "}
                {profile.products.s3labs.name}
              </span>
            </li>
            {profile.experience.map((item) => (
              <li
                key={item.name}
                className="grid grid-cols-[6rem_1fr] items-baseline"
              >
                <span className="display text-2xl">{item.year}</span>
                <span>
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="slit font-bold"
                    >
                      {item.name}
                    </a>
                  ) : (
                    <span className="font-bold">{item.name}</span>
                  )}{" "}
                  {experienceNotes[item.name] ??
                    "shaped how I think about product and leverage"}
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-24 md:mt-32">
          <h2 className="display title-lg">If this resonates, talk to me.</h2>
          <p className="lede mt-5 max-w-[50ch]">
            I am always open to builders, partners, and people thinking about
            agent-native companies.
          </p>
          <Contact className="mt-6 font-bold" />
        </section>

        <PageLinks
          links={[
            { href: "/", label: "Work" },
            { href: "/blog", label: "Blog" },
          ]}
        />
      </div>
    </main>
  );
};

export default AboutPage;
