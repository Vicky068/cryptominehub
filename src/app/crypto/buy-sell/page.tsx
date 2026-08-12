import { Suspense } from "react";
import { Section } from "@/components/ui/section";
import { CryptoBuySellOverview } from "@/features/crypto/crypto-buy-sell-overview";
import { CryptoTradeWidget } from "@/features/crypto/crypto-trade-widget";
import { pageMetadata } from "@/lib/seo";
import { cryptoPriceService } from "@/services/crypto-price-service";

export const metadata = pageMetadata(
  "Buy & Sell Crypto",
  "OTC buy and sell quotes for BTC, KAS, LTC, and other mining assets with live market rates.",
  "/crypto/buy-sell",
);

export const revalidate = 60;

export default async function CryptoBuySellPage() {
  const prices = await cryptoPriceService.getMarketPrices();

  return (
    <div className="min-h-screen bg-slate-50/50">
      <Section className="py-10 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center lg:mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">OTC desk</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink-950 sm:text-4xl lg:text-5xl">
              Buy & Sell Crypto
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base text-ink-600 sm:text-lg">
              Convert mining payouts and treasury holdings with live market rates. Submit a desk quote — our team
              verifies ID and bank details before settlement.
            </p>
          </div>

          <CryptoBuySellOverview prices={prices} />

          <div className="mb-4">
            <h2 className="text-xl font-semibold text-ink-950 sm:text-2xl">Request a quote</h2>
            <p className="mt-1 text-sm text-ink-600">
              Choose buy or sell, enter an amount, and submit your contact & KYC details.
            </p>
          </div>

          <Suspense fallback={<p className="text-center text-sm text-ink-500">Loading trade form…</p>}>
            <CryptoTradeWidget initialPrices={prices} />
          </Suspense>
        </div>
      </Section>
    </div>
  );
}
