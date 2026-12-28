export type Recognition = {
  title: string;
  date: string;
  url: string;
  description: string;
  home?: boolean;
};

export type Figure = {
  value: string;
  label: string;
  /** The day the number was read or published. Update it with the value. */
  asOf: string;
  url: string;
};

export const recognition: Recognition[] = [
  {
    title: "1st place, Consumer Apps track, Startup Village Bogor 2026",
    date: "Mar 2026",
    url: "https://usm.ac.id/id/mahasiswa-ftik-usm-tembus-pengembang-blockchain-internasional-di-solana-startup-village-2026/",
    description:
      "Superteam Indonesia's Ideathon, won with Warung Agent, an AI shopping agent used through chat, built by a team of four.",
    home: true,
  },
  {
    title: "Syra in the x402 Foundation's Agentic Spotlight",
    date: "Aug 2026",
    url: "https://x.com/x402/status/2091876046761349483",
    description:
      "The Linux Foundation project behind the x402 payment standard featured Syra.",
    home: true,
  },
  {
    title: "Syra ranked first in the SAID Protocol agent directory",
    date: "28 Dec 2026",
    url: "https://www.saidprotocol.com/agents",
    description: "A public directory that ranks AI agents by reputation.",
  },
];

/** Every number on the site that moves. */
export const figures: {
  followers: Figure;
  topPost: Figure;
  syra: Figure[];
} = {
  followers: {
    value: "9,525",
    label: "followers on X",
    asOf: "28 Dec 2026",
    url: "https://x.com/Ikhwanhsn",
  },
  topPost: {
    value: "840K",
    label: "views on one post, a list of remote job resources",
    asOf: "28 Dec 2026",
    url: "https://x.com/Ikhwanhsn/status/2129486493920231807",
  },
  syra: [
    ["3,044", "LP agent accounts"],
    ["430", "agent tools"],
    ["124", "services agents can pay for per use"],
  ].map(([value, label]) => ({
    value,
    label,
    asOf: "20 Dec 2026",
    url: "https://x.com/syra_agent/status/2134672974532026560",
  })),
};
