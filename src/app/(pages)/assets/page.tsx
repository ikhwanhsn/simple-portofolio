import type { Metadata } from "next";
import { Suspense } from "react";
import AssetsTabs from "@/components/AssetsTabs";
import PageLinks from "@/components/PageLinks";
import { SITE_URL, profile } from "@/data/profile";
import { fetchInvestUsdCloses } from "@/lib/charts";
import { fetchInvestOhlc, INVEST_ASSETS } from "@/lib/syra";

export const revalidate = 60;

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

const AssetsPage = async () => {
  const charts = Object.fromEntries(
    await Promise.all(
      INVEST_ASSETS.map(async ({ id }) => {
        const ohlc = await fetchInvestOhlc(id, "30");
        const closes = await fetchInvestUsdCloses(
          id,
          ohlc.success ? ohlc.data.ohlc : [],
        );
        return [id, closes] as const;
      }),
    ),
  );

  return (
    <main className="shell pt-32 md:pt-40">
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
        <h1 className="display title-xl">Invest / DEX</h1>
        <p className="lede max-w-[34ch] text-soft">
          Invest coins via Syra. DEX is open Meteora DLMM positions.
        </p>
      </div>
      <Suspense
        fallback={<p className="mt-16 min-h-[40rem] text-soft">Loading…</p>}
      >
        <AssetsTabs charts={charts} />
      </Suspense>
      <PageLinks
        links={[
          { href: "/agents", label: "Agents" },
          { href: "/now", label: "Now" },
        ]}
      />
    </main>
  );
};

export default AssetsPage;
