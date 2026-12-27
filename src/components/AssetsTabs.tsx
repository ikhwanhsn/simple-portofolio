"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Fins from "@/components/Fins";
import {
  fetchInvestSummaries,
  formatPct,
  formatUsd,
  type DeskToken,
  type InvestSummary,
} from "@/lib/syra";

const tabs = [
  { id: "invest", label: "Invest" },
  { id: "dex", label: "DEX" },
] as const;

type TabId = (typeof tabs)[number]["id"];

function parseTab(raw: string | null): TabId {
  return raw === "dex" ? "dex" : "invest";
}

function dexLabel(token: DeskToken & { pair?: string }) {
  if (token.pair?.trim()) return token.pair.trim();
  const symbol = token.symbol?.trim();
  if (symbol && symbol !== "?") return `${symbol}/SOL`;
  const name = token.name?.trim();
  if (name && name !== "?") return `${name}/SOL`;
  return `${token.mint.slice(0, 4)}…${token.mint.slice(-4)}`;
}

const AssetsTabs = ({ charts }: { charts: Record<string, number[]> }) => {
  const baseId = useId();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const active = parseTab(searchParams.get("tab"));

  const [investRows, setInvestRows] = useState<InvestSummary[] | null>(null);
  const [investError, setInvestError] = useState<string | null>(null);
  const [dexTokens, setDexTokens] = useState<Array<
    DeskToken & {
      pair?: string;
      quoteSymbol?: string;
    }
  > | null>(null);
  const [dexError, setDexError] = useState<string | null>(null);
  const [dexLoading, setDexLoading] = useState(false);

  const loadInvest = useCallback(async () => {
    setInvestError(null);
    const out = await fetchInvestSummaries();
    if (!out.success) {
      setInvestRows(null);
      setInvestError("Couldn’t load prices from Syra.");
      return;
    }
    const anyPrice = out.rows.some((row) => row.priceUsd != null);
    setInvestRows(out.rows);
    setInvestError(
      anyPrice ? null : "Prices from Syra are delayed. Tickers still open.",
    );
  }, []);

  const loadDex = useCallback(async () => {
    setDexLoading(true);
    setDexError(null);
    try {
      const res = await fetch("/api/meteora/portfolio", {
        headers: { Accept: "application/json" },
      });
      const body = (await res.json().catch(() => null)) as
        | {
            success: true;
            data: {
              tokens: Array<
                DeskToken & {
                  pair?: string;
                  quoteSymbol?: string;
                }
              >;
            };
          }
        | { success: false; error?: string }
        | null;
      if (!body || !body.success) {
        setDexTokens(null);
        setDexError("Couldn’t load Meteora positions.");
        return;
      }
      setDexTokens(body.data.tokens ?? []);
    } catch {
      setDexTokens(null);
      setDexError("Couldn’t load Meteora positions.");
    } finally {
      setDexLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadInvest();
  }, [loadInvest]);

  useEffect(() => {
    if (active === "dex" && dexTokens == null && !dexLoading && !dexError) {
      void loadDex();
    }
  }, [active, dexError, dexLoading, dexTokens, loadDex]);

  const setTab = (id: TabId) => {
    const params = new URLSearchParams(searchParams.toString());
    if (id === "invest") params.delete("tab");
    else params.set("tab", id);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  return (
    <section className="mt-14 md:mt-20">
      <div className="flex gap-8" role="tablist" aria-label="Asset sections">
        {tabs.map((tab) => {
          const selected = active === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`${baseId}-${tab.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              onClick={() => setTab(tab.id)}
              className={`title-md hover-hot font-medium ${selected ? "" : "text-soft"}`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-${active}`}
        className="mt-6 min-h-[34rem]"
      >
        {active === "invest" ? (
          investRows == null && investError ? (
            <p className="text-soft">
              {investError}{" "}
              <button
                type="button"
                onClick={() => void loadInvest()}
                className="link font-medium text-text"
              >
                Retry
              </button>
            </p>
          ) : investRows == null ? (
            <p className="text-soft">Loading prices…</p>
          ) : (
            <>
              {investError ? (
                <p className="mb-4 text-soft">
                  {investError}{" "}
                  <button
                    type="button"
                    onClick={() => void loadInvest()}
                    className="link font-medium text-text"
                  >
                    Retry
                  </button>
                </p>
              ) : null}
              <ul className="rows">
                {investRows.map((row) => (
                  <li key={row.id}>
                    <Link
                      href={`/assets/invest/${row.id}`}
                      className="grid grid-cols-2 items-end gap-x-8 gap-y-6 py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,1fr)]"
                    >
                      <span>
                        <span className="display title-lg hover-hot block">
                          {row.ticker}
                        </span>
                        <span className="mt-2 block text-soft">{row.name}</span>
                      </span>
                      {charts[row.id]?.length >= 2 ? (
                        <Fins
                          values={charts[row.id]}
                          last
                          className="order-3 col-span-2 h-24 md:order-none md:col-span-1 md:h-32"
                        />
                      ) : (
                        <span className="hidden md:block" />
                      )}
                      <span className="text-right tabular-nums">
                        <span className="title-md block font-medium">
                          {formatUsd(row.priceUsd)}
                        </span>
                        {row.priceChange24hPct != null ? (
                          <span className="mt-2 block text-soft">
                            {formatPct(row.priceChange24hPct)}
                          </span>
                        ) : null}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )
        ) : dexError ? (
          <p className="text-soft">
            {dexError}{" "}
            <button
              type="button"
              onClick={() => {
                setDexError(null);
                void loadDex();
              }}
              className="link font-medium text-text"
            >
              Retry
            </button>
          </p>
        ) : dexLoading || dexTokens == null ? (
          <p className="text-soft">Loading tokens…</p>
        ) : dexTokens.length === 0 ? (
          <p className="text-soft">No open Meteora DLMM positions right now.</p>
        ) : (
          <ul className="rows">
            {dexTokens.map((token, index) => (
              <li key={`${token.mint}-${index}`}>
                <Link
                  href={`/assets/dex/${token.mint}`}
                  className="flex items-baseline justify-between gap-4 py-[1.05rem]"
                >
                  <span>
                    <span className="title-md hover-hot font-medium">
                      {dexLabel(token)}
                    </span>
                  </span>
                  <span className="shrink-0 text-right title-md font-medium tabular-nums">
                    {formatUsd(token.priceUsd)}
                    {token.priceChange24hPct != null ? (
                      <span className="ml-3 font-normal text-soft">
                        {formatPct(token.priceChange24hPct)}
                      </span>
                    ) : null}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

export default AssetsTabs;
