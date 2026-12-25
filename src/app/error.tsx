"use client";

import Link from "next/link";
import PageHead from "@/components/PageHead";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="-mb-28">
      <PageHead title="Agent hit an unexpected error.">
        <p className="lede mt-6 max-w-[42ch]">
          The request failed mid-run. Retry the surface, or head back to a known
          route while the agents regroup.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <button type="button" onClick={reset} className="tag">
            Try again
          </button>
          <Link href="/" className="slit font-bold">
            Work
          </Link>
          <Link href="/blog" className="slit font-bold">
            Blog
          </Link>
        </div>
      </PageHead>
    </main>
  );
}
