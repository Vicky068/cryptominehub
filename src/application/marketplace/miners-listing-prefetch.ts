import "server-only";

import { dehydrate, QueryClient } from "@tanstack/react-query";
import { mapProductToMiner } from "@/domain/mappers/frontend-miner-mapper";
import { getCachedProductList } from "@/application/products/product.cache";
import { productService } from "@/application/products/product.service";
import type { MinerSortOption } from "@/lib/marketplace-client";
import { productFilterSchema } from "@/validations/product";

const PAGE_SIZE = 12;
const DEFAULT_SORT: MinerSortOption = "Sort by profit";

const SORT_MAP: Record<MinerSortOption, string> = {
  "Sort by profit": "profit_desc",
  "Lowest price": "price_asc",
  "Highest hashrate": "hashrate_desc",
  "Fastest ROI": "profit_desc",
  Newest: "newest",
};

const DEFAULT_QUERY_FILTERS = {
  search: "",
  brand: "All brands",
  brandIn: undefined as string[] | undefined,
  algorithm: "All algorithms",
  sort: DEFAULT_SORT,
  category: "MINER",
};

async function fetchMinerFacetsServer() {
  return productService.getMinerFacets();
}

async function fetchMinersPageServer(page: number) {
  const filters = productFilterSchema.parse({
    page,
    limit: PAGE_SIZE,
    category: "MINER",
    isActive: true,
    sort: SORT_MAP[DEFAULT_SORT],
  });
  const result = await getCachedProductList(filters);
  return {
    items: result.items.map(mapProductToMiner),
    meta: result.meta,
  };
}

/** Prefetch the miners catalog on the server so listing pages work without client API calls. */
export async function getMinersListingDehydratedState(page = 1) {
  const queryClient = new QueryClient();

  try {
    await Promise.all([
      queryClient.prefetchQuery({
        queryKey: ["miner-facets"],
        queryFn: fetchMinerFacetsServer,
      }),
      queryClient.prefetchQuery({
        queryKey: ["miners", "paged", page, DEFAULT_QUERY_FILTERS],
        queryFn: () => fetchMinersPageServer(page),
      }),
    ]);
  } catch (error) {
    console.error("[miners-listing-prefetch] Database unavailable:", error);
  }

  return dehydrate(queryClient);
}
