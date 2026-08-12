import { z } from "zod";

const optionalImage = z
  .union([z.string().url(), z.string().regex(/^\/[a-zA-Z0-9/_.-]+$/), z.literal(""), z.null()])
  .optional()
  .transform((v) => (v === "" || v === null ? null : v));

export const adminPartBodySchema = z.object({
  name: z.string().min(1).max(300),
  slug: z.string().min(1).max(300).optional(),
  brand: z.string().min(1).max(100),
  productType: z.enum(["ACCESSORY", "PART"]).optional(),
  category: z
    .enum(["PSU", "FAN", "CABLE", "CONTROL_BOARD", "HASHBOARD", "HYDRO_PART", "ACCESSORY"])
    .optional(),
  description: z.string().max(10000).optional().nullable(),
  shortDescription: z.string().max(500).optional().nullable(),
  image: optionalImage,
  images: z.array(optionalImage).max(8).optional(),
  price: z.coerce.number().nonnegative().optional().nullable(),
  discountedPrice: z.coerce.number().nonnegative().optional().nullable(),
  stock: z.coerce.number().int().nonnegative().optional(),
  stockStatus: z.enum(["IN_STOCK", "OUT_OF_STOCK", "PREORDER"]).optional(),
  isActive: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
});

export const adminPartListSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(200).default(50),
  search: z.string().optional(),
  isActive: z.coerce.boolean().optional(),
});
