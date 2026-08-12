import type { Metadata } from "next";
import { AsicMinerProfitabilityGuidePage } from "@/features/guides/asic-miner-profitability-guide-page";

export const metadata: Metadata = {
  title: {
    absolute: "ASIC Miner Profitability Guide | Calculate Mining ROI & Profit",
  },
  description:
    "Learn how to calculate ASIC miner profitability, estimate Bitcoin mining profits, reduce electricity costs, and maximize ROI with this complete mining guide.",
  alternates: {
    canonical: "https://www.cryptominehub.in/guides/asic-miner-profitability-guide",
  },
  openGraph: {
    title: "ASIC Miner Profitability Guide | Calculate Mining ROI & Profit",
    description:
      "Learn how to calculate ASIC miner profitability, estimate Bitcoin mining profits, reduce electricity costs, and maximize ROI with this complete mining guide.",
    url: "https://www.cryptominehub.in/guides/asic-miner-profitability-guide",
    siteName: "CryptoMineHub",
    type: "article",
  },
};

export default function Page() {
  return <AsicMinerProfitabilityGuidePage />;
}
