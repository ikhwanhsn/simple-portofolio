import Link from "next/link";
import PageHead from "@/components/PageHead";
import Still from "@/components/Still";

const routes = ["Home", "About", "Influence", "Blog", "Agents", "Now"];

export default function NotFound() {
  return (
    <main>
      <PageHead
        title="Agent couldn't find that route."
        art={
          <Still
            name="lost"
            alt="The ring with a gap where blades are missing"
            width={1200}
            height={1044}
            priority
          />
        }
      >
        <p className="lede mt-6 max-w-[40ch]">
          The path you asked for isn&apos;t in the map. Headcount is still one.
          Try a known surface instead.
        </p>
        <nav
          aria-label="Known pages"
          className="mt-6 flex flex-wrap gap-x-7 gap-y-1 font-medium"
        >
          {routes.map((label) => (
            <Link
              key={label}
              href={label === "Home" ? "/" : `/${label.toLowerCase()}`}
              className="inline-block py-1.5"
            >
              <span className="link">{label}</span>
            </Link>
          ))}
        </nav>
      </PageHead>
    </main>
  );
}
