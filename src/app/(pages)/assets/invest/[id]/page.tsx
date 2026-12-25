import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHead from "@/components/PageHead";
import PageLinks from "@/components/PageLinks";
import AssetStats from "@/components/AssetStats";
import Sparkline from "@/components/Sparkline";
import { SITE_URL } from "@/data/profile";
import {
  fetchInvestCoin,
  fetchInvestOhlc,
  formatCompactUsd,
  formatPct,
  formatUsd,
  INVEST_ASSETS,
  resolveInvestAsset,
  type InvestAssetId,
} from "@/lib/syra";
import { fetchInvestUsdCloses } from "@/lib/charts";

export const revalidate = 60;

type PageProps = {
  params: { id: string };
};

export function generateStaticParams() {
  return INVEST_ASSETS.map((asset) => ({ id: asset.id }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const asset = resolveInvestAsset(params.id);
  if (!asset) {
    return { title: "Asset" };
  }
  return {
    title: `${asset.ticker} · Assets`,
    description: `${asset.name} public market data via Syra.`,
    alternates: { canonical: `${SITE_URL}/assets/invest/${asset.id}` },
  };
}

const InvestAssetPage = async ({ params }: PageProps) => {
  const asset = resolveInvestAsset(params.id);
  if (!asset) notFound();

  const id = asset.id as InvestAssetId;
  const [coin, ohlc] = await Promise.all([
    fetchInvestCoin(id),
    fetchInvestOhlc(id, "30"),
  ]);

  const data = coin.success ? coin.data : null;
  const closes = await fetchInvestUsdCloses(
    id,
    ohlc.success ? ohlc.data.ohlc : [],
  );
  const price = data?.priceUsd ?? null;

  return (
    <main>
      <PageHead
        title={asset.ticker}
        art={
          closes.length >= 2 ? (
            <div className="w-[min(86vw,36rem)]">
              <Sparkline
                values={closes}
                label={`${asset.ticker} closing prices, last 30 days`}
              />
            </div>
          ) : null
        }
      >
        <p className="lede mt-5">{asset.name}</p>
        <p className="display title-lg mt-6">
          {formatUsd(price)}
          {data?.priceChange24hPct != null ? (
            <span className="ml-4 font-sans text-2xl font-bold tracking-normal">
              {formatPct(data.priceChange24hPct)}
            </span>
          ) : null}
        </p>
        <p className="mt-4">
          {closes.length >= 2
            ? "30-day close"
            : "Chart candles aren’t available for this coin right now."}
        </p>
      </PageHead>

      <div className="shell">
        {!coin.success ? (
          <p className="mt-16 text-greyText">
            Couldn’t load coin stats from Syra.
          </p>
        ) : (
          <AssetStats
            stats={[
              { label: "Price", value: formatUsd(data?.priceUsd) },
              { label: "24h", value: formatPct(data?.priceChange24hPct) },
              {
                label: "Market cap",
                value: formatCompactUsd(data?.marketCapUsd),
              },
              {
                label: "Volume 24h",
                value: formatCompactUsd(data?.volume24hUsd),
              },
              {
                label: "Rank",
                value:
                  data?.marketCapRank != null ? `#${data.marketCapRank}` : "—",
              },
              { label: "ATH", value: formatUsd(data?.athUsd) },
            ]}
          />
        )}
        <PageLinks
          links={[
            { href: "/assets", label: "Assets" },
            { href: "/assets?tab=dex", label: "DEX" },
          ]}
        />
      </div>
    </main>
  );
};

export default InvestAssetPage;
