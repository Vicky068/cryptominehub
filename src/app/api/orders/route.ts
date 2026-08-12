import { success } from "@/lib/api-response";
import { mapOrder } from "@/lib/mappers/order-mapper";
import { requireAuth } from "@/middleware/auth-guard";
import { withHandler } from "@/middleware/with-handler";
import { orderRepository } from "@/repositories/order-repository";

export const GET = withHandler(async () => {
  const user = await requireAuth();
  const orders = await orderRepository.findByUser(user.id);
  return success(orders.map(mapOrder));
});
