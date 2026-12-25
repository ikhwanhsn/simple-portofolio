import type { Metadata } from "next";
import PageLinks from "@/components/PageLinks";
import Kayon from "@/components/art/Kayon";
import {
  countOrgAgents,
  getMainOrgs,
  getOtherOrgs,
  getWorkforceTotals,
  type AgentOrg,
} from "@/data/agents";
import { SITE_URL, profile } from "@/data/profile";

const totals = getWorkforceTotals();
const mainOrgs = getMainOrgs();
const otherOrgs = getOtherOrgs();

export const metadata: Metadata = {
  title: "Agents",
  description: `${totals.agents} agents · ${totals.humans} human. Main orgs: Helix (Syra), COO (S3Labs), Atlas (Up Only Fund) — plus other projects.`,
  alternates: { canonical: `${SITE_URL}/agents` },
  openGraph: {
    title: "Agents",
    description: `${totals.agents} agents · ${totals.humans} human. Scale with agents, not headcount.`,
    url: `${SITE_URL}/agents`,
  },
};

function OrgSection({ org }: { org: AgentOrg }) {
  return (
    <section id={org.id} className="scroll-mt-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="display title-lg">{org.name}</h3>
        <p className="text-greyText">{countOrgAgents(org)} agents</p>
      </div>
      <p className="mt-3">
        <span className="font-bold">{org.product}</span>, orchestrated by{" "}
        {org.orchestrator}
        {org.url ? (
          <>
            {", "}
            <a
              href={org.url}
              target="_blank"
              rel="noopener noreferrer"
              className="slit"
            >
              {org.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
            </a>
          </>
        ) : null}
      </p>
      <p className="mt-3 max-w-[60ch]">{org.thesis}</p>

      <ul className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2">
        {org.leads.map((lead) => (
          <li key={`${org.id}-${lead.name}`}>
            <p>
              <span className="display text-2xl">{lead.name}</span>{" "}
              <span className="text-emberText">{lead.role}</span>
            </p>
            <p className="mt-1.5 text-[1.0625rem] leading-snug">
              {lead.micros.map((micro, i) => (
                <span key={micro.name}>
                  {i > 0 ? ", " : null}
                  <span className="font-bold">{micro.name}</span>{" "}
                  <span className="text-greyText">{micro.focus}</span>
                </span>
              ))}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

const AgentsPage = () => (
  <main>
    <div className="roster lit overflow-clip" data-sway>
      <div className="shell grid gap-x-16 gap-y-12 pt-40 sm:pt-44 md:grid-cols-[minmax(0,1fr)_minmax(0,27rem)]">
        <div className="md:pb-20">
          <h1 className="display title-xl">The workforce</h1>
          <p className="lede mt-6 max-w-[36ch] font-bold">
            {totals.agents} agents, {totals.humans} human, {totals.status}
          </p>
          <p className="mt-4 max-w-[50ch]">
            {profile.thesis}. Main agent orgs run Syra, S3Labs, and Up Only
            Fund. Everything else, founder OS and anonymous desks, sits under
            other projects.
          </p>

          <h2 className="display title-md mt-12">Orgs</h2>
          <ul className="mt-3 max-w-md">
            {totals.orgs.map((org) => (
              <li key={org.id} data-org={org.id}>
                <a
                  href={org.tier === "main" ? `#${org.id}` : "#other"}
                  className="flex items-baseline justify-between gap-4 py-2"
                >
                  <span>
                    <span className="slit font-bold">{org.name}</span>
                    <span className="ml-3">{org.product}</span>
                  </span>
                  <span className="display text-2xl">{org.count}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="swing mx-auto w-64 origin-bottom self-end [--reach:2deg] md:w-full">
          <Kayon
            byOrg
            className="-mb-10"
            label={`A kayon with ${totals.agents} cuts, one for each agent, and one human in the gate.`}
          />
        </div>
      </div>
      <div className="gedebog relative" />
    </div>

    <div className="shell">
      <h2 className="mt-20 text-greyText md:mt-28">Main</h2>
      <div className="mt-4 space-y-24">
        {mainOrgs.map((org) => (
          <OrgSection key={org.id} org={org} />
        ))}
      </div>

      <h2 id="other" className="mt-28 scroll-mt-8 text-greyText">
        Other projects
      </h2>
      <p className="mt-1 max-w-[60ch]">
        Founder OS plus anonymous ventures. Stealth products stay unnamed on
        purpose.
      </p>
      <div className="mt-10 space-y-24">
        {otherOrgs.map((org) => (
          <OrgSection key={org.id} org={org} />
        ))}
      </div>

      <p className="lede mt-24 max-w-[52ch]">
        Product work stays in its own org. Apex hands off to Helix, COO, Atlas
        (Up Only Fund), or other desks: scale without duplicating teams.
      </p>

      <PageLinks
        links={[
          { href: "/", label: "Work" },
          { href: "/about", label: "About" },
          { href: "/now", label: "Now" },
        ]}
      />
    </div>
  </main>
);

export default AgentsPage;
