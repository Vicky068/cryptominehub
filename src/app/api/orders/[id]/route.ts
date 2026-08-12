import { success } from "@/lib/api-response";
import { mapOrder } from "@/lib/mappers/order-mapper";
import { requireAuth } from "@/middleware/auth-guard";
import { withHandler } from "@/middleware/with-handler";
import { orderService } from "@/services/order-service";
import { paymentSettingsService } from "@/services/payment-settings-service";

export const GET = withHandler(async (_request, context) => {
  const user = await requireAuth();
  const { id } = await context.params;
  const order = await orderService.getForUser(user.id, id);
  const paymentSettings = await paymentSettingsService.getPublic();
  return success({ order: mapOrder(order), paymentSettings });
});
