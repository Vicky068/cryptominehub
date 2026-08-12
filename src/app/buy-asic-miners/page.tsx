import type { Metadata } from "next";
import { HydrationBoundary } from "@tanstack/react-query";
import { getMinersListingDehydratedState } from "@/application/marketplace/miners-listing-prefetch";
import { BuyAsicMinersPage } from "@/features/miners/buy-asic-miners-page";

export const revalidate = 60;

export const metadata: Metadata = {
  title: {
    absolute: "Buy ASIC Miners in India | Bitcoin & Crypto Miner Machines | CryptoMineHub",
  },
  description:
    "Buy ASIC miners in India from CryptoMineHub. Shop genuine Bitcoin mining machines, crypto miner machines, and ASIC mining hardware with Pan India delivery.",
  alternates: {
    canonical: "https://www.cryptominehub.in/buy-asic-miners",
  },
  openGraph: {
    title: "Buy ASIC Miners in India | Bitcoin & Crypto Miner Machines | CryptoMineHub",
    description:
      "Buy ASIC miners in India from CryptoMineHub. Shop genuine Bitcoin mining machines, crypto miner machines, and ASIC mining hardware with Pan India delivery.",
    url: "https://www.cryptominehub.in/buy-asic-miners",
    siteName: "CryptoMineHub",
    type: "website",
  },
};

export default async function Page() {
  const dehydratedState = await getMinersListingDehydratedState();

  return (
    <HydrationBoundary state={dehydratedState}>
      <BuyAsicMinersPage />
    </HydrationBoundary>
  );
}
