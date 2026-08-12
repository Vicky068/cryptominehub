import type { Metadata } from "next";

const siteUrl = "https://cryptominehub.com";

export function pageMetadata(title: string, description: string, path = ""): Metadata {
  const url = `${siteUrl}${path}`;

  return {
    title: `${title} | CryptoMineHub`,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${title} | CryptoMineHub`,
      description,
      url,
      siteName: "CryptoMineHub",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | CryptoMineHub`,
      description,
    },
  };
}

export function productJsonLd(name: string, description: string, price: number) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    brand: "CryptoMineHub",
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price,
      availability: "https://schema.org/InStock",
    },
  };
}
