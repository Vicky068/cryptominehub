import { created, success } from "@/lib/api-response";
import { requireAdmin } from "@/middleware/auth-guard";
import { withHandler } from "@/middleware/with-handler";
import { getCachedProductList } from "@/application/products/product.cache";
import { productService } from "@/application/products/product.service";
import { createProductSchema, productFilterSchema } from "@/validations/product";

export const GET = withHandler(async (request) => {
  const params = Object.fromEntries(request.nextUrl.searchParams.entries());
  const filters = productFilterSchema.parse(params);
  const result = await getCachedProductList(filters);
  return success(result.items, undefined, result.meta);
});

export const POST = withHandler(async (request) => {
  await requireAdmin();
  const body = createProductSchema.parse(await request.json());
  const product = await productService.create(body);
  return created(product);
});
