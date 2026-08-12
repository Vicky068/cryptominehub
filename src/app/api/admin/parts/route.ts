import { created, success } from "@/lib/api-response";
import { requireAdmin } from "@/middleware/auth-guard";
import { withHandler } from "@/middleware/with-handler";
import { productService } from "@/services/product-service";
import { adminPartBodySchema, adminPartListSchema } from "@/validations/admin-part";

export const GET = withHandler(async (request) => {
  await requireAdmin();
  const params = adminPartListSchema.parse(Object.fromEntries(request.nextUrl.searchParams.entries()));
  const result = await productService.listPartsForAdmin(params);
  return success(result.items, undefined, result.meta);
});

export const POST = withHandler(async (request) => {
  await requireAdmin();
  const body = adminPartBodySchema.parse(await request.json());
  const product = await productService.createPart(body);
  return created(product);
});
