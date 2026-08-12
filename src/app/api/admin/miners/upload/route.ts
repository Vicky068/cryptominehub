import { success } from "@/lib/api-response";
import { saveUploadedImages } from "@/lib/save-uploaded-images";
import { requireAdmin } from "@/middleware/auth-guard";
import { withHandler } from "@/middleware/with-handler";

export const POST = withHandler(
  async (request) => {
    await requireAdmin();
    const formData = await request.formData();
    const files = formData.getAll("images").filter((entry): entry is File => entry instanceof File);
    const urls = await saveUploadedImages(files, { subdir: "products", maxCount: 8, required: true });
    return success({ urls });
  },
  { rateLimit: false },
);
