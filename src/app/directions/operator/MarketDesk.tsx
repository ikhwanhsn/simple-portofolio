"use client";

import { useMemo, useRef, useState } from "react";
import { formatPct, formatUsd } from "@/lib/syra";
import type { Market } from "./market";
import s from "./operator.module.css";

const W = 1200;
const H = 420;
const day = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
const stamp = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "UTC",
});

const MarketDesk = ({ markets }: { markets: Market[] }) => {
  const [active, setActive] = useState(Math.max(0, markets.findIndex((m) => m.id === "solana")));
  const [at, setAt] = useState<number | null>(null);
  const plot = useRef<SVGSVGElement>(null);
  const market = markets[active];
  const { rows } = market;

  const chart = useMemo(() => {
    if (rows.length < 2) return null;
    const high = Math.max(...rows.map((r) => r[2]));
    const low = Math.min(...rows.map((r) => r[3]));
    const pad = (high - low) * 0.06;
    const y = (v: number) => H - ((v - low + pad) / (high - low + pad * 2)) * H;
    const step = W / rows.length;
    const candle = (up: boolean) => {
      let wick = "";
      let body = "";
      rows.forEach(([, o, h, l, c], i) => {
        if (c >= o !== up) return;
        const x = (i + 0.5) * step;
        wick += `M${x.toFixed(1)} ${y(h).toFixed(1)}V${y(l).toFixed(1)}`;
        const top = y(Math.max(o, c));
        const size = Math.max(1, Math.abs(y(o) - y(c)));
        body += `M${(x - step * 0.34).toFixed(1)} ${top.toFixed(1)}h${(step * 0.68).toFixed(1)}v${size.toFixed(1)}h-${(step * 0.68).toFixed(1)}z`;
      });
      return { wick, body };
    };
    const levels = [0.12, 0.5, 0.88].map((f) => {
      const v = high - (high - low) * f;
      return { v, top: (y(v) / H) * 100 };
    });
    const days = [0.08, 0.36, 0.64, 0.92].map((f) => rows[Math.floor(f * (rows.length - 1))][0]);
    return { up: candle(true), down: candle(false), levels, days, step, y, high, low };
  }, [rows]);

  const row = at === null ? null : rows[at];
  const shown = row ? row[4] : market.price ?? rows.at(-1)?.[4] ?? null;

  const point = (clientX: number) => {
    const box = plot.current?.getBoundingClientRect();
    if (!box || !rows.length) return;
    const f = (clientX - box.left) / box.width;
    setAt(Math.min(rows.length - 1, Math.max(0, Math.floor(f * rows.length))));
  };

  return (
    <div className={s.desk}>
      <div className={s.tickers} role="group" aria-label="Market">
        {markets.map((m, i) => (
          <button
            key={m.id}
            type="button"
            aria-pressed={i === active}
            onClick={() => {
              setActive(i);
              setAt(null);
            }}
          >
            <span>{m.name}</span>
            <strong>{formatUsd(m.price)}</strong>
            <em data-dir={(m.change ?? 0) < 0 ? "down" : "up"}>{formatPct(m.change)}</em>
          </button>
        ))}
      </div>
      <div className={s.readout} aria-live="off">
        <p className={s.big}>{formatUsd(shown)}</p>
        <p>{row ? `${stamp.format(row[0])} UTC` : `${market.ticker} / USD, last price`}</p>
      </div>
      {chart ? (
        <div className={s.plot}>
          <div className={s.field}>
          <svg
            ref={plot}
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="none"
            role="img"
            aria-label={`${market.name}, 30 days of four-hour candles, from ${formatUsd(chart.low)} to ${formatUsd(chart.high)}`}
            onPointerMove={(event) => point(event.clientX)}
            onPointerDown={(event) => point(event.clientX)}
            onPointerLeave={() => setAt(null)}
          >
            {chart.levels.map((level) => (
              <line key={level.v} x1="0" x2={W} y1={chart.y(level.v)} y2={chart.y(level.v)} className={s.rule} />
            ))}
            <g key={market.id} className={s.candles}>
              <path d={chart.down.wick} className={s.downWick} />
              <path d={chart.down.body} className={s.downBody} />
              <path d={chart.up.wick} className={s.upWick} />
              <path d={chart.up.body} className={s.upBody} />
            </g>
            {row && at !== null ? (
              <g className={s.cross}>
                <line x1={(at + 0.5) * chart.step} x2={(at + 0.5) * chart.step} y1="0" y2={H} />
                <line x1="0" x2={W} y1={chart.y(row[4])} y2={chart.y(row[4])} />
              </g>
            ) : null}
          </svg>
          {chart.levels.map((level) => (
            <span key={level.v} className={s.level} style={{ top: `${level.top}%` }}>
              {formatUsd(level.v)}
            </span>
          ))}
          </div>
          <div className={s.days}>
            {chart.days.map((t) => (
              <span key={t}>{day.format(t)}</span>
            ))}
          </div>
        </div>
      ) : (
        <p className={s.quiet}>Syra did not return candles for this market. Try again in a minute.</p>
      )}
    </div>
  );
};

export default MarketDesk;
