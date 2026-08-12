import type { Metadata } from "next";
import { MiningPowerSupplyGuidePage } from "@/features/guides/mining-power-supply-guide-page";

export const metadata: Metadata = {
  title: {
    absolute: "Mining Power Supply Guide | Choose the Right ASIC Miner PSU",
  },
  description:
    "Learn how to choose the best mining power supply for ASIC miners. Understand PSU efficiency, electricity usage, power planning, and mining setup tips.",
  alternates: {
    canonical: "https://www.cryptominehub.in/guides/mining-power-supply-guide",
  },
  openGraph: {
    title: "Mining Power Supply Guide | Choose the Right ASIC Miner PSU",
    description:
      "Learn how to choose the best mining power supply for ASIC miners. Understand PSU efficiency, electricity usage, power planning, and mining setup tips.",
    url: "https://www.cryptominehub.in/guides/mining-power-supply-guide",
    siteName: "CryptoMineHub",
    type: "article",
  },
};

export default function Page() {
  return <MiningPowerSupplyGuidePage />;
}
