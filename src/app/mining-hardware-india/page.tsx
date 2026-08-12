import type { Metadata } from "next";
import { HydrationBoundary } from "@tanstack/react-query";
import { getPartsListingDehydratedState } from "@/application/marketplace/parts-listing-prefetch";
import { MiningHardwareIndiaPage } from "@/features/hardware/mining-hardware-india-page";

export const revalidate = 60;

export const metadata: Metadata = {
  title: {
    absolute: "Mining Hardware in India | Crypto Mining & ASIC Hardware",
  },
  description:
    "Buy mining hardware in India from CryptoMineHub. Explore crypto mining hardware, ASIC mining hardware, Bitcoin mining machines, accessories, spare parts, and mining equipment.",
  alternates: {
    canonical: "https://www.cryptominehub.in/mining-hardware-india",
  },
  openGraph: {
    title: "Mining Hardware in India | Crypto Mining & ASIC Hardware",
    description:
      "Buy mining hardware in India from CryptoMineHub. Explore crypto mining hardware, ASIC mining hardware, Bitcoin mining machines, accessories, spare parts, and mining equipment.",
    url: "https://www.cryptominehub.in/mining-hardware-india",
    siteName: "CryptoMineHub",
    type: "website",
  },
};

export default async function Page() {
  const dehydratedState = await getPartsListingDehydratedState();

  return (
    <HydrationBoundary state={dehydratedState}>
      <MiningHardwareIndiaPage />
    </HydrationBoundary>
  );
}
