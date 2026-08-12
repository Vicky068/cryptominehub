import type { Metadata } from "next";
import { MiningRoomVentilationPage } from "@/features/guides/mining-room-ventilation-page";

export const metadata: Metadata = {
  title: {
    absolute: "Mining Room Ventilation Guide | ASIC Miner Cooling Tips",
  },
  description:
    "Learn how to design the perfect mining room ventilation system for ASIC miners. Improve airflow, cooling, mining efficiency, and hardware lifespan.",
  alternates: {
    canonical: "https://www.cryptominehub.in/guides/mining-room-ventilation",
  },
  openGraph: {
    title: "Mining Room Ventilation Guide | ASIC Miner Cooling Tips",
    description:
      "Learn how to design the perfect mining room ventilation system for ASIC miners. Improve airflow, cooling, mining efficiency, and hardware lifespan.",
    url: "https://www.cryptominehub.in/guides/mining-room-ventilation",
    siteName: "CryptoMineHub",
    type: "article",
  },
};

export default function Page() {
  return <MiningRoomVentilationPage />;
}
