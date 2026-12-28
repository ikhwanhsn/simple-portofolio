import CopyText from "@/components/CopyText";
import { channels, telegram } from "@/data/contact";

const Contact = ({ className = "" }: { className?: string }) => (
  <div className={className}>
    <p className="text-soft">Reach me first on {telegram.label}</p>
    <a
      href={telegram.href}
      target="_blank"
      rel="noopener noreferrer"
      className="title-lg display hover-hot mt-2 inline-block"
      data-thread="end"
      data-m="underline"
      data-span="0.4"
      data-delay="0.22"
    >
      <span data-m="slats" data-span="0.4">
        {telegram.handle}
      </span>
    </a>
    <ul
      className="mt-10 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3"
      aria-label="Other ways to reach me"
    >
      {channels
        .filter((channel) => channel !== telegram)
        .map(({ id, label, handle, href }) => {
          const external = href?.startsWith("https:");
          return (
            <li key={id}>
              <span className="block text-soft">{label}</span>
              {href ? (
                <span className="flex flex-wrap items-baseline gap-x-4">
                  <a
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="inline-block py-1.5 font-medium"
                  >
                    <span className="link" data-m="roll" data-span="0.14">
                      {handle}
                    </span>
                    <span className="sr-only"> on {label}</span>
                  </a>
                  {id === "email" ? (
                    <CopyText text={handle} label={label} />
                  ) : null}
                </span>
              ) : (
                <CopyText text={handle} label={`${label} username`} show />
              )}
            </li>
          );
        })}
    </ul>
  </div>
);

export default Contact;
