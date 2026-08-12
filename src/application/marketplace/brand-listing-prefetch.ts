import "server-only";

import { dehydrate, QueryClient } from "@tanstack/react-query";
import { mapProductToMiner } from "@/domain/mappers/frontend-miner-mapper";
import { getCachedProductList } from "@/application/products/product.cache";
import type { MinerSortOption } from "@/lib/marketplace-client";
import { productFilterSchema } from "@/validations/product";

const PAGE_SIZE = 12;
const DEFAULT_SORT: MinerSortOption = "Newest";

function buildQueryFilters(brandIn: string[]) {
  return {
    search: "",
    brand: "All brands",
    brandIn,
    algorithm: "All algorithms",
    sort: DEFAULT_SORT,
    category: "MINER",
  };
}

async function fetchBrandMinersPageServer(page: number, brandIn: string[]) {
  const filters = productFilterSchema.parse({
    page,
    limit: PAGE_SIZE,
    category: "MINER",
    isActive: true,
    brandIn: brandIn.join(","),
    sort: "newest",
  });
  const result = await getCachedProductList(filters);
  return {
    items: result.items.map(mapProductToMiner),
    meta: result.meta,
  };
}

export async function getBrandListingDehydratedState(brandIn: string[], page = 1) {
  const queryClient = new QueryClient();
  const queryFilters = buildQueryFilters(brandIn);

  try {
    await queryClient.prefetchQuery({
      queryKey: ["miners", "paged", page, queryFilters],
      queryFn: () => fetchBrandMinersPageServer(page, brandIn),
    });
  } catch (error) {
    console.error("[brand-listing-prefetch] Database unavailable:", error);
  }

  return dehydrate(queryClient);
}
