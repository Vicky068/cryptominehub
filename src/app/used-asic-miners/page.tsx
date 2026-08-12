import type { Metadata } from "next";
import { HydrationBoundary } from "@tanstack/react-query";
import { getUsedMinersListingDehydratedState } from "@/application/marketplace/used-listing-prefetch";
import { UsedAsicMinersPage } from "@/features/used-miners/used-asic-miners-page";

export const revalidate = 60;

export const metadata: Metadata = {
  title: {
    absolute: "Used ASIC Miners in India | Used Crypto Mining Machines | CryptoMineHub",
  },
  description:
    "Buy used ASIC miners in India from CryptoMineHub. Shop tested used crypto mining machines, used Bitcoin mining machines, and refurbished ASIC miners.",
  alternates: {
    canonical: "https://www.cryptominehub.in/used-asic-miners",
  },
  openGraph: {
    title: "Used ASIC Miners in India | Used Crypto Mining Machines | CryptoMineHub",
    description:
      "Buy used ASIC miners in India from CryptoMineHub. Shop tested used crypto mining machines, used Bitcoin mining machines, and refurbished ASIC miners.",
    url: "https://www.cryptominehub.in/used-asic-miners",
    siteName: "CryptoMineHub",
    type: "website",
  },
};

export default async function Page() {
  const dehydratedState = await getUsedMinersListingDehydratedState();

  return (
    <HydrationBoundary state={dehydratedState}>
      <UsedAsicMinersPage />
    </HydrationBoundary>
  );
}
