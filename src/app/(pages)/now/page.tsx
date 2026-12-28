import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import PageLinks from "@/components/PageLinks";
import Row from "@/components/Row";
import Still from "@/components/Still";
import { influence, influencePeriod } from "@/data/influence";
import { now } from "@/data/now";
import { SITE_URL, profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Now",
  description: `What ${profile.name} is focused on right now. ${now.focus}`,
  alternates: { canonical: `${SITE_URL}/now` },
  openGraph: {
    title: "Now",
    description: `What ${profile.name} is focused on right now. ${now.focus}`,
    url: `${SITE_URL}/now`,
  },
};

const NowPage = () => (
  <main>
    <PageHead
      title="What I'm on right now"
      fit="macro"
      art={<Still name="now" alt="" width={1800} height={800} priority />}
    >
      <p className="mt-5 text-soft">Updated {now.displayDate}</p>
    </PageHead>

    <div className="shell">
      <section className="split">
        <h2>Focus</h2>
        <p className="title-lg !leading-[1.1] font-medium tracking-[-0.035em]">
          {now.focus}
        </p>
      </section>

      <section className="split">
        <h2>Building</h2>
        <ul className="grid gap-x-8 gap-y-12 md:grid-cols-3">
          {now.building.map((item) => (
            <li key={item.title}>
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/work/${item.title.toLowerCase().split(" ")[0]}.webp`}
                  alt=""
                  width={1400}
                  height={777}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full outline outline-1 -outline-offset-1 outline-line"
                />
                <h3 className="title-md hover-hot mt-5 font-medium">
                  {item.title}
                </h3>
              </a>
              <p className="mt-2 text-soft">{item.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="split">
        <h2>Influence</h2>
        <ul className="rows">
          {influence
            .filter((role) => role.group === "now")
            .map((role) => (
              <Row
                key={role.org}
                name={`${role.org} ${role.title}`}
                note={influencePeriod(role)}
                href={role.url}
              >
                {role.description}
              </Row>
            ))}
        </ul>
      </section>

      <section className="split">
        <h2>Thinking about</h2>
        <ul className="rows">
          {now.reading.map((item) => (
            <Row key={item} name={item} note="" />
          ))}
        </ul>
      </section>

      <section className="split">
        <h2>Collaboration</h2>
        <p className="lede max-w-[46ch]">{now.openTo}</p>
      </section>

      <PageLinks
        links={[
          { href: "/about", label: "About" },
          { href: "/agents", label: "Agents" },
        ]}
      />
    </div>
  </main>
);

export default NowPage;
