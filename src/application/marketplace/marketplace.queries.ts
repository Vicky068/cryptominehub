import "server-only";

import {
  mapListingToUsedMiner,
  mapProductDetailToMiner,
  mapProductToMiner,
} from "@/domain/mappers/frontend-miner-mapper";
import { AppError, ErrorCodes } from "@/lib/errors";
import { listingService } from "@/application/listings/listing.service";
import { productService } from "@/application/products/product.service";
import type { ListingPayload, ProductDetail, ProductListItem } from "@/types/api";
import type { Miner, UsedMiner } from "@/types/miner";

function normalizeSlug(slug: string) {
  try {
    return decodeURIComponent(slug).trim();
  } catch {
    return slug.trim();
  }
}

function isNotFound(error: unknown) {
  return error instanceof AppError && error.code === ErrorCodes.NOT_FOUND;
}

export async function fetchProductList(
  params: {
    page?: number;
    limit?: number;
    search?: string;
    brand?: string;
    brandIn?: string[];
    category?: string;
    productType?: "MINER" | "ACCESSORY" | "PART";
    productTypeIn?: Array<"MINER" | "ACCESSORY" | "PART">;
    algorithm?: string;
    isActive?: boolean;
    sort?: "price_asc" | "price_desc" | "profit_desc" | "hashrate_desc" | "newest" | "name";
  } = {},
): Promise<ProductListItem[]> {
  try {
    const result = await productService.list({
      page: params.page ?? 1,
      limit: params.limit ?? 200,
      search: params.search,
      brand: params.brand,
      brandIn: params.brandIn,
      category: params.category,
      productType: params.productType,
      productTypeIn: params.productTypeIn,
      algorithm: params.algorithm,
      isActive: params.isActive ?? true,
      sort: params.sort ?? "newest",
    });
    return result.items;
  } catch {
    return [];
  }
}

export async function fetchRelatedParts(
  category: string,
  excludeSlug: string,
  limit = 4,
): Promise<ProductListItem[]> {
  try {
    const result = await productService.list({
      page: 1,
      limit: limit + 1,
      productTypeIn: ["ACCESSORY", "PART"],
      category,
      isActive: true,
      sort: "newest",
    });
    return result.items.filter((item: ProductListItem) => item.slug !== excludeSlug).slice(0, limit);
  } catch {
    return [];
  }
}

export async function fetchProductBySlug(slug: string): Promise<ProductDetail | null> {
  try {
    return await productService.getBySlug(normalizeSlug(slug));
  } catch (error) {
    if (isNotFound(error)) return null;
    console.error("[fetchProductBySlug]", slug, error);
    return null;
  }
}

export async function fetchListingList(
  params: {
    page?: number;
    limit?: number;
    approvedOnly?: boolean;
    includeSold?: boolean;
    userId?: string;
  } = {},
): Promise<ListingPayload[]> {
  try {
    const result = await listingService.list({
      page: params.page ?? 1,
      limit: params.limit ?? 100,
      approvedOnly: params.approvedOnly ?? true,
      includeSold: params.includeSold ?? false,
      userId: params.userId,
    });
    return result.items;
  } catch {
    return [];
  }
}

export async function fetchListingById(id: string): Promise<ListingPayload | null> {
  try {
    return await listingService.getById(id);
  } catch (error) {
    if (isNotFound(error)) return null;
    console.error("[fetchListingById]", id, error);
    return null;
  }
}

export async function getMiners(
  params: { brand?: string; brandIn?: string[]; algorithm?: string; limit?: number } = {},
): Promise<Miner[]> {
  try {
    const products = await fetchProductList({
      category: "MINER",
      limit: params.limit ?? 200,
      brand: params.brand,
      brandIn: params.brandIn,
      algorithm: params.algorithm,
    });
    return products.map(mapProductToMiner);
  } catch {
    const { miners } = await import("@/lib/data");
    return miners;
  }
}

export async function getMinerBySlug(slug: string): Promise<Miner | null> {
  const normalized = normalizeSlug(slug);

  try {
    const product = await fetchProductBySlug(normalized);
    if (product) return mapProductDetailToMiner(product);
  } catch {
    // fall through to static data
  }

  const { getMiner } = await import("@/lib/data");
  return getMiner(normalized) ?? null;
}

export async function getUsedMiners(): Promise<UsedMiner[]> {
  try {
    const listings = await fetchListingList();
    return listings.map(mapListingToUsedMiner);
  } catch {
    const { usedMiners } = await import("@/lib/data");
    return usedMiners;
  }
}

export async function getUsedMinerByListingId(listingId: string): Promise<UsedMiner | null> {
  try {
    const listing = await fetchListingById(listingId);
    if (!listing) return null;
    return mapListingToUsedMiner(listing);
  } catch {
    const { getUsedMiner } = await import("@/lib/data");
    return getUsedMiner(listingId) ?? null;
  }
}
