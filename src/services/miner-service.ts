import "server-only";

export {
  fetchListingById,
  fetchListingList,
  fetchProductBySlug,
  fetchProductList,
  fetchRelatedParts,
  getMinerBySlug,
  getMiners,
  getUsedMinerByListingId,
  getUsedMiners,
} from "@/application/marketplace/marketplace.queries";

import {
  getMinerBySlug,
  getMiners,
  getUsedMinerByListingId,
  getUsedMiners,
} from "@/application/marketplace/marketplace.queries";

/** @deprecated Use getMiners() in server components */
export async function fetchMiners() {
  return getMiners();
}

/** @deprecated Use getMinerBySlug() in server components */
export async function fetchMinerBySlug(slug: string) {
  return getMinerBySlug(slug);
}

/** @deprecated Use getUsedMiners() in server components */
export async function fetchUsedMiners() {
  return getUsedMiners();
}

/** @deprecated Use getUsedMinerByListingId() in server components */
export async function fetchUsedMinerById(listingId: string) {
  return getUsedMinerByListingId(listingId);
}
