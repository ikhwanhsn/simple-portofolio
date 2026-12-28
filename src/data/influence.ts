export type InfluenceRole = {
  title: string;
  org: string;
  url: string;
  period: string;
  current: boolean;
  description: string;
};

export type HelpedProject = {
  name: string;
  contribution: string;
  year: string;
  url: string | null;
  /** Square logo or image under /public, shown at 56px. */
  image?: string;
};

export const influence: {
  roles: InfluenceRole[];
  projects: HelpedProject[];
} = {
  roles: [
    {
      title: "Ambassador",
      org: "Capy AI",
      url: "https://capy.ai/ambassadors",
      period: "Dec 2026",
      current: true,
      description:
        "Capy runs coding agents for engineering teams. Its ambassadors build with it and help other developers do the same.",
    },
    {
      title: "Mentor",
      org: "Jateng Menyala x Pintu",
      url: "https://luma.com/v9u3s09x",
      period: "Dec 2026",
      current: false,
      description:
        "The fourth Jateng Menyala, a networking and mentoring night for the crypto community in Semarang.",
    },
    {
      title: "Mentor",
      org: "Dev3pack Indonesia",
      url: "https://www.s3labs.xyz/events/dev3pack-semarang",
      period: "Nov 2026",
      current: false,
      description:
        "Dev3pack Global Hackathon, at the Semarang build station hosted by S3Labs.",
    },
  ],
  /** The "Projects I've helped" list appears once this has an entry. */
  projects: [],
};
