import type { MetadataRoute } from "next";
import { brands, categories, guides, miners, usedMiners } from "@/lib/data";

const baseUrl = "https://cryptominehub.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/buy-asic-miners",
    "/used-asic-miners",
    "/sell-asic-miner-india",
    "/asic-miner-profitability",
    "/what-to-mine",
    "/mining/calculator",
    "/mining/farm-planning",
    "/mining/roi-consultation",
    "/mining-hardware-india",
    "/mining/services",
    "/asic-miner-cooling-noise",
    "/remote-monitoring",
    "/asic-miner-repair-india",
    "/crypto/prices",
    "/crypto/buy-sell",
    "/regions",
    "/guides",
    "/about-cryptominehub",
    "/about-us",
    "/contact",
  ];
  return [
    ...staticRoutes.map((route) => ({ url: `${baseUrl}${route}`, lastModified: new Date() })),
    ...miners.map((miner) => ({ url: `${baseUrl}/miner/${miner.slug}`, lastModified: new Date() })),
    ...usedMiners.map((miner) => ({ url: `${baseUrl}/used-miner/${miner.usedSlug}`, lastModified: new Date() })),
    ...guides.map((guide) => ({ url: `${baseUrl}/guides/${guide.slug}`, lastModified: new Date(guide.date) })),
    ...brands.map((brand) => ({ url: `${baseUrl}/brands/${brand.toLowerCase().replaceAll(" ", "-")}`, lastModified: new Date() })),
    ...categories.map((category) => ({ url: `${baseUrl}/categories/${category.toLowerCase().replaceAll("/", "-").replaceAll(" ", "-")}`, lastModified: new Date() })),
  ];
}
