import "server-only";

import { dehydrate, QueryClient } from "@tanstack/react-query";
import { getCachedProductList } from "@/application/products/product.cache";
import { productService } from "@/application/products/product.service";
import type { PartsSortOption } from "@/lib/marketplace-client";
import { productFilterSchema } from "@/validations/product";

const PAGE_SIZE = 12;
const DEFAULT_SORT: PartsSortOption = "Newest";

const PARTS_SORT_MAP: Record<PartsSortOption, string> = {
  Newest: "newest",
  "Lowest price": "price_asc",
  "Highest price": "price_desc",
  "Name A-Z": "name",
};

const DEFAULT_QUERY_FILTERS = {
  search: "",
  brand: "All brands",
  category: "All categories",
  sort: DEFAULT_SORT,
};

async function fetchPartsFacetsServer() {
  return productService.getPartsFacets();
}

async function fetchPartsPageServer(page: number) {
  const filters = productFilterSchema.parse({
    page,
    limit: PAGE_SIZE,
    productTypeIn: "ACCESSORY,PART",
    isActive: true,
    sort: PARTS_SORT_MAP[DEFAULT_SORT],
  });
  return getCachedProductList(filters);
}

export async function getPartsListingDehydratedState(page = 1) {
  const queryClient = new QueryClient();

  try {
    await Promise.all([
      queryClient.prefetchQuery({
        queryKey: ["parts-facets"],
        queryFn: fetchPartsFacetsServer,
      }),
      queryClient.prefetchQuery({
        queryKey: ["parts", "paged", page, DEFAULT_QUERY_FILTERS],
        queryFn: () => fetchPartsPageServer(page),
      }),
    ]);
  } catch (error) {
    console.error("[parts-listing-prefetch] Database unavailable:", error);
  }

  return dehydrate(queryClient);
}
