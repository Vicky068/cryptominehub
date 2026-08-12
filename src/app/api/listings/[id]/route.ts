import { success } from "@/lib/api-response";
import { requireAuth } from "@/middleware/auth-guard";
import { withHandler } from "@/middleware/with-handler";
import { listingService } from "@/services/listing-service";
import { updateListingSchema } from "@/validations/listing";

export const GET = withHandler(async (_request, context) => {
  const { id } = await context.params;
  const listing = await listingService.getById(id);
  return success(listing);
});

export const PATCH = withHandler(async (request, context) => {
  const user = await requireAuth();
  const { id } = await context.params;
  const body = updateListingSchema.parse(await request.json());
  const listing = await listingService.update(id, user.id, user.role, body);
  return success(listing);
});
