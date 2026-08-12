import type { Metadata } from "next";
import { ImportAsicMinersIndiaPage } from "@/features/guides/import-asic-miners-india-page";

export const metadata: Metadata = {
  title: {
    absolute: "Import ASIC Miners India | Complete Import Guide 2026",
  },
  description:
    "Learn how to import ASIC miners to India, including customs, shipping, documentation, setup, ROI, and expert tips for buying Bitcoin mining machines.",
  alternates: {
    canonical: "https://www.cryptominehub.in/guides/import-asic-miners-india",
  },
  openGraph: {
    title: "Import ASIC Miners India | Complete Import Guide 2026",
    description:
      "Learn how to import ASIC miners to India, including customs, shipping, documentation, setup, ROI, and expert tips for buying Bitcoin mining machines.",
    url: "https://www.cryptominehub.in/guides/import-asic-miners-india",
    siteName: "CryptoMineHub",
    type: "article",
  },
};

export default function Page() {
  return <ImportAsicMinersIndiaPage />;
}
