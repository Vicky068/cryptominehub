import type { Metadata } from "next";
import { SellAsicMinerPage } from "@/features/sell-miner/sell-asic-miner-page";

export const metadata: Metadata = {
  title: {
    absolute: "Sell ASIC Miner in India | Sell Used Crypto Mining Machines",
  },
  description:
    "Sell your ASIC miner in India with CryptoMineHub. Get competitive prices for used ASIC miners, Bitcoin mining machines, and crypto mining hardware.",
  alternates: {
    canonical: "https://www.cryptominehub.in/sell-asic-miner-india",
  },
  openGraph: {
    title: "Sell ASIC Miner in India | Sell Used Crypto Mining Machines",
    description:
      "Sell your ASIC miner in India with CryptoMineHub. Get competitive prices for used ASIC miners, Bitcoin mining machines, and crypto mining hardware.",
    url: "https://www.cryptominehub.in/sell-asic-miner-india",
    siteName: "CryptoMineHub",
    type: "website",
  },
};

export default function Page() {
  return <SellAsicMinerPage />;
}
