import type { Metadata } from "next";
import { MiningFarmCostIndiaPage } from "@/features/guides/mining-farm-cost-india-page";

export const metadata: Metadata = {
  title: {
    absolute: "Mining Farm Cost in India | Crypto Mining Setup Guide 2026",
  },
  description:
    "Learn the complete mining farm cost in India, including ASIC miners, electricity, cooling, infrastructure, ROI, and setup tips for profitable crypto mining.",
  alternates: {
    canonical: "https://www.cryptominehub.in/guides/mining-farm-cost-india",
  },
  openGraph: {
    title: "Mining Farm Cost in India | Crypto Mining Setup Guide 2026",
    description:
      "Learn the complete mining farm cost in India, including ASIC miners, electricity, cooling, infrastructure, ROI, and setup tips for profitable crypto mining.",
    url: "https://www.cryptominehub.in/guides/mining-farm-cost-india",
    siteName: "CryptoMineHub",
    type: "article",
  },
};

export default function Page() {
  return <MiningFarmCostIndiaPage />;
}
