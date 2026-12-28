export type InfluenceEntry = {
  org: string;
  title: string;
  /** "now" is a role held today. Add a project he helped as "helped". */
  group: "now" | "helped" | "taught";
  url: string | null;
  period?: string;
  description: string;
  /** Shown large, above the plain rows. */
  featured?: boolean;
  /** Also shown on the home page and About. */
  home?: boolean;
  /** A second link under a featured entry. */
  more?: { label: string; url: string };
  /** Square logo or image under /public, shown at 56px. */
  image?: string;
};

export const influenceGroups = [
  { id: "now", label: "Now" },
  { id: "helped", label: "Projects I\u2019ve helped" },
  { id: "taught", label: "Teaching and talks" },
] as const;

export const influencePeriod = ({ group, period }: InfluenceEntry) =>
  group === "now" ? (period ? `Since ${period}` : "Current") : (period ?? "");

export const influence: InfluenceEntry[] = [
  {
    org: "Capy AI",
    title: "Ambassador",
    group: "now",
    url: "https://x.com/Ikhwanhsn/status/2130251680684073317",
    period: "Dec 2026",
    description:
      "Capy runs coding agents for engineering teams. Its ambassadors build with it and help other developers do the same.",
    featured: true,
    home: true,
  },
  {
    org: "Superteam Indonesia",
    title: "Member",
    group: "now",
    url: null,
    description:
      "The Solana community that helps Indonesian builders take their products global.",
  },
  {
    org: "Dev3pack",
    title: "Mentor & Judge",
    group: "helped",
    url: "https://x.com/Ikhwanhsn/status/2126263413924147339",
    period: "Nov 2026",
    description:
      "Dev3pack Global Hackathon, a worldwide Solana hackathon for university students. S3Labs and Syra also hosted its Semarang build station.",
    featured: true,
    home: true,
    more: {
      label: "Build Station Semarang",
      url: "https://x.com/s3labs_/status/2127009881542758841",
    },
  },
  {
    org: "Jateng Menyala x Pintu",
    title: "Mentor",
    group: "helped",
    url: "https://x.com/yonathandinata/status/2134336425944662395",
    period: "Dec 2026",
    description:
      "The fourth Jateng Menyala, a networking and mentoring night for the crypto community in Semarang.",
    home: true,
  },
  {
    org: "Near Outpost",
    title: "Guest, Episode 3",
    group: "taught",
    url: "https://x.com/outpostcast_/status/2096224906975568108",
    period: "Sep 2026",
    description: "On the agentic era in web3.",
  },
  {
    org: "Universitas Semarang",
    title: "Blockchain Classes",
    group: "taught",
    url: "https://www.linkedin.com/posts/s3labs_s3labs-solana-web3-activity-7473246670798114816-fK4s",
    period: "Jun 2026",
    description:
      "Nine practical classes over one semester, taught with Destriani Rahayu to more than 100 students.",
    home: true,
  },
  {
    org: "Superteam Campus Weekend Class #4",
    title: "Moderator",
    group: "taught",
    url: "https://lldikti6.id/2026/03/09/usm-gelar-superteam-campus-weekend-class-4-dorong-mahasiswa-ftik-mengenal-blockchain-dan-ekosistem-web3/",
    period: "Mar 2026",
    description:
      "At Universitas Semarang, with about 100 students on site and more than 300 online.",
  },
];
