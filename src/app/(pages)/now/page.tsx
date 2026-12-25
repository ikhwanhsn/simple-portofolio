import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import PageLinks from "@/components/PageLinks";
import { Figure, type FigureName } from "@/components/art/Puppet";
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

const figures: FigureName[] = ["syra", "agentrail", "s3labs"];

const NowPage = () => (
  <main>
    <PageHead
      title="What I'm on right now"
      art={
        <div className="flex h-56 items-end md:h-72">
          {figures.map((name) => (
            <Figure
              key={name}
              name={name}
              className="-mx-5 -mb-2 h-full md:-mx-10"
            />
          ))}
        </div>
      }
    >
      <p className="mt-6">Updated {now.displayDate}</p>
    </PageHead>

    <div className="shell">
      <p className="lede mt-16 max-w-[56ch] md:mt-24">{now.focus}</p>

      <section className="mt-20">
        <h2 className="display title-lg">Building</h2>
        <ul className="mt-8 grid gap-10 md:grid-cols-3">
          {now.building.map((item) => (
            <li key={item.title}>
              <h3 className="display title-md">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="slit"
                >
                  {item.title}
                </a>
              </h3>
              <p className="mt-3">{item.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-20 grid gap-x-16 gap-y-14 md:grid-cols-2">
        <section>
          <h2 className="display title-md">Thinking about</h2>
          <ul className="mt-4 space-y-2">
            {now.reading.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="display title-md">Open to</h2>
          <p className="mt-4">{now.openTo}</p>
        </section>
      </div>

      <PageLinks
        links={[
          { href: "/", label: "Work" },
          { href: "/about", label: "About" },
        ]}
      />
    </div>
  </main>
);

export default NowPage;
