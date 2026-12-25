import { profile } from "@/data/profile";

const channels = [
  { label: "Email", href: `mailto:${profile.contact.email}` },
  { label: "Telegram", href: profile.contact.telegram },
  { label: "X", href: profile.contact.x },
  { label: "Instagram", href: profile.contact.instagram },
  { label: "LinkedIn", href: profile.contact.linkedin },
];

const Contact = ({ className = "" }: { className?: string }) => (
  <ul
    className={`flex flex-wrap gap-x-[1.15rem] gap-y-1 sm:gap-x-6 ${className}`}
    aria-label="Contact"
  >
    {channels.map(({ label, href }) => {
      const external = href.startsWith("http");
      return (
        <li key={label}>
          <a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className="inline-block py-1.5"
          >
            <span className="slit">{label}</span>
          </a>
        </li>
      );
    })}
  </ul>
);

export default Contact;
