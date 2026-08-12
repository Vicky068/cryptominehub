import { success } from "@/lib/api-response";
import { withHandler } from "@/middleware/with-handler";
import { paymentSettingsService } from "@/services/payment-settings-service";

export const GET = withHandler(async () => {
  const settings = await paymentSettingsService.getPublic();
  return success(settings);
});
