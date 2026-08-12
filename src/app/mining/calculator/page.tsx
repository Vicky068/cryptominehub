import { Section } from "@/components/ui/section";
import { MiningCalculatorWidget } from "@/features/mining/mining-calculator-widget";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Mining Profitability Calculator",
  "Estimate ASIC mining revenue, electricity cost, and profit using live network and market data.",
  "/mining/calculator",
);

export default function MiningCalculatorPage() {
  return (
    <div className="min-h-screen bg-slate-50/50">
      <Section className="py-8 sm:py-12 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 sm:mb-12">
            <h1 className="text-3xl font-semibold tracking-tight text-ink-950 sm:text-4xl sm:text-5xl">
              Mining Profitability Calculator
            </h1>
            <p className="mt-3 text-base text-ink-600 sm:mt-4 sm:text-lg">
              Estimate earnings from your hashrate, power draw, and electricity rate using live network difficulty
              and coin prices.
            </p>
          </div>

          <MiningCalculatorWidget />
        </div>
      </Section>
    </div>
  );
}
