import type { InquiryType } from "@prisma/client";
import { z } from "zod";
import { success } from "@/lib/api-response";
import { requireAdmin } from "@/middleware/auth-guard";
import { withHandler } from "@/middleware/with-handler";
import { inquiryService } from "@/services/inquiry-service";
import { updateInquiryStatusSchema } from "@/validations/inquiry";

const listQuerySchema = z.object({
  type: z.enum(["CONTACT", "PRODUCT", "LISTING"]).optional(),
  limit: z.coerce.number().int().min(1).max(100).optional(),
});

export const GET = withHandler(async (request) => {
  await requireAdmin();
  const query = listQuerySchema.parse(Object.fromEntries(request.nextUrl.searchParams));
  const inquiries = await inquiryService.listForAdmin(query.limit ?? 50, query.type as InquiryType | undefined);
  return success(inquiries);
});

export const PATCH = withHandler(async (request) => {
  await requireAdmin();
  const input = updateInquiryStatusSchema.parse(await request.json());
  const inquiry = await inquiryService.updateStatus(input);
  return success(inquiry);
});
