import { created } from "@/lib/api-response";
import { mapOrder } from "@/lib/mappers/order-mapper";
import { requireAuth } from "@/middleware/auth-guard";
import { withHandler } from "@/middleware/with-handler";
import { orderService } from "@/services/order-service";
import { paymentSettingsService } from "@/services/payment-settings-service";
import { createCheckoutSchema } from "@/validations/order";
import { AppError, ErrorCodes } from "@/lib/errors";

export const POST = withHandler(async (request) => {
  const user = await requireAuth();
  const body = createCheckoutSchema.parse(await request.json());

  const paymentSettings = await paymentSettingsService.getPublic();
  if (!paymentSettings.isEnabled) {
    throw new AppError(
      ErrorCodes.VALIDATION,
      "Online checkout is temporarily unavailable. Please contact sales.",
      400,
    );
  }

  const order = await orderService.createManualOrder(user.id, body);

  return created({
    orderId: order.id,
    url: `/orders/${order.id}`,
    order: mapOrder(order),
    paymentSettings,
  });
});
