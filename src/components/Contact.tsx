import CopyEmail from "@/components/CopyEmail";
import { channels } from "@/data/contact";

const Contact = ({ className = "" }: { className?: string }) => (
  <ul
    className={`grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3 ${className}`}
    aria-label="Contact"
  >
    {channels.map(({ id, label, handle, href }) => {
      const external = href.startsWith("http");
      return (
        <li key={id}>
          <span className="block text-soft">{label}</span>
          <span className="flex flex-wrap items-baseline gap-x-4">
            <a
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              aria-label={`${label}: ${handle}`}
              className="inline-block py-1.5 font-medium"
            >
              <span className="link">{handle}</span>
            </a>
            {id === "email" ? <CopyEmail email={handle} /> : null}
          </span>
        </li>
      );
    })}
  </ul>
);

export default Contact;
