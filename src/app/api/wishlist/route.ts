import { z } from "zod";
import { created, success } from "@/lib/api-response";
import { AppError, ErrorCodes } from "@/lib/errors";
import { wishlistService } from "@/application/wishlist/wishlist.service";
import { requireAuth } from "@/middleware/auth-guard";
import { withHandler } from "@/middleware/with-handler";

const addSchema = z.object({ productId: z.string().cuid() });

export const GET = withHandler(async () => {
  const user = await requireAuth();
  const items = await wishlistService.listForUser(user.id);
  return success(items);
});

export const POST = withHandler(async (request) => {
  const user = await requireAuth();
  const body = addSchema.parse(await request.json());
  const result = await wishlistService.add(user.id, body.productId);
  return created(result);
});

export const DELETE = withHandler(async (request) => {
  const user = await requireAuth();
  const productId = request.nextUrl.searchParams.get("productId");
  if (!productId) {
    throw new AppError(ErrorCodes.VALIDATION, "productId query param required", 400);
  }

  const result = await wishlistService.remove(user.id, productId);
  return success(result);
});
