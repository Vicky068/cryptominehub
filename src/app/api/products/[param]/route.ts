import { success } from "@/lib/api-response";
import { isCuid } from "@/lib/slug";
import { requireAdmin } from "@/middleware/auth-guard";
import { withHandler } from "@/middleware/with-handler";
import { productService } from "@/services/product-service";
import { updateProductSchema } from "@/validations/product";

export const GET = withHandler(async (_request, context) => {
  const { param } = await context.params;
  const product = await productService.getBySlug(param);
  return success(product);
});

export const PATCH = withHandler(async (request, context) => {
  await requireAdmin();
  const { param } = await context.params;

  if (!isCuid(param)) {
    const bySlug = await productService.getBySlug(param);
    const body = updateProductSchema.parse(await request.json());
    const product = await productService.update(bySlug.id, body);
    return success(product);
  }

  const body = updateProductSchema.parse(await request.json());
  const product = await productService.update(param, body);
  return success(product);
});

export const DELETE = withHandler(async (_request, context) => {
  await requireAdmin();
  const { param } = await context.params;

  if (!isCuid(param)) {
    const bySlug = await productService.getBySlug(param);
    const result = await productService.remove(bySlug.id);
    return success(result);
  }

  const result = await productService.remove(param);
  return success(result);
});
