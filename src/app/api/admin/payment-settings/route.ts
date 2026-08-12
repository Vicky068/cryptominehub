import { success } from "@/lib/api-response";
import { requireAdmin } from "@/middleware/auth-guard";
import { withHandler } from "@/middleware/with-handler";
import { paymentSettingsService } from "@/services/payment-settings-service";
import { updatePaymentSettingsSchema } from "@/validations/payment-settings";

export const GET = withHandler(async () => {
  await requireAdmin();
  const settings = await paymentSettingsService.getPublic();
  return success(settings);
});

export const PATCH = withHandler(async (request) => {
  await requireAdmin();
  const body = updatePaymentSettingsSchema.parse(await request.json());
  const settings = await paymentSettingsService.update(body);
  return success(settings);
});
