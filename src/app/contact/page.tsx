import type { Metadata } from "next";
import { ContactPage } from "@/features/contact/contact-page";

export const metadata: Metadata = {
  title: {
    absolute: "Contact CryptoMineHub | ASIC Miner & Mining Hardware India",
  },
  description:
    "Contact CryptoMineHub for ASIC miners, Bitcoin mining machines, crypto mining hardware, mining farm consultation, and ASIC miner repair services across India.",
  alternates: {
    canonical: "https://cryptominehub.com/contact",
  },
  openGraph: {
    title: "Contact CryptoMineHub | ASIC Miner & Mining Hardware India",
    description:
      "Contact CryptoMineHub for ASIC miners, Bitcoin mining machines, crypto mining hardware, mining farm consultation, and ASIC miner repair services across India.",
    url: "https://cryptominehub.com/contact",
    siteName: "CryptoMineHub",
    type: "website",
  },
};

export default function Page() {
  return <ContactPage />;
}
