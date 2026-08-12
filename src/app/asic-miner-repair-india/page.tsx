import type { Metadata } from "next";
import { AsicMinerRepairPage } from "@/features/repair/asic-miner-repair-page";

export const metadata: Metadata = {
  title: {
    absolute: "ASIC Miner Repair Service in India | CryptoMineHub",
  },
  description:
    "Need ASIC Miner Repair in India? CryptoMineHub offers expert Antminer, WhatsMiner, Bitcoin Miner, Hash Board & PSU repair services with fast diagnostics and nationwide support.",
  alternates: {
    canonical: "https://www.cryptominehub.in/asic-miner-repair-india",
  },
  openGraph: {
    title: "ASIC Miner Repair Service in India | CryptoMineHub",
    description:
      "Need ASIC Miner Repair in India? CryptoMineHub offers expert Antminer, WhatsMiner, Bitcoin Miner, Hash Board & PSU repair services with fast diagnostics and nationwide support.",
    url: "https://www.cryptominehub.in/asic-miner-repair-india",
    siteName: "CryptoMineHub",
    type: "website",
  },
};

export default function Page() {
  return <AsicMinerRepairPage />;
}
