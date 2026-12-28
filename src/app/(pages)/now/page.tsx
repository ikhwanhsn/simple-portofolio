import type { Metadata } from "next";
import Opening from "@/components/motion/Opening";
import PageLinks from "@/components/PageLinks";
import Row from "@/components/Row";
import { telegram } from "@/data/contact";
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
    <Opening page="now" still="dial" title="What I'm on right now" move="sweep">
      <p className="mt-5 text-soft" data-m="part">Updated {now.displayDate}</p>
    </Opening>

    <div className="page-body shell">
      <section className="split" data-m="tick" data-span="0.8" data-thread="after">
        <h2>Focus</h2>
        <p className="title-lg !leading-[1.1] font-medium tracking-[-0.035em]" data-m="sweep" data-span="0.55">
          {now.focus}
        </p>
      </section>

      <section className="split" data-m="tick" data-span="0.9">
        <h2>Building</h2>
        <ul className="grid gap-x-8 gap-y-12 md:grid-cols-2">
          {now.building.map((item) => (
            <li key={item.title}>
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="tilt block" data-m="louvre" data-span="0.55">
                <span className="face">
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
                </span>
                <h3 className="title-md hover-hot mt-5 font-medium">
                  {item.title}
                </h3>
              </a>
              <p className="mt-2 text-soft">{item.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="split" data-m="tick" data-span="0.8">
        <h2>Recently</h2>
        <ul className="rows">
          {now.recent.map((item) => (
            <Row
              key={item.title}
              name={item.title}
              note={item.date}
              motion="scribe"
              rollNote
              href={item.url}
            >
              {item.detail}
            </Row>
          ))}
        </ul>
      </section>

      <section className="split" data-m="tick" data-span="0.6">
        <h2>Collaboration</h2>
        <div>
          <p className="lede max-w-[46ch]" data-m="light" data-span="0.4">{now.openTo}</p>
          <a
            href={telegram.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block py-1.5 font-medium"
          >
            <span className="link" data-t="Message me on Telegram">Message me on Telegram</span>
          </a>
        </div>
      </section>

      <PageLinks
        links={[
          { href: "/influence", label: "Influence" },
          { href: "/blog", label: "Blog" },
          { href: "/agents", label: "Agents" },
        ]}
      />
    </div>
  </main>
);

export default NowPage;
