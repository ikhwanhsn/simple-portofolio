export type InfluenceEntry = {
  org: string;
  title: string;
  url: string | null;
  period?: string;
  description: string;
  /** A role held today, shown under "Now" instead of "Projects I've helped". */
  current?: boolean;
  /** Shown large, above the plain rows. */
  featured?: boolean;
  /** Square logo or image under /public, shown at 56px. */
  image?: string;
};

export const influencePeriod = ({ current, period }: InfluenceEntry) =>
  current ? (period ? `Since ${period}` : "Current") : (period ?? "");

export const influence: InfluenceEntry[] = [
  {
    org: "Capy AI",
    title: "Ambassador",
    url: "https://x.com/Ikhwanhsn/status/2130251680684073317",
    period: "Dec 2026",
    description:
      "Capy runs coding agents for engineering teams. Its ambassadors build with it and help other developers do the same.",
    current: true,
    featured: true,
  },
  {
    org: "Superteam Indonesia",
    title: "Member",
    url: null,
    description:
      "The Solana community that helps Indonesian builders take their products global.",
    current: true,
  },
  {
    org: "Dev3pack",
    title: "Mentor & Judge",
    url: "https://x.com/Ikhwanhsn/status/2126263413924147339",
    period: "Nov 2026",
    description:
      "Dev3pack Global Hackathon, a worldwide Solana hackathon for university students, with a build station in Semarang.",
    featured: true,
  },
  {
    org: "Jateng Menyala x Pintu",
    title: "Mentor",
    url: "https://x.com/yonathandinata/status/2134336425944662395",
    period: "Dec 2026",
    description:
      "The fourth Jateng Menyala, a networking and mentoring night for the crypto community in Semarang.",
  },
];
