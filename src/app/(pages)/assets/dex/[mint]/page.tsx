import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHead from "@/components/PageHead";
import PageLinks from "@/components/PageLinks";
import AssetStats from "@/components/AssetStats";
import Sparkline from "@/components/Sparkline";
import TokenMintActions from "@/components/TokenMintActions";
import { SITE_URL } from "@/data/profile";
import { fetchDexUsdCloses } from "@/lib/charts";
import {
  fetchDexToken,
  formatCompactUsd,
  formatPct,
  formatUsd,
  isLikelySolanaMint,
} from "@/lib/syra";

export const revalidate = 60;

type PageProps = {
  params: { mint: string };
};

function truncateMint(mint: string) {
  return `${mint.slice(0, 6)}…${mint.slice(-6)}`;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const mint = params.mint?.trim() ?? "";
  if (!isLikelySolanaMint(mint)) {
    return { title: "DEX token" };
  }
  const out = await fetchDexToken(mint);
  const ticker =
    out.success && out.data.token.symbol && out.data.token.symbol !== "?"
      ? out.data.token.symbol
      : "DEX";
  return {
    title: `${ticker} · Assets`,
    description: `${ticker} Solana DEX token via Syra.`,
    alternates: { canonical: `${SITE_URL}/assets/dex/${mint}` },
  };
}

const DexTokenPage = async ({ params }: PageProps) => {
  const mint = params.mint?.trim() ?? "";
  if (!isLikelySolanaMint(mint)) notFound();

  const [out, closes] = await Promise.all([
    fetchDexToken(mint),
    fetchDexUsdCloses(mint),
  ]);
  if (!out.success) {
    return (
      <main>
        <PageHead title="Token">
          <p className="lede mt-6 max-w-[42ch]">
            Couldn’t load this mint from Syra. It may be new, or the desk is
            briefly down.
          </p>
        </PageHead>
        <div className="shell">
          <PageLinks links={[{ href: "/assets?tab=dex", label: "DEX" }]} />
        </div>
      </main>
    );
  }

  const token = out.data.token;
  const ticker =
    token.symbol && token.symbol !== "?"
      ? token.symbol
      : token.name && token.name !== "?"
        ? token.name
        : truncateMint(mint);

  return (
    <main>
      <PageHead
        title={<span className="break-words">{ticker}</span>}
        art={
          closes.length >= 2 ? (
            <div className="w-[min(86vw,36rem)]">
              <Sparkline
                values={closes}
                label={`${ticker} USD closes, last 7 days`}
              />
            </div>
          ) : null
        }
      >
        {token.name && token.name !== "?" && token.name !== ticker ? (
          <p className="lede mt-5">{token.name}</p>
        ) : null}
        <p className="display title-lg mt-6">
          {formatUsd(token.priceUsd)}
          {token.priceChange24hPct != null ? (
            <span className="ml-4 font-sans text-2xl font-bold tracking-normal">
              {formatPct(token.priceChange24hPct)}
            </span>
          ) : null}
        </p>
        <p className="mt-4">
          {closes.length >= 2
            ? "7-day close"
            : "Chart candles aren’t available for this mint right now."}
        </p>
      </PageHead>

      <div className="shell">
        <AssetStats
          stats={[
            { label: "Price", value: formatUsd(token.priceUsd) },
            { label: "24h", value: formatPct(token.priceChange24hPct) },
            {
              label: "Market cap",
              value: formatCompactUsd(token.marketCapUsd),
            },
            { label: "Liquidity", value: formatCompactUsd(token.liquidityUsd) },
            {
              label: "Volume 24h",
              value: formatCompactUsd(token.volume24hUsd),
            },
            {
              label: "Mint",
              value: <TokenMintActions mint={mint} label={ticker} />,
            },
          ]}
        />

        {token.description ? (
          <p className="mt-14 max-w-[60ch]">{token.description}</p>
        ) : null}

        <PageLinks
          links={[
            { href: "/assets?tab=dex", label: "DEX" },
            { href: "/assets", label: "Invest" },
          ]}
        />
      </div>
    </main>
  );
};

export default DexTokenPage;
