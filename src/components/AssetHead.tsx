import type { ReactNode } from "react";
import Sparkline from "@/components/Sparkline";
import { formatPct, formatUsd } from "@/lib/syra";

/** Ticker, live price and the full-width chart of one asset. */
const AssetHead = ({
  ticker,
  name,
  price,
  change,
  closes,
  label,
  note,
}: {
  ticker: ReactNode;
  name?: string | null;
  price: number | null | undefined;
  change: number | null | undefined;
  closes: number[];
  label: string;
  note: string;
}) => (
  <div className="shell pt-32 md:pt-40">
    <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
      <div className="min-w-0">
        <h1 className="display title-xl break-words">{ticker}</h1>
        {name ? <p className="lede mt-3 text-soft">{name}</p> : null}
      </div>
      <div className="md:text-right">
        <p className="display title-lg tabular-nums">{formatUsd(price)}</p>
        <p className="mt-3 text-soft">
          {change != null ? `${formatPct(change)} in 24h, ` : null}
          {note}
        </p>
      </div>
    </div>
    {closes.length >= 2 ? (
      <div className="mt-6">
        <Sparkline values={closes} label={label} />
      </div>
    ) : null}
  </div>
);

export default AssetHead;
