import Link from "next/link";
import PageHead from "@/components/PageHead";
import { Figure } from "@/components/art/Puppet";

const routes = ["Work", "About", "Blog", "Agents", "Now", "Assets"];

export default function NotFound() {
  return (
    <main className="-mb-28">
      <PageHead
        title="Agent couldn't find that route."
        art={
          <div className="relative h-72 w-72 md:h-96 md:w-[26rem]">
            <Figure
              name="agentrail"
              className="absolute bottom-[-8%] left-0 h-full origin-bottom rotate-[62deg]"
            />
          </div>
        }
      >
        <p className="lede mt-6 max-w-[38ch]">
          The path you asked for isn&apos;t in the map. Headcount is still one.
          Try a known surface instead.
        </p>
        <nav
          aria-label="Known pages"
          className="mt-6 flex flex-wrap gap-x-6 gap-y-1 font-bold"
        >
          {routes.map((label) => (
            <Link
              key={label}
              href={label === "Work" ? "/" : `/${label.toLowerCase()}`}
              className="inline-block py-1.5"
            >
              <span className="slit">{label}</span>
            </Link>
          ))}
        </nav>
      </PageHead>
    </main>
  );
}
