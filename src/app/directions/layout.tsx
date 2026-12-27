import type { Metadata } from "next";

export const metadata: Metadata = { robots: { index: false, follow: false } };

/* The current site shell stays in the root layout until a direction is chosen. */
const HIDE_SHELL =
  "body>header,body>footer{display:none!important}html{color-scheme:light!important;scrollbar-gutter:auto}";

export default function DirectionsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: HIDE_SHELL }} />
      {children}
    </>
  );
}
