import { success } from "@/lib/api-response";
import { AppError, ErrorCodes } from "@/lib/errors";
import { saveUploadedImages } from "@/lib/save-uploaded-images";
import { requireAdmin } from "@/middleware/auth-guard";
import { withHandler } from "@/middleware/with-handler";
import { paymentSettingsService } from "@/services/payment-settings-service";

const MAX_BYTES = 4 * 1024 * 1024;

export const POST = withHandler(
  async (request) => {
    await requireAdmin();

    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      throw new AppError(ErrorCodes.VALIDATION, "Image file is required", 422);
    }

    const [url] = await saveUploadedImages([file], {
      subdir: "payment",
      maxCount: 1,
      maxBytes: MAX_BYTES,
      required: true,
    });

    const settings = await paymentSettingsService.update({ qrCodeUrl: url });

    return success({ url, settings });
  },
  { rateLimit: false },
);
