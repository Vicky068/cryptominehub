import "server-only";

import { AppError, ErrorCodes } from "@/lib/errors";
import { decimalToNumber } from "@/lib/decimal";
import { orderRepository } from "@/infrastructure/database/repositories/order-repository";
import { productRepository } from "@/infrastructure/database/repositories/product-repository";
import type { createCheckoutSchema } from "@/validations/order";
import type { z } from "zod";

type CheckoutInput = z.infer<typeof createCheckoutSchema>;

async function resolveCheckoutProduct(item: CheckoutInput["items"][number]) {
  if (item.productId) {
    const byId = await productRepository.findById(item.productId);
    if (byId) return byId;
  }

  if (item.slug) {
    return productRepository.findBySlug(item.slug);
  }

  return null;
}

export const orderService = {
  async createManualOrder(userId: string, input: CheckoutInput) {
    const lineItems: { productId: string; quantity: number; price: number; currency: string }[] = [];

    for (const item of input.items) {
      const product = await resolveCheckoutProduct(item);

      if (!product || !product.isActive) {
        const label = item.slug ?? item.productId ?? "item";
        throw new AppError(
          ErrorCodes.NOT_FOUND,
          `Product not found or unavailable: ${label}. Remove it from your cart and add it again from the catalog.`,
          404,
        );
      }

      const unitPrice = decimalToNumber(product.discountedPrice ?? product.price);
      if (unitPrice === null || unitPrice <= 0) {
        throw new AppError(
          ErrorCodes.VALIDATION,
          `${product.name} is not available for direct purchase — contact us for a quote`,
          400,
        );
      }

      if (product.stock < item.quantity) {
        throw new AppError(ErrorCodes.VALIDATION, `Insufficient stock for ${product.name}`, 400);
      }

      lineItems.push({
        productId: product.id,
        quantity: item.quantity,
        price: unitPrice,
        currency: product.currency,
      });
    }

    const currency = lineItems[0]?.currency ?? "USD";
    const total = lineItems.reduce((sum, line) => sum + line.price * line.quantity, 0);

    const order = await orderRepository.create({
      user: { connect: { id: userId } },
      totalAmount: total,
      currency,
      status: "PENDING",
      paymentProvider: "manual",
      shippingAddress: input.shippingAddress ?? undefined,
      orderItems: {
        create: lineItems.map((line) => ({
          product: { connect: { id: line.productId } },
          quantity: line.quantity,
          price: line.price,
        })),
      },
    });

    return order;
  },

  async getForUser(userId: string, orderId: string) {
    const order = await orderRepository.findById(orderId);
    if (!order || order.userId !== userId) {
      throw new AppError(ErrorCodes.NOT_FOUND, "Order not found", 404);
    }
    return order;
  },
};
