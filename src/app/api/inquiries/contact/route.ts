import { created } from "@/lib/api-response";
import { auth } from "@/lib/auth";
import { withHandler } from "@/middleware/with-handler";
import { inquiryService } from "@/services/inquiry-service";
import { createContactInquirySchema } from "@/validations/inquiry";

export const POST = withHandler(
  async (request) => {
    const body = createContactInquirySchema.parse(await request.json());
    const session = await auth();
    const inquiry = await inquiryService.createContact(body, session?.user?.id);
    return created(inquiry);
  },
  { limit: 8 },
);
