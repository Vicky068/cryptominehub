import type { Metadata } from "next";
import { AsicMinerMaintenancePage } from "@/features/guides/asic-miner-maintenance-page";

export const metadata: Metadata = {
  title: {
    absolute: "ASIC Miner Maintenance Guide | Cleaning, Repair & Care Tips",
  },
  description:
    "Learn how to maintain your ASIC miner with expert cleaning, cooling, troubleshooting, and repair tips to improve mining performance and extend hardware lifespan.",
  alternates: {
    canonical: "https://www.cryptominehub.in/guides/asic-miner-maintenance",
  },
  openGraph: {
    title: "ASIC Miner Maintenance Guide | Cleaning, Repair & Care Tips",
    description:
      "Learn how to maintain your ASIC miner with expert cleaning, cooling, troubleshooting, and repair tips to improve mining performance and extend hardware lifespan.",
    url: "https://www.cryptominehub.in/guides/asic-miner-maintenance",
    siteName: "CryptoMineHub",
    type: "article",
  },
};

export default function Page() {
  return <AsicMinerMaintenancePage />;
}
