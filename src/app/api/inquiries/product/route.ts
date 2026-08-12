import { created } from "@/lib/api-response";
import { auth } from "@/lib/auth";
import { withHandler } from "@/middleware/with-handler";
import { inquiryService } from "@/services/inquiry-service";
import { createProductInquirySchema } from "@/validations/inquiry";

export const POST = withHandler(
  async (request) => {
    const body = createProductInquirySchema.parse(await request.json());
    const session = await auth();
    const inquiry = await inquiryService.createProductInquiry(body, session?.user?.id);
    return created(inquiry);
  },
  { limit: 12 },
);
