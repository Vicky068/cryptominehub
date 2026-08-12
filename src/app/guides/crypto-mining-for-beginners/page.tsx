import type { Metadata } from "next";
import { CryptoMiningForBeginnersPage } from "@/features/guides/crypto-mining-for-beginners-page";

export const metadata: Metadata = {
  title: {
    absolute: "Crypto Mining for Beginners | Complete Guide to ASIC Mining",
  },
  description:
    "Learn crypto mining for beginners with our complete guide. Discover ASIC miners, Bitcoin mining, mining hardware, profitability, and how to start mining in India.",
  alternates: {
    canonical: "https://www.cryptominehub.in/guides/crypto-mining-for-beginners",
  },
  openGraph: {
    title: "Crypto Mining for Beginners | Complete Guide to ASIC Mining",
    description:
      "Learn crypto mining for beginners with our complete guide. Discover ASIC miners, Bitcoin mining, mining hardware, profitability, and how to start mining in India.",
    url: "https://www.cryptominehub.in/guides/crypto-mining-for-beginners",
    siteName: "CryptoMineHub",
    type: "article",
  },
};

export default function Page() {
  return <CryptoMiningForBeginnersPage />;
}
