import type { Metadata } from "next";
import { CoolingNoisePage } from "@/features/cooling/cooling-noise-page";

export const metadata: Metadata = {
  title: {
    absolute: "ASIC Miner Cooling & Noise Reduction Solutions | CryptoMineHub",
  },
  description:
    "Learn how to reduce ASIC miner noise and improve cooling. Explore ventilation, cooling accessories, mining hardware, and expert support from CryptoMineHub.",
  alternates: {
    canonical: "https://www.cryptominehub.in/asic-miner-cooling-noise",
  },
  openGraph: {
    title: "ASIC Miner Cooling & Noise Reduction Solutions | CryptoMineHub",
    description:
      "Learn how to reduce ASIC miner noise and improve cooling. Explore ventilation, cooling accessories, mining hardware, and expert support from CryptoMineHub.",
    url: "https://www.cryptominehub.in/asic-miner-cooling-noise",
    siteName: "CryptoMineHub",
    type: "website",
  },
};

export default function Page() {
  return <CoolingNoisePage />;
}
