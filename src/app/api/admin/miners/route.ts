import { created, success } from "@/lib/api-response";
import { requireAdmin } from "@/middleware/auth-guard";
import { withHandler } from "@/middleware/with-handler";
import { productService } from "@/services/product-service";
import { adminMinerBodySchema, adminMinerListSchema } from "@/validations/admin-miner";

export const GET = withHandler(async (request) => {
  await requireAdmin();
  const params = adminMinerListSchema.parse(Object.fromEntries(request.nextUrl.searchParams.entries()));
  const result = await productService.listMinersForAdmin(params);
  return success(result.items, undefined, result.meta);
});

export const POST = withHandler(async (request) => {
  await requireAdmin();
  const body = adminMinerBodySchema.parse(await request.json());
  const product = await productService.createMiner(body);
  return created(product);
});
