import type { Metadata } from "next";
import { Suspense } from "react";
import AssetsTabs from "@/components/AssetsTabs";
import PageHead from "@/components/PageHead";
import PageLinks from "@/components/PageLinks";
import { Emblem } from "@/components/art/Puppet";
import { SITE_URL, profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Assets",
  description: `BTC, SOL, XRP plus live Meteora LP tokens — from ${profile.name}.`,
  alternates: { canonical: `${SITE_URL}/assets` },
  openGraph: {
    title: "Assets",
    description: `BTC, SOL, XRP plus live Meteora LP tokens — from ${profile.name}.`,
    url: `${SITE_URL}/assets`,
  },
};

const AssetsPage = () => (
  <main>
    <PageHead
      title="Invest / DEX"
      art={
        <div className="swing h-64 origin-bottom [--reach:3deg] md:h-[24rem]">
          <Emblem name="nation" className="-mb-4 h-full" />
        </div>
      }
    >
      <p className="lede mt-6 max-w-[34ch]">
        Invest coins via Syra. DEX is open Meteora DLMM positions.
      </p>
    </PageHead>

    <div className="shell">
      <Suspense
        fallback={
          <p className="mt-16 min-h-[24rem] text-greyText md:mt-24">Loading…</p>
        }
      >
        <AssetsTabs />
      </Suspense>
      <PageLinks
        links={[
          { href: "/", label: "Work" },
          { href: "/now", label: "Now" },
        ]}
      />
    </div>
  </main>
);

export default AssetsPage;
