import { z } from "zod";
import { success } from "@/lib/api-response";
import { requireAdmin } from "@/middleware/auth-guard";
import { withHandler } from "@/middleware/with-handler";
import { listingService } from "@/services/listing-service";

const moderateSchema = z.object({
  listingId: z.string().cuid(),
  isApproved: z.boolean(),
});

export const GET = withHandler(async (request) => {
  await requireAdmin();
  const page = Number(request.nextUrl.searchParams.get("page") ?? 1);
  const result = await listingService.list({
    page,
    limit: 50,
    approvedOnly: false,
    includeSold: true,
  });
  return success(result.items, undefined, result.meta);
});

export const PATCH = withHandler(async (request) => {
  const admin = await requireAdmin();
  const body = moderateSchema.parse(await request.json());
  const listing = await listingService.update(body.listingId, admin.id, admin.role, {
    isApproved: body.isApproved,
  });
  return success(listing);
});
