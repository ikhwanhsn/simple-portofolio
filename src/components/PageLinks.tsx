import Link from "next/link";

const PageLinks = ({ links }: { links: { href: string; label: string }[] }) => (
  <nav
    aria-label="Continue"
    className="mt-20 flex flex-wrap gap-x-8 gap-y-1 font-medium md:mt-28"
  >
    {links.map(({ href, label }) => (
      <Link key={href} href={href} className="inline-block py-1.5">
        <span className="link" data-t={label}>{label}</span>
      </Link>
    ))}
  </nav>
);

export default PageLinks;
