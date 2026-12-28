export type Channel = {
  id: string;
  label: string;
  /** What people read: an address, a handle or a number. */
  handle: string;
  href: string;
};

export const collaboration =
  "Open to collaborating on any kind of project, in web3, AI or beyond.";

/** Every way to reach him, in the order shown. New channels are new entries. */
export const channels: Channel[] = [
  {
    id: "email",
    label: "Email",
    handle: "ikhwanulhusna111@gmail.com",
    href: "mailto:ikhwanulhusna111@gmail.com",
  },
  {
    id: "telegram",
    label: "Telegram",
    handle: "@ikhwanhsn",
    href: "https://t.me/ikhwanhsn",
  },
  {
    id: "x",
    label: "X",
    handle: "@Ikhwanhsn",
    href: "https://x.com/Ikhwanhsn",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "in/ikhwanhsn",
    href: "https://www.linkedin.com/in/ikhwanhsn/",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@ikhwanhsn_",
    href: "https://www.instagram.com/ikhwanhsn_/",
  },
  {
    id: "github",
    label: "GitHub",
    handle: "ikhwanhsn",
    href: "https://github.com/ikhwanhsn",
  },
];

export const email = channels[0].handle;

export const profileLinks = channels
  .filter((channel) => /^https:/.test(channel.href))
  .map((channel) => channel.href);
