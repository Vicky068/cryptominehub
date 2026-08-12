import type { Metadata } from "next";
import { RoiConsultationPage } from "@/features/roi-consultation/roi-consultation-page";

export const metadata: Metadata = {
  title: {
    absolute: "ROI Consultation Services for ASIC Mining | CryptoMineHub India",
  },
  description:
    "Get expert ROI consultation for ASIC miners, Bitcoin mining machines, and crypto mining farms. Plan your investment with personalized profitability analysis and mining consultation.",
  alternates: {
    canonical: "https://cryptominehub.com/mining/roi-consultation",
  },
  openGraph: {
    title: "ROI Consultation Services for ASIC Mining | CryptoMineHub India",
    description:
      "Get expert ROI consultation for ASIC miners, Bitcoin mining machines, and crypto mining farms. Plan your investment with personalized profitability analysis and mining consultation.",
    url: "https://cryptominehub.com/mining/roi-consultation",
    siteName: "CryptoMineHub",
    type: "website",
  },
};

export default function Page() {
  return <RoiConsultationPage />;
}
