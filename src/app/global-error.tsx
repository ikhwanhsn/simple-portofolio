"use client";

import "./globals.css";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-ink font-sans text-cloth antialiased">
        <main className="shell pt-32">
          <h1 className="display title-xl">
            Something went wrong at the root.
          </h1>
          <p className="lede mt-6 max-w-[42ch]">
            A critical render failed before the app shell loaded. Retry, or
            reload the page.
          </p>
          <button type="button" onClick={reset} className="slit mt-8 font-bold">
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
