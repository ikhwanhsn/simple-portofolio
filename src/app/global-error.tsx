"use client";

import "./globals.css";
import { sans } from "@/app/fonts";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" className={sans.variable}>
      <body className="min-h-screen bg-background font-sans text-text antialiased">
        <main className="shell pt-32">
          <h1 className="display title-xl">
            Something went wrong at the root.
          </h1>
          <p className="lede mt-6 max-w-[42ch]">
            A critical render failed before the app shell loaded. Retry, or
            reload the page.
          </p>
          <button type="button" onClick={reset} className="button mt-8">
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
