import { Figure, type FigureName } from "@/components/art/Puppet";
import { profile } from "@/data/profile";

const { syra, agentrail, s3labs } = profile.products;

const cast: Record<
  string,
  { figure: FigureName; links: { label: string; href: string }[] }
> = {
  [syra.name]: {
    figure: "syra",
    links: [
      { label: "Site", href: syra.url },
      { label: "Docs", href: syra.docs },
      { label: "X", href: syra.x },
    ],
  },
  [agentrail.name]: {
    figure: "agentrail",
    links: [{ label: "Site", href: agentrail.url }],
  },
  [s3labs.name]: {
    figure: "s3labs",
    links: [{ label: "Site", href: s3labs.url }],
  },
};

const Companies = () => (
  <section className="pt-24 md:pt-32" data-sway>
    <div className="shell">
      <h2 className="display title-lg max-w-[24ch]">{profile.summary[0]}</h2>
      <p className="lede mt-6 text-greyText">{profile.summary[1]}</p>
    </div>
    <div className="mt-16 overflow-x-clip md:mt-20">
      <ul className="shell grid gap-y-16 md:grid-cols-3 md:gap-x-10">
        {profile.roles.map((role) => {
          const { figure, links } = cast[role.org];
          return (
            <li key={role.org} className="group">
              <div className="relative flex h-[24rem] justify-center [clip-path:inset(-6rem_-50vw_0)] md:h-[27rem]">
                <div className="penumbra absolute inset-0 flex justify-center">
                  <Figure name={figure} className="h-full" />
                </div>
                <Figure name={figure} className="relative h-full" />
              </div>
              <div className="gedebog relative z-[1] mx-[-50vw] md:mx-[-100vw]" />
              <div className="mt-8 flex items-baseline justify-between gap-4">
                <h3 className="display title-md">
                  <a
                    href={role.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="slit slit-quiet"
                  >
                    {role.org}
                  </a>
                </h3>
                <p className="font-bold text-emberText">{role.title}</p>
              </div>
              <p className="mt-3">{role.description}</p>
              <p className="mt-3 flex gap-5">
                {links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${role.org} ${link.label}`}
                    className="inline-block py-1"
                  >
                    <span className="slit">{link.label}</span>
                  </a>
                ))}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  </section>
);

export default Companies;
