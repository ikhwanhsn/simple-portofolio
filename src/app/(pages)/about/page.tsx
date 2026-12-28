import type { Metadata } from "next";
import Link from "next/link";
import Figures from "@/components/Figures";
import PageHead from "@/components/PageHead";
import PageLinks from "@/components/PageLinks";
import Row from "@/components/Row";
import Still from "@/components/Still";
import Backdrop from "@/components/motion/Backdrop";
import { collaboration, telegram } from "@/data/contact";
import { influence, influencePeriod } from "@/data/influence";
import { SITE_URL, profile } from "@/data/profile";
import { figures, recognition } from "@/data/proof";

export const metadata: Metadata = {
  title: "About",
  description: `${profile.tagline}. ${profile.positions} ${profile.thesis}.`,
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    title: "About",
    description: `${profile.tagline}. ${profile.positions} ${profile.thesis}.`,
    url: `${SITE_URL}/about`,
  },
};

const experienceNotes: Record<string, string> = {
  Wecash: "Sharpened how I ship money products under real user pressure",
  "Nova Capital":
    "Pushed me deeper into capital, markets, and operator judgment",
  "Dry Code": "Where I learned to ship software as a craft, not a demo",
};

const AboutPage = () => {
  return (
    <main>
      <Backdrop page="about" />
      <div className="page-body">
      <PageHead
        title={`I am ${profile.name}.`}
        fit="macro"
        move="echo"
        art={<Still name="about" alt="" width={1500} height={1000} priority />}
      >
        <p className="lede mt-6 max-w-[40ch]" data-m="part">
          A founder and influencer from {profile.location}, working in web3 and
          AI. I build Syra AI and S3Labs, and I help other people build.
        </p>
      </PageHead>

      <div className="shell">
        <blockquote className="pt-[clamp(5rem,10vw,10rem)]">
          <p className="display title-xl" data-m="echo" data-span="0.6">
            {profile.thesis}.
          </p>
          <p className="lede mt-8 max-w-[46ch] text-soft" data-m="light" data-span="0.35">
            That line is personal. It is how I choose to live and build.
          </p>
          <Link
            href="/blog/scale-with-agents-not-headcount"
            className="link mt-4 inline-block py-1.5 font-medium"
          >
            Read the full thesis
          </Link>
        </blockquote>

        <section className="split" data-m="tick" data-span="0.9" data-thread="after">
          <h2>Who I am</h2>
          <div className="lede max-w-[46ch] space-y-6">
            <p data-m="light" data-span="0.5">
              I care about money, autonomy, and software that keeps working when
              I am offline. I came up through fintech and DeFi interfaces,
              shipping products where clarity and settlement actually mattered.
              That path led me here: building a company where agents are the
              workforce, not a side experiment.
            </p>
            <p data-m="light" data-span="0.5">
              I do not want a big office to prove progress. I want systems that
              compound. My job is judgment, taste, strategy, and direction. My
              agents handle the loops I should never do by hand again.
            </p>
          </div>
        </section>

        <section className="split" data-m="tick" data-span="0.9">
          <h2>Vision</h2>
          <div className="lede max-w-[46ch] space-y-6">
            <p data-m="light" data-span="0.5">
              I want a world where one person can run a multi-billion-dollar
              company with agents as operators. Not as demos. As real workforce:
              earning, allocating treasury, investing, spending, and growing
              capital onchain.
            </p>
            <p data-m="light" data-span="0.5">
              The vision is economic autonomy for machines, directed by humans
              who stay small on purpose. Less headcount theater. More leverage.
              More ownership of the outcome.
            </p>
          </div>
        </section>

        <section className="split" data-m="tick" data-span="0.9">
          <h2>Mission</h2>
          <div className="lede max-w-[46ch] space-y-6">
            <p data-m="light" data-span="0.5">
              My mission is to build the rails for that model and bring more
              builders onto them. Through {profile.products.syra.name}, I am
              building machine money for agents on Solana. Through{" "}
              {profile.products.s3labs.name}, I help Indonesian builders ship on
              Solana, reach first revenue, and get ready for global investors
              and grants. Through {profile.products.agentrail.name}, I ship
              agent-native products for clients.
            </p>
            <p data-m="light" data-span="0.5">
              Every week I ask the same question: what can an agent own end to
              end, and what still needs me? If the answer keeps shifting toward
              agents, we are winning.
            </p>
          </div>
        </section>

      </div>

      <section id="one" className="one" aria-label="One human, many agents">
        <div className="one-pin">
          <picture>
            <source media="(max-aspect-ratio: 19/20)" type="image/avif" srcSet="/film/one-t.avif" />
            <source type="image/avif" srcSet="/film/one-w.avif" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/film/one-w.webp" alt="" width={1600} height={900} loading="lazy" decoding="async" />
          </picture>
          <div className="one-words shell">
            <p className="display title-xl" data-m="echo" data-span="0.4">
              One human.
            </p>
            <p className="display title-xl" data-m="drop" data-delay="1.15" data-span="0.7">
              {profile.workforce.agents} agents.
            </p>
          </div>
        </div>
      </section>

      <div className="shell">
        <section className="split" data-m="tick" data-span="0.9">
          <h2>What I build</h2>
          <div>
            <p className="lede max-w-[46ch]" data-m="light" data-span="0.45">
              Syra AI and S3Labs come first. Agentrail is the studio beside them.
            </p>
            <ul className="rows mt-10">
              {profile.roles.map((role) => (
                <Row
                  key={role.org}
                  name={role.org}
                  note={role.title}
                  href={role.url}
                  motion="scribe"
                >
                  {role.description}
                </Row>
              ))}
            </ul>
          </div>
        </section>

        <section className="split" data-m="tick" data-span="0.9">
          <h2>Recognition</h2>
          <ul className="rows">
            {recognition.map((item) => (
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
        </section>

        <section className="split" data-m="tick" data-span="0.9">
          <h2>Syra in numbers</h2>
          <Figures figures={figures.syra} note={`Reported by Syra, as of ${figures.syra[0].asOf}`} />
        </section>

        <section className="split" data-m="tick" data-span="0.9">
          <h2>Influence</h2>
          <div>
            <p className="lede max-w-[46ch]" data-m="light" data-span="0.45">
              The public half: speaking for tools I use, and mentoring people
              who build.
            </p>
            <ul className="rows mt-10">
              {influence
                .filter((role) => role.home)
                .map((role) => (
                  <Row
                    key={role.org}
                    name={`${role.org} ${role.title}`}
                    note={influencePeriod(role)}
                    href={role.url}
                    motion="hinge"
                  >
                    {role.description}
                  </Row>
                ))}
            </ul>
            <Link
              href="/influence"
              className="mt-6 inline-block py-1.5 font-medium"
            >
              <span className="link">All influence work</span>
            </Link>
          </div>
        </section>

        <section className="split" data-m="tick" data-span="0.9">
          <h2>How we work</h2>
          <div className="lede max-w-[46ch] space-y-6">
            <p data-m="light" data-span="0.5">
              I set the destination. Agents run the routes. I review what
              matters, cut what does not, and keep risk boundaries tight.
              Research, monitoring, drafts, integrations, and repeatable
              execution belong to them. Strategy, partnerships, product taste,
              and final calls belong to me.
            </p>
            <p data-m="light" data-span="0.5">
              That split is personal. It protects my focus and my life outside
              the screen. I am not trying to become a manager of people. I am
              trying to become a precise operator of systems.
            </p>
          </div>
          <dl className="rows mt-6 md:col-start-2">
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
                data-m="bolt"
                data-span="0.36"
                className="grid items-baseline gap-x-8 gap-y-1 py-[1.05rem] md:grid-cols-[9rem_1fr]"
              >
                <dt className="text-soft">{who}</dt>
                <dd className="title-md font-medium"><span className="block">{what}</span></dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="split" data-m="tick" data-span="0.9">
          <h2>How I got here</h2>
          <ol className="rows">
            <Row name="Running the company" note="Now" motion="scribe" rollNote>
              Through {profile.products.syra.name},{" "}
              {profile.products.s3labs.name}, and{" "}
              {profile.products.agentrail.name}
            </Row>
            {profile.experience.map((item) => (
              <Row
                key={item.name}
                name={item.name}
                note={item.year}
                href={item.url}
                motion="scribe"
                rollNote
              >
                {experienceNotes[item.name]}
              </Row>
            ))}
          </ol>
        </section>

        <section className="mt-[clamp(5rem,10vw,10rem)]">
          <h2 className="display title-lg" data-m="echo" data-span="0.45">Let&rsquo;s work together.</h2>
          <p className="lede mt-5 max-w-[50ch]" data-m="light" data-span="0.4">
            {collaboration} If you have an idea, a product or an event, tell me
            about it.
          </p>
          <a
            href={telegram.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block py-1.5 font-medium"
          >
            <span className="link">Message me on Telegram</span>
          </a>
        </section>

        <PageLinks
          links={[
            { href: "/influence", label: "Influence" },
            { href: "/agents", label: "Agents" },
            { href: "/blog", label: "Blog" },
          ]}
        />
      </div>
      </div>
    </main>
  );
};

export default AboutPage;
