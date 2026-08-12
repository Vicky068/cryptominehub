import { success } from "@/lib/api-response";
import { requireAdmin } from "@/middleware/auth-guard";
import { withHandler } from "@/middleware/with-handler";
import { productService } from "@/services/product-service";
import { adminMinerBodySchema } from "@/validations/admin-miner";

export const GET = withHandler(async (_request, context) => {
  await requireAdmin();
  const { id } = await context.params;
  const product = await productService.getMinerForAdmin(id);
  return success(product);
});

export const PATCH = withHandler(async (request, context) => {
  await requireAdmin();
  const { id } = await context.params;
  const body = adminMinerBodySchema.partial().parse(await request.json());
  const product = await productService.updateMiner(id, body);
  return success(product);
});

export const DELETE = withHandler(async (_request, context) => {
  await requireAdmin();
  const { id } = await context.params;
  const result = await productService.removeMiner(id);
  return success(result);
});
