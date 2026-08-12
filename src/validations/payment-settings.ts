import { z } from "zod";

const optionalUrl = z
  .union([
    z.string().url(),
    z.string().regex(/^\/[a-zA-Z0-9/_.-]+$/),
    z.literal(""),
    z.null(),
  ])
  .optional()
  .transform((v) => (v === "" || v === null ? null : v));

const optionalEmail = z
  .union([z.string().email(), z.literal(""), z.null()])
  .optional()
  .transform((v) => (v === "" || v === null ? null : v));

export const updatePaymentSettingsSchema = z.object({
  isEnabled: z.boolean().optional(),
  instructions: z.string().max(5000).optional().nullable(),
  upiId: z.string().max(200).optional().nullable(),
  qrCodeUrl: optionalUrl,
  bankName: z.string().max(200).optional().nullable(),
  accountName: z.string().max(200).optional().nullable(),
  accountNumber: z.string().max(100).optional().nullable(),
  ifscCode: z.string().max(50).optional().nullable(),
  swiftCode: z.string().max(50).optional().nullable(),
  supportEmail: optionalEmail,
  supportPhone: z.string().max(50).optional().nullable(),
});
