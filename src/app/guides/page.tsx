import type { Metadata } from "next";
import { GuidesPage } from "@/features/guides/guides-page";

export const metadata: Metadata = {
  title: {
    absolute: "Crypto Mining Guides | ASIC Miners, Bitcoin Mining & Hardware",
  },
  description:
    "Explore CryptoMineHub's expert crypto mining guides covering ASIC miners, Bitcoin mining, mining hardware, profitability, cooling, repair, and buying tips.",
  alternates: {
    canonical: "https://www.cryptominehub.in/guides",
  },
  openGraph: {
    title: "Crypto Mining Guides | ASIC Miners, Bitcoin Mining & Hardware",
    description:
      "Explore CryptoMineHub's expert crypto mining guides covering ASIC miners, Bitcoin mining, mining hardware, profitability, cooling, repair, and buying tips.",
    url: "https://www.cryptominehub.in/guides",
    siteName: "CryptoMineHub",
    type: "website",
  },
};

export default function Page() {
  return <GuidesPage />;
}
