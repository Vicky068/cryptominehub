import type { Metadata } from "next";
import { HydrationBoundary } from "@tanstack/react-query";
import { getHomepageDehydratedState } from "@/application/marketplace/homepage-prefetch";
import { HomePage } from "@/features/home/home-page";

export const revalidate = 60;

export const metadata: Metadata = {
  title: {
    absolute: "Buy ASIC Miner in India | New & Used ASIC Miners | CryptoMineHub",
  },
  description:
    "Buy ASIC Miner in India with CryptoMineHub. Explore new & used ASIC miners, Bitcoin miners, crypto mining machines, Antminer, WhatsMiner & genuine crypto mining hardware with delivery across India.",
  alternates: {
    canonical: "https://www.cryptominehub.in/",
  },
  openGraph: {
    title: "Buy ASIC Miner in India | New & Used ASIC Miners | CryptoMineHub",
    description:
      "Buy ASIC Miner in India with CryptoMineHub. Explore new & used ASIC miners, Bitcoin miners, crypto mining machines, Antminer, WhatsMiner & genuine crypto mining hardware with delivery across India.",
    url: "https://www.cryptominehub.in/",
    siteName: "CryptoMineHub",
    type: "website",
  },
};

export default async function Page() {
  const dehydratedState = await getHomepageDehydratedState();

  return (
    <HydrationBoundary state={dehydratedState}>
      <HomePage />
    </HydrationBoundary>
  );
}
