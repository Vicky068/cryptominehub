import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import "@uploadthing/react/styles.css";
import "./globals.css";
import { Providers } from "@/app/providers";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { TopRouteLoader } from "@/components/layout/top-route-loader";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://cryptominehub.com"),
  title: {
    default: "CryptoMineHub | ASIC Miner Marketplace",
    template: "%s | CryptoMineHub",
  },
  description: "Buy new ASIC miners, source verified used miners, compare profitability, and sell mining equipment through a trusted B2B marketplace.",
  icons: {
    icon: "/images/site/favicon.png", // Path to your favicon in the public folder
    shortcut: "/images/site/favicon.png", // Optional: older browser fallback
    apple: "/images/site/favicon.png", // Optional: for Apple devices
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-w-0 overflow-x-clip">
        <Suspense fallback={null}>
          <TopRouteLoader />
        </Suspense>
        <Providers>
          <Navbar />
          <main className="min-w-0 overflow-x-clip">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
