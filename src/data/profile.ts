import { getAllPosts } from "@/data/blog";
import { getWorkforceTotals } from "@/data/agents";
import {
  channels,
  collaboration,
  profileLinks,
  telegram,
} from "@/data/contact";
import { influence, influencePeriod } from "@/data/influence";
import { now } from "@/data/now";
import {
  figureSource,
  figures,
  reach,
  recognition,
  type Figure,
} from "@/data/proof";

export const SITE_URL = "https://ikhwanhsn.site";

const workforceTotals = getWorkforceTotals();

export const profile = {
  name: "Ikhwanul Husna",
  tagline: "Founder and influencer in web3 and AI",
  positions: "Founder of Syra AI. Founder & CTO of S3Labs. Capy AI Ambassador.",
  thesis: "Scale with agents, not headcount",
  location: "Indonesia",
  workforce: {
    agents: workforceTotals.agents,
    humans: workforceTotals.humans,
    status: workforceTotals.status,
  },
  roles: [
    {
      title: "Founder",
      org: "Syra AI",
      url: "https://www.syraa.fun/",
      featured: true,
      description:
        "Machine money for agents on Solana. Agents pay per call in USDC over x402, and the Syra terminal covers trades, liquidity and token research within your limits.",
    },
    {
      title: "Founder & CTO",
      org: "S3Labs",
      url: "https://s3labs.xyz/",
      featured: true,
      description:
        "Indonesian Web3 studio for Solana builders. Build, Grow, Raise: ship the product, reach first revenue, then get ready for global investors and grants.",
    },
    {
      title: "Founder",
      org: "Agentrail",
      url: "https://agentrail.fun/",
      featured: false,
      description:
        "Agent-native build studio. MCP servers, x402 paywalls, Solana agent dApps and AI integrations. Fixed scope, shipped in weeks.",
    },
  ],
  summary: [
    "I build companies in web3 and AI: Syra AI, machine money for agents on Solana, and S3Labs, a Web3 studio for Indonesian Solana builders.",
    "The other half of my work is public. I am a Capy AI Ambassador, a member of Superteam Indonesia, and I have been a mentor and judge for Dev3pack and a mentor at Jateng Menyala x Pintu.",
  ],
  agents: [
    { name: "Syra AI", role: "Founder", url: "https://www.syraa.fun/" },
    { name: "S3Labs", role: "Founder & CTO", url: "https://s3labs.xyz/" },
    { name: "Agentrail", role: "Founder", url: "https://agentrail.fun/" },
  ],
  experience: [
    { name: "Wecash", year: "2025", url: "https://wecash.ai/" },
    { name: "Nova Capital", year: "2024", url: null },
    { name: "Dry Code", year: "2023", url: null },
  ],
  projects: [
    {
      name: "Syra AI",
      year: "2025",
      url: "https://www.syraa.fun/",
      description:
        "Machine money for agents on Solana. Agents pay per call in USDC over x402, and the Syra terminal covers trades, liquidity and token research within your limits.",
    },
    {
      name: "S3Labs",
      year: "2025",
      url: "https://s3labs.xyz/",
      description:
        "Indonesian Web3 studio for Solana builders. Build, Grow, Raise: ship the product, reach first revenue, then get ready for global investors and grants.",
    },
    {
      name: "Agentrail",
      year: "2026",
      url: "https://agentrail.fun/",
      description:
        "Agent-native build studio. MCP servers, x402 paywalls, Solana agent dApps and AI integrations. Fixed scope, shipped in weeks.",
    },
  ],
  skills: [
    {
      category: "Frontend",
      items: ["Next.js", "React", "TypeScript", "Tailwind"],
    },
    {
      category: "Agents",
      items: ["Solana", "x402", "MCP", "AI Agents"],
    },
    {
      category: "Web3",
      items: ["Wagmi", "RainbowKit", "Ethers", "web3.js"],
    },
    {
      category: "State",
      items: ["Redux", "Zustand"],
    },
    {
      category: "Backend",
      items: ["Node.js", "Express", "MongoDB"],
    },
  ],
  collaboration,
  products: {
    syra: {
      name: "Syra AI",
      url: "https://www.syraa.fun/",
      docs: "https://docs.syraa.fun/",
      x: "https://x.com/syra_agent",
    },
    agentrail: {
      name: "Agentrail",
      url: "https://agentrail.fun/",
    },
    s3labs: {
      name: "S3Labs",
      url: "https://s3labs.xyz/",
    },
  },
} as const;

export function getBlogSummaries() {
  return getAllPosts().map((post) => ({
    slug: post.slug,
    title: post.title,
    date: post.date,
    ...(post.updated && { updated: post.updated }),
    url: `${SITE_URL}/blog/${post.slug}`,
    summary: post.summary,
  }));
}

const influenceLines = () =>
  influence
    .map(
      (entry) =>
        `- ${entry.org} ${entry.title} (${influencePeriod(entry)}): ${entry.description}${entry.url ? ` ${entry.url}` : ""}`,
    )
    .join("\n");

const figureLine = (f: Figure) =>
  `- ${f.value} ${f.label} (${figureSource(f)})${f.url ? `: ${f.url}` : ""}`;

export function buildLlmsTxt() {
  return `# ${profile.name}

> ${profile.tagline}. ${profile.positions} Thesis: ${profile.thesis}.

${profile.summary.join(" ")}

Agents and products are the workforce. Prefer structured data at /profile.json and the full context file at /llms-full.txt.

## Profile

- [Home](${SITE_URL}/): Personal portfolio and bio
- [Profile JSON](${SITE_URL}/profile.json): Machine-readable profile (JSON)
- [Full LLM context](${SITE_URL}/llms-full.txt): Complete profile text for agents
- [Thesis post](${SITE_URL}/blog/scale-with-agents-not-headcount): Scale with agents, not headcount
- [Agents](${SITE_URL}/agents): His internal agent workforce: Helix for Syra, COO for S3Labs, and other orgs
- [Influence](${SITE_URL}/influence): Ambassador, mentoring, teaching and talks
- [Now](${SITE_URL}/now): What he is working on in ${now.displayDate}

## Products

- [Syra AI](${profile.products.syra.url}): Machine money for agents on Solana
- [Syra Docs](${profile.products.syra.docs}): Syra documentation
- [S3Labs](${profile.products.s3labs.url}): Indonesian Web3 studio for Solana builders (Build, Grow, Raise)
- [Agentrail](${profile.products.agentrail.url}): Agent-native build studio (MCP, x402, Solana)

## Influence

${influenceLines()}

## Reach

${reach.map(figureLine).join("\n")}

## Contact

${collaboration} Telegram is the best way to reach him.

${channels.map((c) => (c.href ? `- [${c.label}](${c.href}): ${c.handle}` : `- ${c.label}: ${c.handle}`)).join("\n")}

## Optional

- [Blog](${SITE_URL}/blog): Writing and notes
- [About](${SITE_URL}/about): About page
- [Agents](${SITE_URL}/agents): Named agent orgs and micro-teams
`;
}

export function buildLlmsFullTxt() {
  const skills = profile.skills
    .map((s) => `- ${s.category}: ${s.items.join(", ")}`)
    .join("\n");

  const agents = profile.agents
    .map((a) => `- ${a.name} (${a.role}): ${a.url}`)
    .join("\n");

  const experience = profile.experience
    .map((e) => `- ${e.name} (${e.year})${e.url ? `: ${e.url}` : ""}`)
    .join("\n");

  const projects = profile.projects
    .map(
      (p) =>
        `- ${p.name} (${p.year}): ${p.description}${p.url ? ` ${p.url}` : ""}`,
    )
    .join("\n");

  const recognised = recognition
    .map((r) => `- ${r.title} (${r.date}): ${r.description} ${r.url}`)
    .join("\n");

  const numbers = [...reach, ...figures.syra].map(figureLine).join("\n");

  const blog = getBlogSummaries()
    .map((b) => `- ${b.title} (${b.date}): ${b.summary} ${b.url}`)
    .join("\n");

  return `# ${profile.name}

> ${profile.tagline}. ${profile.positions}

## Identity

- Name: ${profile.name}
- Location: ${profile.location}
- Tagline: ${profile.tagline}
- Thesis: ${profile.thesis}
- Roles: Founder of Syra AI; Founder & CTO of S3Labs; Capy AI Ambassador; Founder of Agentrail

## Summary

${profile.summary.map((p) => p).join("\n\n")}

${profile.roles
  .map((r) => `### ${r.org} (${r.title})\n\n${r.description}\n\nURL: ${r.url}`)
  .join("\n\n")}

## Now (${now.displayDate})

${now.focus}

${now.recent.map((r) => `- ${r.date}: ${r.title}. ${r.detail}${r.url ? ` ${r.url}` : ""}`).join("\n")}

## Influence

${influenceLines()}

## Agents

Product roles:
${agents}

His internal workforce (orchestrators, leads and micros), separate from the agent accounts of Syra users: ${SITE_URL}/agents
Headcount: ${profile.workforce.agents} agents · ${profile.workforce.humans} human
Main: Helix (Syra AI), COO (S3Labs), Atlas (Up Only Fund). Other projects: founder OS + anonymous desks.

## Experience (before agents)

${experience}

## Selected work

${projects}

## Recognition

${recognised}

## Numbers

The X Analytics figures come from his own account. The Syra figures are self-reported by Syra.

${numbers}

## Tech stack

${skills}

## Contact

${collaboration} Telegram is the best way to reach him.

${channels.map((c) => `- ${c.label}: ${c.handle}${c.href ? ` (${c.href})` : ""}`).join("\n")}

## Products

- Syra AI: ${profile.products.syra.url}
- Syra Docs: ${profile.products.syra.docs}
- Syra X: ${profile.products.syra.x}
- S3Labs: ${profile.products.s3labs.url}
- Agentrail: ${profile.products.agentrail.url}

## Blog

${blog}

## Thesis: Scale with agents, not headcount

Most companies still scale by hiring. More people, more managers, more process. I take a different path: one human at the center, agents as the workforce. The goal is a multi-billion-dollar company without a traditional org chart.

Headcount is optional. Agents are not. When a product can research, ship, earn, and execute, you do not need a floor of desks to grow. You need clear direction, strong systems, and software that compounds while you sleep.

Syra AI is the financial layer of an agent-native company. S3Labs takes Indonesian Solana builders from build to raise. Agentrail is the build studio that ships MCP, x402, and Solana agent products. Scale with agents, not headcount.

Full post: ${SITE_URL}/blog/scale-with-agents-not-headcount

## Machine-readable endpoints

- ${SITE_URL}/llms.txt
- ${SITE_URL}/llms-full.txt
- ${SITE_URL}/profile.json
- ${SITE_URL}/robots.txt
`;
}

export function buildProfileJson() {
  return {
    $schema: "https://json-schema.org/draft/2020-12/schema",
    id: `${SITE_URL}/profile.json`,
    type: "Person",
    ...profile,
    influence,
    recognition,
    figures,
    blog: getBlogSummaries(),
    contact: Object.fromEntries(
      channels.map((c) => [
        c.id,
        c.href?.startsWith("https:") ? c.href : c.handle,
      ]),
    ),
    preferredContact: telegram.id,
    sameAs: profileLinks,
    url: SITE_URL,
    logo: `${SITE_URL}/img/ih-logo.png`,
    machineReadable: {
      llmsTxt: `${SITE_URL}/llms.txt`,
      llmsFullTxt: `${SITE_URL}/llms-full.txt`,
      profileJson: `${SITE_URL}/profile.json`,
    },
  };
}
