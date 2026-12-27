import { getAllPosts } from "@/data/blog";
import { getWorkforceTotals } from "@/data/agents";
import { profile } from "@/data/profile";

const headcount = getWorkforceTotals().orgs;
const agentsAt = (product: string) => headcount.find((org) => org.product === product)?.count ?? null;

/** The companies he founded or runs, with the agent headcount published on /agents. */
export const companies = profile.roles.map((role) => ({
  ...role,
  since: profile.projects.find((project) => project.name === role.org)?.year ?? "",
  agents: agentsAt(role.org),
  shot: `/directions/${role.org.toLowerCase().split(" ")[0]}.webp`,
}));

export const earlier = profile.projects.filter(
  (project) => !profile.roles.some((role) => role.org === project.name),
);

export const letters = getAllPosts();

export const links = [
  { label: "Email", href: `mailto:${profile.contact.email}` },
  { label: "X", href: profile.contact.x },
  { label: "LinkedIn", href: profile.contact.linkedin },
  { label: "Telegram", href: profile.contact.telegram },
  { label: "Instagram", href: profile.contact.instagram },
];

export const nav = [
  { label: "About", href: "/about" },
  { label: "Writing", href: "/blog" },
  { label: "Agents", href: "/agents" },
  { label: "Now", href: "/now" },
  { label: "Assets", href: "/assets" },
];
