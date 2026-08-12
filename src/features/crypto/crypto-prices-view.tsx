"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowDown, ArrowUp, RefreshCw, Search } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatMarketCap, formatPercentChange, formatUsdPrice } from "@/lib/crypto/format";
import type { CryptoMarketPrice } from "@/types/crypto";

type Props = {
  initialPrices: CryptoMarketPrice[];
};

export function CryptoPricesView({ initialPrices }: Props) {
  const [prices, setPrices] = useState(initialPrices);
  const [search, setSearch] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return prices;
    return prices.filter(
      (p) => p.name.toLowerCase().includes(q) || p.symbol.toLowerCase().includes(q),
    );
  }, [prices, search]);

  async function refresh() {
    setRefreshing(true);
    try {
      const res = await fetch("/api/crypto/prices");
      const json = await res.json();
      if (json.success && json.data?.length) {
        setPrices(json.data);
      }
    } finally {
      setRefreshing(false);
    }
  }

  const topThree = prices.slice(0, 3);

  return (
    <>
      <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:gap-6 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-ink-950 sm:text-4xl sm:text-5xl">Live Crypto Prices</h1>
          <p className="mt-3 text-base text-ink-600 sm:mt-4 sm:text-lg">
            Real-time market data for mining-profitable assets. Updated every minute.
          </p>
        </div>
        <div className="flex w-full flex-col gap-2 sm:max-w-sm sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
            <input
              type="text"
              placeholder="Search assets..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button type="button" variant="secondary" onClick={refresh} disabled={refreshing} className="shrink-0">
            <RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </div>
      </div>

      {prices.length === 0 ? (
        <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Market data is temporarily unavailable. Try refreshing in a moment.
        </p>
      ) : (
        <>
          <div className="mb-8 grid gap-4 sm:mb-10 sm:gap-6 lg:grid-cols-3">
            {topThree.map((p) => (
              <PriceHighlightCard key={p.id} price={p} />
            ))}
          </div>

          {/* Mobile / tablet card list */}
          <div className="space-y-3 lg:hidden">
            {filtered.map((p) => (
              <MobilePriceRow key={p.id} price={p} />
            ))}
          </div>

          <div className="hidden overflow-hidden rounded-2xl border border-slate-200 shadow-soft lg:block">
            <table className="w-full text-left">
              <thead className="border-b border-slate-200 bg-slate-50">
                <tr>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-ink-500">Asset</th>
                  <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-ink-500">Price</th>
                  <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-ink-500">24h</th>
                  <th className="hidden px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-ink-500 md:table-cell">
                    Market cap
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-ink-500">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((p) => (
                  <tr key={p.id} className="transition hover:bg-slate-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {p.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={p.image} alt="" className="h-8 w-8 rounded-full" />
                        ) : (
                          <span className="grid h-8 w-8 place-items-center rounded-full bg-slate-100 text-xs font-bold">
                            {p.symbol[0]}
                          </span>
                        )}
                        <div>
                          <span className="font-bold text-ink-950">{p.name}</span>
                          <span className="ml-2 text-xs font-medium text-ink-400">{p.symbol}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right font-semibold text-ink-950">{formatUsdPrice(p.priceUsd)}</td>
                    <td className="px-6 py-4 text-right">
                      <ChangeBadge value={p.change24hPercent} />
                    </td>
                    <td className="hidden px-6 py-4 text-right text-ink-500 md:table-cell">
                      {p.marketCapUsd != null ? formatMarketCap(p.marketCapUsd) : "—"}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link
                        href={`/crypto/buy-sell?symbol=${p.symbol}&mode=buy`}
                        className="text-sm font-bold text-brand-600 hover:text-brand-700"
                      >
                        Trade
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </>
  );
}

function MobilePriceRow({ price }: { price: CryptoMarketPrice }) {
  return (
    <Card className="flex items-center justify-between gap-3 p-4 sm:p-5">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        {price.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={price.image} alt="" className="h-9 w-9 shrink-0 rounded-full sm:h-10 sm:w-10" />
        ) : (
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-slate-100 text-xs font-bold sm:h-10 sm:w-10">
            {price.symbol[0]}
          </span>
        )}
        <div className="min-w-0">
          <p className="truncate font-semibold text-ink-950">{price.name}</p>
          <p className="text-xs text-ink-500">{price.symbol}</p>
        </div>
      </div>
      <div className="shrink-0 text-right">
        <p className="font-semibold text-ink-950">{formatUsdPrice(price.priceUsd)}</p>
        <ChangeBadge value={price.change24hPercent} />
        <Link
          href={`/crypto/buy-sell?symbol=${price.symbol}&mode=buy`}
          className="mt-1 inline-block text-xs font-bold text-brand-600"
        >
          Trade
        </Link>
      </div>
    </Card>
  );
}

function PriceHighlightCard({ price }: { price: CryptoMarketPrice }) {
  return (
    <Card className="industrial-surface p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {price.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={price.image} alt="" className="h-10 w-10 rounded-full" />
          ) : (
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-white font-bold text-ink-950 shadow-sm">
              {price.symbol[0]}
            </div>
          )}
          <div>
            <p className="text-sm font-semibold text-ink-950">{price.name}</p>
            <p className="text-xs text-ink-500">{price.symbol}</p>
          </div>
        </div>
        <ChangeBadge value={price.change24hPercent} showIcon />
      </div>
      <div className="mt-6">
        <p className="text-2xl font-bold text-ink-950">{formatUsdPrice(price.priceUsd)}</p>
        <p className="mt-1 text-sm text-ink-500">
          Market cap: {price.marketCapUsd != null ? formatMarketCap(price.marketCapUsd) : "—"}
        </p>
      </div>
    </Card>
  );
}

function ChangeBadge({ value, showIcon }: { value: number | null; showIcon?: boolean }) {
  const up = (value ?? 0) >= 0;
  const label = formatPercentChange(value);

  return (
    <span className={`inline-flex items-center gap-1 text-sm font-bold ${up ? "text-profit-600" : "text-red-600"}`}>
      {showIcon && (up ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />)}
      {label}
    </span>
  );
}
