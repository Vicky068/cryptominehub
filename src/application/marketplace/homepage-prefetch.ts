import "server-only";

import { dehydrate, QueryClient } from "@tanstack/react-query";
import { mapListingToUsedMiner, mapProductToMiner } from "@/domain/mappers/frontend-miner-mapper";
import { getCachedProductList } from "@/application/products/product.cache";
import { getCachedPublicListings } from "@/application/listings/listing.cache";
import { listingFilterSchema } from "@/validations/listing";
import { productFilterSchema } from "@/validations/product";

const FEATURED_MINERS_KEY = ["miners", "preview", 3] as const;
const FEATURED_LISTINGS_KEY = ["used-miners", "featured"] as const;

async function fetchFeaturedMiners() {
  const filters = productFilterSchema.parse({
    page: 1,
    limit: 3,
    category: "MINER",
    isActive: true,
    sort: "profit_desc",
  });
  const result = await getCachedProductList(filters);
  return result.items.map(mapProductToMiner);
}

async function fetchFeaturedListings() {
  const filters = listingFilterSchema.parse({
    page: 1,
    limit: 3,
    approvedOnly: true,
    includeSold: false,
  });
  const result = await getCachedPublicListings(filters);
  return {
    items: result.items.map(mapListingToUsedMiner),
    meta: result.meta,
  };
}

/** Prefetch homepage catalog data on the server so reloads skip the client waterfall. */
export async function getHomepageDehydratedState() {
  const queryClient = new QueryClient();

  try {
    await Promise.all([
      queryClient.prefetchQuery({
        queryKey: FEATURED_MINERS_KEY,
        queryFn: fetchFeaturedMiners,
      }),
      queryClient.prefetchQuery({
        queryKey: FEATURED_LISTINGS_KEY,
        queryFn: fetchFeaturedListings,
      }),
    ]);
  } catch (error) {
    console.error("[homepage-prefetch] Database unavailable:", error);
  }

  return dehydrate(queryClient);
}
