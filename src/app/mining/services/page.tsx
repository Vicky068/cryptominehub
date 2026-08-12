import type { Metadata } from "next";
import { MiningServicesPage } from "@/features/mining/mining-services-page";

export const metadata: Metadata = {
  title: {
    absolute: "Professional Crypto Mining Services | ASIC Mining Solutions India",
  },
  description:
    "Explore CryptoMineHub's professional crypto mining services, including ASIC miner hosting, repair, logistics, mining farm planning, ROI consultation, and managed mining solutions.",
  alternates: {
    canonical: "https://cryptominehub.com/mining/services",
  },
  openGraph: {
    title: "Professional Crypto Mining Services | ASIC Mining Solutions India",
    description:
      "Explore CryptoMineHub's professional crypto mining services, including ASIC miner hosting, repair, logistics, mining farm planning, ROI consultation, and managed mining solutions.",
    url: "https://cryptominehub.com/mining/services",
    siteName: "CryptoMineHub",
    type: "website",
  },
};

export default function Page() {
  return <MiningServicesPage />;
}
