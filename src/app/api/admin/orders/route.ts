import { z } from "zod";
import { success } from "@/lib/api-response";
import { mapAdminOrder } from "@/lib/mappers/order-mapper";
import { requireAdmin } from "@/middleware/auth-guard";
import { withHandler } from "@/middleware/with-handler";
import { orderRepository } from "@/repositories/order-repository";
import { updateOrderStatusSchema } from "@/validations/order";

const adminOrderPatchSchema = z.object({
  orderId: z.string().cuid(),
  status: updateOrderStatusSchema.shape.status,
});

export const GET = withHandler(async (request) => {
  await requireAdmin();
  const limit = Number(request.nextUrl.searchParams.get("limit") ?? 50);
  const orders = await orderRepository.findAll(limit);
  return success(orders.map(mapAdminOrder));
});

export const PATCH = withHandler(async (request) => {
  await requireAdmin();
  const { orderId, status } = adminOrderPatchSchema.parse(await request.json());
  const order = await orderRepository.updateStatus(orderId, status);
  return success(mapAdminOrder(order));
});
