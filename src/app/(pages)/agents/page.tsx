import type { Metadata } from "next";
import Figures from "@/components/Figures";
import PageLinks from "@/components/PageLinks";
import Roster from "@/components/Roster";
import Workforce from "@/components/Workforce";
import {
  agentOrgs,
  countOrgAgents,
  getMainOrgs,
  getOtherOrgs,
  getWorkforceTotals,
  type AgentOrg,
} from "@/data/agents";
import { SITE_URL, profile } from "@/data/profile";
import { figures } from "@/data/proof";

const totals = getWorkforceTotals();
const syraCounts = figures.syra.slice(0, 2);
const syraNote = `Reported by Syra, as of ${syraCounts[0].asOf}`;
const mainOrgs = getMainOrgs();
const otherOrgs = getOtherOrgs();

/** Which blades belong to whom, counted in roster order. */
const spans = new Map<string, [number, number]>();
let blade = 0;
for (const org of [...mainOrgs, ...otherOrgs]) {
  const start = blade;
  blade += 1;
  for (const lead of org.leads) {
    spans.set(`${org.id}-${lead.name}`, [blade, blade + 1 + lead.micros.length]);
    blade += 1 + lead.micros.length;
  }
  spans.set(org.id, [start, blade]);
}

const otherBlades: [number, number] = [
  spans.get(otherOrgs[0].id)?.[0] ?? 0,
  blade,
];

const orgs = totals.orgs.map((org) => ({
  id: org.id,
  blades: spans.get(org.id) ?? otherBlades,
  name: org.name,
  product: org.product,
  count: org.count,
  href: org.tier === "main" ? `#${org.id}` : "#other",
}));

/** Roster order is blade order: main orgs first, as in the renders. */
const agents = [...mainOrgs, ...otherOrgs].flatMap((org) => [
  { name: org.orchestrator, role: "Orchestrator", org: org.name },
  ...org.leads.flatMap((lead) => [
    { name: lead.name, role: lead.role, org: org.name },
    ...lead.micros.map((micro) => ({
      name: micro.name,
      role: micro.focus,
      org: org.name,
    })),
  ]),
]);

export const metadata: Metadata = {
  title: "Agents",
  description: `The ${totals.agents} agents behind my own work. Helix runs Syra AI, COO runs S3Labs, and smaller orgs cover the rest.`,
  alternates: { canonical: `${SITE_URL}/agents` },
  openGraph: {
    title: "Agents",
    description: `${totals.agents} agents · ${totals.humans} human. Scale with agents, not headcount.`,
    url: `${SITE_URL}/agents`,
  },
};

function OrgSection({ org }: { org: AgentOrg }) {
  return (
    <section
      id={org.id}
      data-org={spans.get(org.id)?.join()}
      className="crew"
    >
      <div>
        <h3 className="display title-lg" data-m="drop" data-span="0.3">{org.name}</h3>
        <p className="mt-2 text-soft" data-m="roll">{countOrgAgents(org)} agents</p>
      </div>
      <div className="mt-6">
        <p className="lede max-w-[46ch]" data-m="light" data-span="0.4">{org.thesis}</p>
        <p className="mt-4 text-soft">
          {org.product}, orchestrated by {org.orchestrator}
          {org.url ? (
            <>
              {", "}
              <a
                href={org.url}
                target="_blank"
                rel="noopener noreferrer"
                className="link text-text"
              >
                {org.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
              </a>
            </>
          ) : null}
        </p>

        <ul className="rows mt-10">
          {org.leads.map((lead) => (
            <li
              key={`${org.id}-${lead.name}`}
              data-m="scribe"
              data-blades={spans.get(`${org.id}-${lead.name}`)?.join()}
              className="crew-row grid gap-x-8 gap-y-2 py-[1.05rem] md:grid-cols-[minmax(0,2fr)_minmax(0,5fr)]"
            >
              <p>
                <span className="title-md font-medium">{lead.name}</span>
                <span className="block text-soft">{lead.role}</span>
              </p>
              <p className="md:pt-1.5">
                {lead.micros.map((micro, i) => (
                  <span key={micro.name}>
                    {i > 0 ? ", " : null}
                    {micro.name}{" "}
                    <span className="text-soft">{micro.focus}</span>
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const AgentsPage = () => (
  <main>
    <div className="shell">
      <Workforce orgs={orgs} agents={agents}>
        <h1 className="display title-xl whitespace-nowrap" data-m="drop">The workforce</h1>
        <p className="lede mt-6">
          {totals.agents} agents, {totals.humans} human, {totals.status}
        </p>
        <p className="mt-4 max-w-[46ch] text-soft">
          {profile.thesis}. Helix works on Syra AI and COO works on S3Labs.
          Smaller orgs cover Up Only Fund and everything else.
        </p>
      </Workforce>

      <section className="split" data-m="tick" data-span="0.8" data-thread="after">
        <h2>Not in this count</h2>
        <div>
          <p className="lede max-w-[46ch]" data-m="light" data-span="0.45">
            These {totals.agents} are my own workforce. The agents that people
            set up with Syra AI are theirs, and Syra counts them separately.
          </p>
          <div className="mt-10">
            <Figures figures={syraCounts} note={syraNote} />
          </div>
        </div>
      </section>

      <Roster>
      <h2 className="sr-only">Main</h2>
      {mainOrgs.map((org) => (
        <OrgSection key={org.id} org={org} />
      ))}

      <div id="other" className="pt-[clamp(6rem,12vw,12rem)]">
        <h2 className="display title-lg" data-m="drop" data-span="0.36">Other projects</h2>
        <p className="lede mt-6 max-w-[46ch] text-soft">
          Founder OS plus anonymous ventures. Stealth products stay unnamed on
          purpose.
        </p>
      </div>
      {otherOrgs.map((org) => (
        <OrgSection key={org.id} org={org} />
      ))}
      </Roster>

      <p className="lede mt-24 max-w-[52ch] text-soft" data-m="light" data-span="0.45">
        Product work stays in its own org. Apex hands off to Helix, COO, Atlas
        (Up Only Fund), or other desks: scale without duplicating teams.
      </p>

      <PageLinks
        links={[
          { href: "/about", label: "About" },
          { href: "/now", label: "Now" },
        ]}
      />
    </div>
  </main>
);

export default AgentsPage;
