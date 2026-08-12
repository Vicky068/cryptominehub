import type { Metadata } from "next";
import { CommonAsicMinerErrorsPage } from "@/features/guides/common-asic-miner-errors-page";

export const metadata: Metadata = {
  title: {
    absolute: "Common ASIC Miner Errors | Troubleshooting & Repair Guide",
  },
  description:
    "Learn how to diagnose and fix common ASIC miner errors, including hash board failures, overheating, PSU issues, fan errors, and Bitcoin mining machine problems.",
  alternates: {
    canonical: "https://www.cryptominehub.in/guides/common-asic-miner-errors",
  },
  openGraph: {
    title: "Common ASIC Miner Errors | Troubleshooting & Repair Guide",
    description:
      "Learn how to diagnose and fix common ASIC miner errors, including hash board failures, overheating, PSU issues, fan errors, and Bitcoin mining machine problems.",
    url: "https://www.cryptominehub.in/guides/common-asic-miner-errors",
    siteName: "CryptoMineHub",
    type: "article",
  },
};

export default function Page() {
  return <CommonAsicMinerErrorsPage />;
}
