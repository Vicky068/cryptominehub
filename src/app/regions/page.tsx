import type { Metadata } from "next";
import { RegionsPage } from "@/features/regions/regions-page";

export const metadata: Metadata = {
  title: {
    absolute: "Crypto Mining Services Across South Asia | CryptoMineHub",
  },
  description:
    "CryptoMineHub provides ASIC miners, Bitcoin mining machines, crypto mining hardware, mining farm planning, and repair services across India, Nepal, Bhutan, Bangladesh, and Sri Lanka.",
  alternates: {
    canonical: "https://cryptominehub.com/regions",
  },
  openGraph: {
    title: "Crypto Mining Services Across South Asia | CryptoMineHub",
    description:
      "CryptoMineHub provides ASIC miners, Bitcoin mining machines, crypto mining hardware, mining farm planning, and repair services across India, Nepal, Bhutan, Bangladesh, and Sri Lanka.",
    url: "https://cryptominehub.com/regions",
    siteName: "CryptoMineHub",
    type: "website",
  },
};

export default function Page() {
  return <RegionsPage />;
}
