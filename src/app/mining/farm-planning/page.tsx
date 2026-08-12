import type { Metadata } from "next";
import { FarmPlanningPage } from "@/features/farm-planning/farm-planning-page";

export const metadata: Metadata = {
  title: {
    absolute: "Mining Farm Planning Services in India | CryptoMineHub",
  },
  description:
    "Expert mining farm planning services in India. Get ASIC miner selection, power planning, cooling design, farm layout, ROI guidance, and setup consultation.",
  alternates: {
    canonical: "https://cryptominehub.com/mining/farm-planning",
  },
  openGraph: {
    title: "Mining Farm Planning Services in India | CryptoMineHub",
    description:
      "Expert mining farm planning services in India. Get ASIC miner selection, power planning, cooling design, farm layout, ROI guidance, and setup consultation.",
    url: "https://cryptominehub.com/mining/farm-planning",
    siteName: "CryptoMineHub",
    type: "website",
  },
};

export default function Page() {
  return <FarmPlanningPage />;
}
