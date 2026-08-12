import { mapListingToUsedMiner, mapProductDetailToMiner, mapProductToMiner } from "@/domain/mappers/frontend-miner-mapper";
import type { ListingPayload, PaginationMeta, ProductDetail, ProductListItem } from "@/types/api";
import type { Miner, UsedMiner } from "@/types/miner";

type ApiSuccess<T> = { success: true; data: T; meta?: PaginationMeta };
type ApiError = { success: false; error: { message: string } };

export type MinerSortOption =
  | "Sort by profit"
  | "Lowest price"
  | "Highest hashrate"
  | "Fastest ROI"
  | "Newest";

export type ProductQueryFilters = {
  search?: string;
  brand?: string;
  /** Multiple DB brand names for alias pages (e.g. MicroBT + Whatsminer) */
  brandIn?: string[];
  algorithm?: string;
  sort?: MinerSortOption;
  category?: string;
};

export type PartsSortOption = "Newest" | "Lowest price" | "Highest price" | "Name A-Z";

export type PartsQueryFilters = {
  search?: string;
  brand?: string;
  category?: string;
  sort?: PartsSortOption;
};

const PARTS_SORT_MAP: Record<PartsSortOption, string> = {
  Newest: "newest",
  "Lowest price": "price_asc",
  "Highest price": "price_desc",
  "Name A-Z": "name",
};

export type ListingQueryFilters = {
  search?: string;
  brand?: string;
  condition?: string;
  country?: string;
};

const SORT_MAP: Record<MinerSortOption, string> = {
  "Sort by profit": "profit_desc",
  "Lowest price": "price_asc",
  "Highest hashrate": "hashrate_desc",
  "Fastest ROI": "profit_desc",
  Newest: "newest",
};

async function apiFetch<T>(path: string, params: Record<string, string | number | boolean | undefined>) {
  const url = new URL(path, window.location.origin);
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== "") {
      url.searchParams.set(key, String(value));
    }
  }

  const response = await fetch(url.toString(), { credentials: "include" });
  const json = (await response.json()) as ApiSuccess<T> | ApiError;

  if (!json.success) {
    throw new Error(json.error?.message ?? "Request failed");
  }

  return json;
}

export async function fetchMinersPage(
  page: number,
  limit: number,
  filters: ProductQueryFilters = {},
): Promise<{ items: Miner[]; meta: PaginationMeta }> {
  const json = await apiFetch<ProductListItem[]>("/api/products", {
    page,
    limit,
    category: filters.category ?? "MINER",
    isActive: true,
    search: filters.search?.trim() || undefined,
    brand:
      !filters.brandIn?.length && filters.brand && filters.brand !== "All brands"
        ? filters.brand
        : undefined,
    brandIn: filters.brandIn?.length ? filters.brandIn.join(",") : undefined,
    algorithm:
      filters.algorithm && filters.algorithm !== "All algorithms" ? filters.algorithm : undefined,
    sort: SORT_MAP[filters.sort ?? "Sort by profit"],
  });

  return {
    items: json.data.map(mapProductToMiner),
    meta: json.meta ?? { page, limit, total: json.data.length, totalPages: 1 },
  };
}

export async function fetchMinerFacets(): Promise<{ brands: string[]; algorithms: string[] }> {
  const response = await fetch("/api/products/facets?type=miners", { credentials: "include" });
  const json = (await response.json()) as ApiSuccess<{ brands: string[]; algorithms: string[] }> | ApiError;
  if (!json.success) {
    throw new Error(json.error?.message ?? "Failed to load miner filters");
  }
  return json.data;
}

export async function fetchPartsPage(
  page: number,
  limit: number,
  filters: PartsQueryFilters = {},
): Promise<{ items: ProductListItem[]; meta: PaginationMeta }> {
  const json = await apiFetch<ProductListItem[]>("/api/products", {
    page,
    limit,
    productTypeIn: "ACCESSORY,PART",
    isActive: true,
    search: filters.search?.trim() || undefined,
    brand: filters.brand && filters.brand !== "All brands" ? filters.brand : undefined,
    category:
      filters.category && filters.category !== "All categories" ? filters.category : undefined,
    sort: PARTS_SORT_MAP[filters.sort ?? "Newest"],
  });

  return {
    items: json.data,
    meta: json.meta ?? { page, limit, total: json.data.length, totalPages: 1 },
  };
}

export async function fetchPartsFacets(): Promise<{ brands: string[]; categories: string[] }> {
  const response = await fetch("/api/products/facets?type=parts", { credentials: "include" });
  const json = (await response.json()) as
    | ApiSuccess<{ brands: string[]; categories: string[] }>
    | ApiError;
  if (!json.success) {
    throw new Error(json.error?.message ?? "Failed to load parts filters");
  }
  return json.data;
}

export async function fetchUsedMinersPage(
  page: number,
  limit: number,
): Promise<{ items: UsedMiner[]; meta: PaginationMeta }> {
  const json = await apiFetch<ListingPayload[]>("/api/listings", {
    page,
    limit,
    approvedOnly: true,
    includeSold: false,
  });

  return {
    items: json.data.map(mapListingToUsedMiner),
    meta: json.meta ?? { page, limit, total: json.data.length, totalPages: 1 },
  };
}

export function filterUsedMiners(items: UsedMiner[], filters: ListingQueryFilters) {
  const q = filters.search?.trim().toLowerCase();
  return items.filter((m) => {
    if (q && ![m.name, m.brand, m.seller, m.location].some((v) => v.toLowerCase().includes(q))) {
      return false;
    }
    if (filters.brand && filters.brand !== "All brands" && m.brand !== filters.brand) return false;
    if (filters.condition && filters.condition !== "All conditions" && m.condition !== filters.condition) {
      return false;
    }
    if (filters.country && filters.country !== "All countries" && m.country !== filters.country) {
      return false;
    }
    return true;
  });
}

/** Client-safe: fetch a single miner by slug via the public API. */
export async function fetchMinerBySlug(slug: string): Promise<Miner | null> {
  try {
    const json = await apiFetch<ProductDetail>(`/api/products/${encodeURIComponent(slug)}`, {});
    return mapProductDetailToMiner(json.data);
  } catch {
    return null;
  }
}

/** Client-safe: fetch a used listing by id via the public API. */
export async function fetchUsedMinerById(listingId: string): Promise<UsedMiner | null> {
  try {
    const json = await apiFetch<ListingPayload>(`/api/listings/${encodeURIComponent(listingId)}`, {});
    return mapListingToUsedMiner(json.data);
  } catch {
    return null;
  }
}
