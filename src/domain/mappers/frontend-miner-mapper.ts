import { resolveProductImageUrl } from "@/lib/product-image";
import type { ListingPayload, ProductDetail, ProductListItem } from "@/types/api";
import type { Miner, MinerAvailability, UsedMiner } from "@/types/miner";

function stockToAvailability(status: ProductListItem["stockStatus"]): MinerAvailability {
  switch (status) {
    case "PREORDER":
      return "Pre-order";
    case "OUT_OF_STOCK":
      return "Quote only";
    default:
      return "In stock";
  }
}

function coolingLabel(cooling?: string | null): Miner["cooling"] {
  if (!cooling) return "Air";
  if (cooling === "HYDRO") return "Hydro";
  if (cooling === "IMMERSION") return "Immersion ready";
  return "Air";
}

function formatHashrate(product: ProductListItem): string {
  const spec = product.minerSpec;
  if (spec?.hashrate != null && spec.hashrateUnit) {
    return `${spec.hashrate} ${spec.hashrateUnit}`;
  }
  if (spec?.hashrateValue != null) {
    return `${spec.hashrateValue} ${spec.hashrateUnit ?? "TH/s"}`;
  }
  return "N/A";
}

function parseProfitability(product: ProductListItem): number {
  const raw = product.minerSpec?.profitability;
  if (!raw) return 0;
  const num = Number(String(raw).replace(/[^0-9.-]/g, ""));
  return Number.isFinite(num) ? num : 0;
}

export function mapProductToMiner(product: ProductListItem): Miner {
  const price = product.discountedPrice ?? product.price ?? 0;
  const profitDay = parseProfitability(product);
  const powerNum = Number(String(product.minerSpec?.power ?? "0").replace(/[^0-9.]/g, "")) || 0;

  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    brand: product.brand,
    algorithm: product.minerSpec?.algorithm ?? "N/A",
    category: product.category.replace(/_/g, " ").toLowerCase(),
    image: resolveProductImageUrl(product.image, product.images),
    hashrate: formatHashrate(product),
    power: powerNum,
    efficiency: product.minerSpec?.efficiency ?? "N/A",
    revenueDay: profitDay + 2,
    electricityDay: 2,
    profitDay,
    roiMonths: price > 0 && profitDay > 0 ? Math.round((price / (profitDay * 30)) * 10) / 10 : 0,
    price,
    availability: stockToAvailability(product.stockStatus),
    noise: product.minerSpec?.noiseLevel ?? "N/A",
    cooling: coolingLabel(product.minerSpec?.coolingType ?? undefined),
    description: product.shortDescription ?? "",
    specs: {
      Algorithm: product.minerSpec?.algorithm ?? "N/A",
      Hashrate: formatHashrate(product),
      Power: product.minerSpec?.power ?? "N/A",
      Efficiency: product.minerSpec?.efficiency ?? "N/A",
      Cooling: coolingLabel(product.minerSpec?.coolingType ?? undefined),
    },
  };
}

export function mapProductDetailToMiner(product: ProductDetail): Miner {
  const base = mapProductToMiner(product);
  return {
    ...base,
    description: product.description ?? product.shortDescription ?? base.description,
  };
}

export function mapListingToUsedMiner(listing: ListingPayload): UsedMiner {
  const base = mapProductToMiner(listing.product);
  const image = resolveProductImageUrl(
    listing.images[0] ?? base.image,
    [...listing.images, listing.product.image, ...(listing.product.images ?? [])],
  );
  return {
    ...base,
    id: listing.id,
    image,
    usedSlug: listing.id,
    slug: listing.product.slug,
    price: listing.price,
    expectedPrice: listing.price,
    description: listing.description ?? base.description,
    condition:
      listing.condition === "REFURBISHED"
        ? "Refurbished"
        : listing.condition === "NEW"
          ? "Excellent"
          : "Good",
    runtime: "See listing",
    country: listing.location ?? "Unknown",
    location: listing.location ?? "Unknown",
    seller: listing.user.name ?? "Seller",
    verifiedSeller: listing.isApproved,
    quantity: 1,
    hashboardStatus: "Not specified",
    psuStatus: "Not specified",
  };
}
