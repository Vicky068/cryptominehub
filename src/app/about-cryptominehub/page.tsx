import type { Metadata } from "next";
import { AboutPage } from "@/features/about/about-page";

const title = "About CryptoMineHub | ASIC Miner India & Crypto Mining Solutions";
const description =
  "Learn about CryptoMineHub, powered by Rana Global Traders. Buy ASIC miners in India, Bitcoin miners, crypto mining hardware, used ASIC miners, and repair services.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://cryptominehub.com/about-cryptominehub",
  },
  openGraph: {
    title,
    description,
    url: "https://cryptominehub.com/about-cryptominehub",
    siteName: "CryptoMineHub",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function AboutCryptoMineHubPage() {
  return <AboutPage />;
}
