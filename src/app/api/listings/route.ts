import { created, success } from "@/lib/api-response";
import { AppError, ErrorCodes } from "@/lib/errors";
import { saveListingImages } from "@/lib/listing-images";
import { requireAuth, requireSellerOrAdmin } from "@/middleware/auth-guard";
import { withHandler } from "@/middleware/with-handler";
import { getCachedPublicListings } from "@/application/listings/listing.cache";
import { listingService } from "@/services/listing-service";
import {
  createListingFieldsSchema,
  createListingSchema,
  listingFilterSchema,
} from "@/validations/listing";

export const GET = withHandler(async (request) => {
  const params = Object.fromEntries(request.nextUrl.searchParams.entries());
  const mine = request.nextUrl.searchParams.get("mine") === "true";

  if (mine) {
    const user = await requireAuth();
    const result = await listingService.list({
      page: Number(params.page ?? 1),
      limit: Number(params.limit ?? 50),
      userId: user.id,
      approvedOnly: false,
      includeSold: true,
    });
    return success(result.items, undefined, result.meta);
  }

  const filters = listingFilterSchema.parse(params);
  const result = await getCachedPublicListings(filters);
  return success(result.items, undefined, result.meta);
});

export const POST = withHandler(async (request) => {
  const user = await requireSellerOrAdmin();
  const contentType = request.headers.get("content-type") ?? "";

  if (contentType.includes("multipart/form-data")) {
    const formData = await request.formData();
    const dataField = formData.get("data");
    if (typeof dataField !== "string") {
      throw new AppError(ErrorCodes.VALIDATION, "Listing data is required", 422);
    }

    const fields = createListingFieldsSchema.parse(JSON.parse(dataField));
    const files = formData.getAll("images").filter((entry): entry is File => entry instanceof File);
    const images = await saveListingImages(files);
    const listing = await listingService.create(user.id, { ...fields, images });
    return created(listing);
  }

  const body = createListingSchema.parse(await request.json());
  const listing = await listingService.create(user.id, body);
  return created(listing);
});
