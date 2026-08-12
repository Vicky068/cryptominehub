import "server-only";

import { dehydrate, QueryClient } from "@tanstack/react-query";
import { mapListingToUsedMiner } from "@/domain/mappers/frontend-miner-mapper";
import { getCachedPublicListings } from "@/application/listings/listing.cache";
import { listingFilterSchema } from "@/validations/listing";

const PAGE_SIZE = 12;

const DEFAULT_QUERY_FILTERS = {
  search: "",
  brand: "All brands",
  condition: "All conditions",
  country: "All countries",
};

async function fetchUsedMinersPageServer(page: number) {
  const filters = listingFilterSchema.parse({
    page,
    limit: PAGE_SIZE,
    approvedOnly: true,
    includeSold: false,
  });
  const result = await getCachedPublicListings(filters);
  return {
    items: result.items.map(mapListingToUsedMiner),
    meta: result.meta,
  };
}

export async function getUsedMinersListingDehydratedState(page = 1) {
  const queryClient = new QueryClient();

  try {
    await queryClient.prefetchQuery({
      queryKey: ["used-miners", "paged", page, DEFAULT_QUERY_FILTERS],
      queryFn: () => fetchUsedMinersPageServer(page),
    });
  } catch (error) {
    console.error("[used-listing-prefetch] Database unavailable:", error);
  }

  return dehydrate(queryClient);
}
