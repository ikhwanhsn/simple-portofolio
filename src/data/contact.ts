export type Channel = {
  id: string;
  label: string;
  /** What people read: an address, a handle or a number. */
  handle: string;
  /** Leave null when a handle has no public link; it is then copied instead. */
  href: string | null;
};

export const collaboration =
  "Open to collaborating on any kind of project, in web3, AI or beyond.";

/** The main channel, used wherever someone is invited to get in touch. */
export const telegram = {
  id: "telegram",
  label: "Telegram",
  handle: "@ikhwanhsn",
  href: "https://t.me/ikhwanhsn",
};

export const email = "ikhwanulhusna111@gmail.com";

/** Every way to reach him, in the order shown. */
export const channels: Channel[] = [
  telegram,
  { id: "email", label: "Email", handle: email, href: `mailto:${email}` },
  { id: "discord", label: "Discord", handle: "@ikhwanhsn_", href: null },
  {
    id: "x",
    label: "X",
    handle: "@Ikhwanhsn",
    href: "https://x.com/Ikhwanhsn",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@ikhwanhsn_",
    href: "https://www.instagram.com/ikhwanhsn_/",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "in/ikhwanhsn",
    href: "https://www.linkedin.com/in/ikhwanhsn/",
  },
  {
    id: "github",
    label: "GitHub",
    handle: "ikhwanhsn",
    href: "https://github.com/ikhwanhsn",
  },
];

export const profileLinks = channels.flatMap(({ href }) =>
  href?.startsWith("https:") ? [href] : [],
);
