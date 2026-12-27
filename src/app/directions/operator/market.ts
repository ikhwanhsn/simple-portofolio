import { INVEST_ASSETS, fetchInvestOhlc, fetchInvestSummaries, type OhlcRow } from "@/lib/syra";

export type Market = {
  id: string;
  ticker: string;
  name: string;
  price: number | null;
  change: number | null;
  rows: OhlcRow[];
};

/** Spot and 30 days of four-hour candles, both from the Syra API. */
export async function getMarkets(): Promise<Market[]> {
  const [spot, ...series] = await Promise.all([
    fetchInvestSummaries(),
    ...INVEST_ASSETS.map((asset) => fetchInvestOhlc(asset.id)),
  ]);
  return INVEST_ASSETS.map((asset, i) => {
    const row = spot.success ? spot.rows.find((r) => r.id === asset.id) : undefined;
    const ohlc = series[i];
    return {
      id: asset.id,
      ticker: asset.ticker,
      name: asset.name,
      price: row?.priceUsd ?? null,
      change: row?.priceChange24hPct ?? null,
      rows: ohlc.success && Array.isArray(ohlc.data.ohlc) ? ohlc.data.ohlc : [],
    };
  });
}
