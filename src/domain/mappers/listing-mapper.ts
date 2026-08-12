import type { Listing, MinerSpec, Product, User } from "@prisma/client";
import { decimalToNumber } from "@/lib/decimal";
import { asStringArray } from "@/lib/json-arrays";
import { mapProductListItem } from "@/domain/mappers/product-mapper";
import type { ListingPayload } from "@/types/api";

type ListingRow = Listing & {
  user: Pick<User, "id" | "name" | "image" | "company">;
  product: Product & { minerSpec: MinerSpec | null };
};

export function mapListing(listing: ListingRow): ListingPayload {
  return {
    id: listing.id,
    title: listing.title,
    description: listing.description,
    condition: listing.condition,
    price: decimalToNumber(listing.price) ?? 0,
    images: asStringArray(listing.images),
    isSold: listing.isSold,
    isApproved: listing.isApproved,
    location: listing.location,
    createdAt: listing.createdAt.toISOString(),
    user: listing.user,
    product: mapProductListItem(listing.product),
  };
}
