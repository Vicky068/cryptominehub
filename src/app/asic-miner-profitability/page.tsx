import type { Metadata } from "next";
import { AsicMinerProfitabilityPage } from "@/features/profitability/asic-miner-profitability-page";

export const metadata: Metadata = {
  title: {
    absolute: "ASIC Miner Profitability | Bitcoin Mining Profit Calculator",
  },
  description:
    "Learn ASIC miner profitability, Bitcoin mining machine profit, ROI factors, electricity costs, and choose the best crypto miner with CryptoMineHub.",
  alternates: {
    canonical: "https://www.cryptominehub.in/asic-miner-profitability",
  },
  openGraph: {
    title: "ASIC Miner Profitability | Bitcoin Mining Profit Calculator",
    description:
      "Learn ASIC miner profitability, Bitcoin mining machine profit, ROI factors, electricity costs, and choose the best crypto miner with CryptoMineHub.",
    url: "https://www.cryptominehub.in/asic-miner-profitability",
    siteName: "CryptoMineHub",
    type: "website",
  },
};

export default function Page() {
  return <AsicMinerProfitabilityPage />;
}
