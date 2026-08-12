import type { Metadata } from "next";
import { AsicMinerCoolingGuidePage } from "@/features/guides/asic-miner-cooling-guide-page";

export const metadata: Metadata = {
  title: {
    absolute: "ASIC Miner Cooling Guide | Prevent Overheating & Improve Performance",
  },
  description:
    "Learn the best ASIC miner cooling methods, prevent overheating, improve Bitcoin mining machine performance, and extend the life of your mining hardware.",
  alternates: {
    canonical: "https://www.cryptominehub.in/guides/asic-miner-cooling-guide",
  },
  openGraph: {
    title: "ASIC Miner Cooling Guide | Prevent Overheating & Improve Performance",
    description:
      "Learn the best ASIC miner cooling methods, prevent overheating, improve Bitcoin mining machine performance, and extend the life of your mining hardware.",
    url: "https://www.cryptominehub.in/guides/asic-miner-cooling-guide",
    siteName: "CryptoMineHub",
    type: "article",
  },
};

export default function Page() {
  return <AsicMinerCoolingGuidePage />;
}
