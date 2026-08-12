import type { Metadata } from "next";
import { BuyAsicMinersInIndiaPage } from "@/features/guides/buy-asic-miners-in-india-page";

export const metadata: Metadata = {
  title: {
    absolute: "Buy ASIC Miners in India | Complete Buying Guide 2026",
  },
  description:
    "Learn how to buy ASIC miners in India with our complete guide. Compare Bitcoin mining machines, mining hardware, profitability, and choose the best ASIC miner.",
  alternates: {
    canonical: "https://www.cryptominehub.in/guides/buy-asic-miners-in-india",
  },
  openGraph: {
    title: "Buy ASIC Miners in India | Complete Buying Guide 2026",
    description:
      "Learn how to buy ASIC miners in India with our complete guide. Compare Bitcoin mining machines, mining hardware, profitability, and choose the best ASIC miner.",
    url: "https://www.cryptominehub.in/guides/buy-asic-miners-in-india",
    siteName: "CryptoMineHub",
    type: "article",
  },
};

export default function Page() {
  return <BuyAsicMinersInIndiaPage />;
}
