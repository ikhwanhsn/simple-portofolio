import type { Metadata } from "next";
import Figures from "@/components/Figures";
import InfluenceEntries from "@/components/InfluenceEntries";
import PageHead from "@/components/PageHead";
import PageLinks from "@/components/PageLinks";
import Still from "@/components/Still";
import { influence, influenceGroups } from "@/data/influence";
import { SITE_URL, profile } from "@/data/profile";
import { figureSource, figures, reach } from "@/data/proof";

const description = `Where ${profile.name} speaks, mentors and teaches in web3 and AI: Capy AI Ambassador, Dev3pack mentor and judge, and more.`;

export const metadata: Metadata = {
  title: "Influence",
  description,
  alternates: { canonical: `${SITE_URL}/influence` },
  openGraph: {
    title: "Influence",
    description,
    url: `${SITE_URL}/influence`,
  },
};

const InfluencePage = () => (
  <main>
    <PageHead
      title="Influence"
      art={<Still name="steel" alt="" width={1100} height={957} priority />}
    >
      <p className="lede mt-6 max-w-[40ch]">
        Speaking for tools I use, and mentoring people who build.
      </p>
    </PageHead>

    <div className="shell">
      <section className="split">
        <h2>Reach</h2>
        <Figures
          figures={reach}
          note={`${figureSource(figures.impressions)}. Followers counted on ${figures.followers.asOf}.`}
        />
      </section>

      {influenceGroups.map((group) => (
        <section key={group.id} className="split">
          <h2>{group.label}</h2>
          <InfluenceEntries
            entries={influence.filter((entry) => entry.group === group.id)}
          />
        </section>
      ))}

      <PageLinks
        links={[
          { href: "/about", label: "About" },
          { href: "/blog", label: "Blog" },
        ]}
      />
    </div>
  </main>
);

export default InfluencePage;
