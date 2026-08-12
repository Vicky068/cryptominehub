import type { LucideIcon } from "lucide-react";
import { Clock, Coins, Landmark, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { CRYPTO_ASSETS } from "@/lib/crypto/assets";
import { formatMarketCap, formatPercentChange, formatUsdPrice } from "@/lib/crypto/format";
import type { CryptoMarketPrice } from "@/types/crypto";

export const DESK_TRADING_STATS = [
  { label: "Supported assets", value: `${CRYPTO_ASSETS.length}+`, icon: Coins },
  { label: "Settlement", value: "1–2 business days", icon: Clock },
  { label: "Fiat currencies", value: "USD, EUR, GBP", icon: Landmark },
  { label: "Verification", value: "ID + bank match", icon: ShieldCheck },
] as const satisfies ReadonlyArray<{ label: string; value: string; icon: LucideIcon }>;

export const DESK_TRADING_STEPS = [
  {
    step: "1",
    title: "Get a live quote",
    description: "Enter fiat amount and pick an asset. Rates refresh from market data every minute.",
  },
  {
    step: "2",
    title: "Submit KYC details",
    description: "Government ID and bank account must be in the same legal name for OTC compliance.",
  },
  {
    step: "3",
    title: "Desk confirmation",
    description: "Our team verifies documents and sends final price, payment, and settlement instructions.",
  },
  {
    step: "4",
    title: "Settlement",
    description: "Bank transfer or agreed payment method. Crypto released or received after verification.",
  },
] as const;

export const DESK_TRADING_FAQ = [
  {
    q: "Is this instant exchange trading?",
    a: "No. CryptoMineHub desk trading is OTC — you submit a request and our team confirms before settlement.",
  },
  {
    q: "Which coins can I buy or sell?",
    a: "BTC, ETH, KAS, LTC, DOGE, SOL, and other mining-relevant assets listed on this page.",
  },
  {
    q: "What is the minimum trade size?",
    a: "Desk quotes typically start from $500 USD equivalent. Larger mining payouts and farm liquidations are welcome.",
  },
  {
    q: "Do you support INR bank transfers?",
    a: "Contact the desk for India settlement options. USD, EUR, and GBP are quoted directly in the form.",
  },
] as const;

type Props = {
  prices: CryptoMarketPrice[];
};

export function CryptoBuySellOverview({ prices }: Props) {
  const bySymbol = new Map(prices.map((p) => [p.symbol, p]));
  const highlights = ["BTC", "KAS", "LTC", "ETH"]
    .map((sym) => bySymbol.get(sym))
    .filter((p): p is CryptoMarketPrice => Boolean(p));

  return (
    <>
      <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {DESK_TRADING_STATS.map(({ label, value, icon: Icon }) => (
          <Card key={label} className="flex items-center gap-4 p-5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-ink-500">{label}</p>
              <p className="mt-0.5 text-sm font-semibold text-ink-950">{value}</p>
            </div>
          </Card>
        ))}
      </div>

      {highlights.length > 0 && (
        <div className="mb-10">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold text-ink-950 sm:text-2xl">Live desk rates</h2>
              <p className="mt-1 text-sm text-ink-600">Indicative prices — final quote confirmed by our OTC desk.</p>
            </div>
            <Link href="/crypto/prices" className="text-sm font-semibold text-brand-600 hover:underline">
              View all prices →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((price) => (
              <Card key={price.id} className="p-5">
                <div className="flex items-center gap-3">
                  {price.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={price.image} alt="" className="h-9 w-9 rounded-full" />
                  ) : (
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-xs font-bold">
                      {price.symbol[0]}
                    </span>
                  )}
                  <div>
                    <p className="font-semibold text-ink-950">{price.name}</p>
                    <p className="text-xs text-ink-500">{price.symbol}</p>
                  </div>
                </div>
                <p className="mt-4 text-2xl font-bold text-ink-950">{formatUsdPrice(price.priceUsd)}</p>
                <p
                  className={`mt-1 text-sm font-semibold ${
                    (price.change24hPercent ?? 0) >= 0 ? "text-profit-600" : "text-red-600"
                  }`}
                >
                  {formatPercentChange(price.change24hPercent)} (24h)
                </p>
                <div className="mt-4 flex gap-2">
                  <Link
                    href={`/crypto/buy-sell?symbol=${price.symbol}&mode=buy`}
                    className="rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700"
                  >
                    Buy
                  </Link>
                  <Link
                    href={`/crypto/buy-sell?symbol=${price.symbol}&mode=sell`}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-ink-700 hover:bg-slate-50"
                  >
                    Sell
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {prices.length > 0 && (
        <Card className="mb-10 overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <h2 className="text-lg font-semibold text-ink-950">All supported assets</h2>
            <p className="mt-1 text-sm text-ink-600">Mining-focused coins available for OTC buy & sell requests.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-slate-100 text-xs uppercase tracking-wider text-ink-500">
                <tr>
                  <th className="px-5 py-3 font-bold">Asset</th>
                  <th className="px-5 py-3 text-right font-bold">Price (USD)</th>
                  <th className="px-5 py-3 text-right font-bold">24h</th>
                  <th className="hidden px-5 py-3 text-right font-bold md:table-cell">Market cap</th>
                  <th className="px-5 py-3 text-right font-bold">Trade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {prices.map((price) => (
                  <tr key={price.id} className="hover:bg-slate-50/80">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        {price.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={price.image} alt="" className="h-7 w-7 rounded-full" />
                        ) : (
                          <span className="grid h-7 w-7 place-items-center rounded-full bg-slate-100 text-[10px] font-bold">
                            {price.symbol[0]}
                          </span>
                        )}
                        <span className="font-semibold text-ink-950">{price.name}</span>
                        <span className="text-ink-400">{price.symbol}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-right font-medium text-ink-950">
                      {formatUsdPrice(price.priceUsd)}
                    </td>
                    <td
                      className={`px-5 py-3 text-right font-semibold ${
                        (price.change24hPercent ?? 0) >= 0 ? "text-profit-600" : "text-red-600"
                      }`}
                    >
                      {formatPercentChange(price.change24hPercent)}
                    </td>
                    <td className="hidden px-5 py-3 text-right text-ink-500 md:table-cell">
                      {price.marketCapUsd != null ? formatMarketCap(price.marketCapUsd) : "—"}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <Link
                        href={`/crypto/buy-sell?symbol=${price.symbol}&mode=buy`}
                        className="font-semibold text-brand-600 hover:underline"
                      >
                        Quote
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      <div className="mb-10 grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-ink-950">How desk trading works</h2>
          <ol className="mt-5 space-y-4">
            {DESK_TRADING_STEPS.map((item) => (
              <li key={item.step} className="flex gap-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
                  {item.step}
                </span>
                <div>
                  <p className="font-semibold text-ink-950">{item.title}</p>
                  <p className="mt-1 text-sm leading-6 text-ink-600">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold text-ink-950">Common questions</h2>
          <dl className="mt-5 space-y-5">
            {DESK_TRADING_FAQ.map((item) => (
              <div key={item.q}>
                <dt className="font-semibold text-ink-950">{item.q}</dt>
                <dd className="mt-1 text-sm leading-6 text-ink-600">{item.a}</dd>
              </div>
            ))}
          </dl>
        </Card>
      </div>
    </>
  );
}
