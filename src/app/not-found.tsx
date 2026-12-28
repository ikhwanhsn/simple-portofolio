import Link from "next/link";
import Backdrop from "@/components/motion/Backdrop";

const routes = ["Home", "About", "Influence", "Blog", "Agents", "Now"];

export default function NotFound() {
  return (
    <main>
      <Backdrop
        page="lost"
        still="lost"
        loop="lost"
        alt="The ring with a gap where blades are missing; one of them hangs in it"
      />
      <div className="opening opening-short">
        <div className="opening-body shell">
          <h1 className="display title-xl max-w-[15ch]" data-m="drop">
            Agent couldn&apos;t find that route.
          </h1>
          <p className="lede mt-6 max-w-[40ch]">
            The path you asked for isn&apos;t in the map. Headcount is still
            one. Try a known surface instead.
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
                <span className="link" data-t={label}>
                  {label}
                </span>
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </main>
  );
}
