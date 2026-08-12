import { success } from "@/lib/api-response";
import { requireAdmin } from "@/middleware/auth-guard";
import { withHandler } from "@/middleware/with-handler";
import { productService } from "@/services/product-service";
import { adminPartBodySchema } from "@/validations/admin-part";

export const GET = withHandler(async (_request, context) => {
  await requireAdmin();
  const { id } = await context.params;
  const product = await productService.getPartForAdmin(id);
  return success(product);
});

export const PATCH = withHandler(async (request, context) => {
  await requireAdmin();
  const { id } = await context.params;
  const body = adminPartBodySchema.partial().parse(await request.json());
  const product = await productService.updatePart(id, body);
  return success(product);
});

export const DELETE = withHandler(async (_request, context) => {
  await requireAdmin();
  const { id } = await context.params;
  const result = await productService.removePart(id);
  return success(result);
});
