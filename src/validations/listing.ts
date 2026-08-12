import { z } from "zod";

const listingImageUrl = z.union([
  z.string().url(),
  z.string().regex(/^\/uploads\/listings\/[a-zA-Z0-9_.-]+$/),
]);

export const createListingFieldsSchema = z.object({
  productId: z.string().cuid(),
  title: z.string().min(3).max(200),
  description: z.string().max(5000).optional(),
  condition: z.enum(["NEW", "USED", "REFURBISHED"]),
  price: z.number().positive(),
  location: z.string().max(200).optional(),
});

export const createListingSchema = createListingFieldsSchema.extend({
  images: z.array(listingImageUrl).min(1).max(12),
});

export const updateListingSchema = z.object({
  title: z.string().min(3).max(200).optional(),
  description: z.string().max(5000).optional(),
  condition: z.enum(["NEW", "USED", "REFURBISHED"]).optional(),
  price: z.number().positive().optional(),
  images: z.array(listingImageUrl).min(1).max(12).optional(),
  location: z.string().max(200).optional(),
  isSold: z.boolean().optional(),
  isApproved: z.boolean().optional(),
});

export const listingFilterSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(24),
  userId: z.string().cuid().optional(),
  productId: z.string().cuid().optional(),
  approvedOnly: z.coerce.boolean().optional().default(true),
  includeSold: z.coerce.boolean().optional().default(false),
  minPrice: z.coerce.number().optional(),
  maxPrice: z.coerce.number().optional(),
  condition: z.enum(["NEW", "USED", "REFURBISHED"]).optional(),
});
