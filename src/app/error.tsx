"use client";

import Link from "next/link";
import { useEffect } from "react";
import PageHead from "@/components/PageHead";
import Still from "@/components/Still";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    window.dispatchEvent(new Event("restage"));
    return () => void window.dispatchEvent(new Event("restage"));
  }, []);

  return (
    <main className="jammed">
      <PageHead
        title="Agent hit an unexpected error."
        art={<Still name="steel" alt="" width={1100} height={957} priority />}
      >
        <p className="lede mt-6 max-w-[42ch]">
          The request failed mid-run. Retry the surface, or head back to a known
          route while the agents regroup.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <button type="button" onClick={reset} className="button">
            Try again
          </button>
          <Link href="/" className="link font-medium">
            Home
          </Link>
          <Link href="/blog" className="link font-medium">
            Blog
          </Link>
        </div>
      </PageHead>
    </main>
  );
}
