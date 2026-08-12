import "server-only";

import { unstable_cache } from "next/cache";
import type { z } from "zod";
import { listingService } from "@/application/listings/listing.service";
import type { listingFilterSchema } from "@/validations/listing";

type Filters = z.infer<typeof listingFilterSchema>;

async function listFromDb(filters: Filters) {
  return listingService.list(filters);
}

export function getCachedPublicListings(filters: Filters) {
  const cacheKey = JSON.stringify(filters);
  return unstable_cache(() => listFromDb(filters), ["listing-list", cacheKey], {
    revalidate: 60,
    tags: ["listings"],
  })();
}
