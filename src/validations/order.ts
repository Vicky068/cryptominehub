import { z } from "zod";

export const checkoutItemSchema = z
  .object({
    productId: z.string().cuid().optional(),
    slug: z.string().min(1).optional(),
    quantity: z.number().int().positive().max(99),
  })
  .refine((item) => Boolean(item.productId || item.slug), {
    message: "Each item needs productId or slug",
  });

export const createCheckoutSchema = z.object({
  items: z.array(checkoutItemSchema).min(1),
  customerNote: z.string().max(2000).optional(),
  shippingAddress: z
    .object({
      line1: z.string().min(1),
      line2: z.string().optional(),
      city: z.string().min(1),
      state: z.string().optional(),
      postalCode: z.string().min(1),
      country: z.string().min(1),
    })
    .optional(),
});

export const updateOrderStatusSchema = z.object({
  status: z.enum(["PENDING", "PAID", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"]),
});

export const createReviewSchema = z.object({
  productId: z.string().cuid(),
  rating: z.number().int().min(1).max(5),
  comment: z.string().max(2000).optional(),
});
