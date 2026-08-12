import { Section } from "@/components/ui/section";
import { CryptoPricesView } from "@/features/crypto/crypto-prices-view";
import { pageMetadata } from "@/lib/seo";
import { cryptoPriceService } from "@/services/crypto-price-service";

export const metadata = pageMetadata(
  "Live Crypto Prices",
  "Real-time cryptocurrency prices for mining-profitable assets.",
  "/crypto/prices",
);

export const revalidate = 60;

export default async function CryptoPricesPage() {
  const prices = await cryptoPriceService.getMarketPrices();

  return (
    <div className="min-h-screen bg-white">
      <Section className="py-8 sm:py-12 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <CryptoPricesView initialPrices={prices} />
        </div>
      </Section>
    </div>
  );
}
