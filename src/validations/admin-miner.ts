import { z } from "zod";

const optionalImage = z
  .union([z.string().url(), z.string().regex(/^\/[a-zA-Z0-9/_.-]+$/), z.literal(""), z.null()])
  .optional()
  .transform((v) => (v === "" || v === null ? null : v));

export const adminMinerSpecSchema = z.object({
  algorithm: z.string().max(100).optional().nullable(),
  supportedCoins: z.array(z.string()).optional(),
  hashrate: z.coerce.number().optional().nullable(),
  hashrateUnit: z.string().max(20).optional().nullable(),
  hashrateValue: z.coerce.number().optional().nullable(),
  power: z.string().max(50).optional().nullable(),
  efficiency: z.string().max(50).optional().nullable(),
  coolingType: z.enum(["AIR", "HYDRO", "IMMERSION"]).optional().nullable(),
  profitability: z.string().max(100).optional().nullable(),
  profitabilityINR: z.coerce.number().optional().nullable(),
});

export const adminMinerBodySchema = z.object({
  name: z.string().min(1).max(300),
  slug: z.string().min(1).max(300).optional(),
  brand: z.string().min(1).max(100),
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
  minerSpec: adminMinerSpecSchema.optional(),
});

export const adminMinerListSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(200).default(50),
  search: z.string().optional(),
  isActive: z.coerce.boolean().optional(),
});
