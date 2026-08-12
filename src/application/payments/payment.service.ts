import "server-only";

import { AppError, ErrorCodes } from "@/lib/errors";
import { decimalToNumber } from "@/lib/decimal";
import { getStripe } from "@/lib/stripe";
import { prisma } from "@/infrastructure/database/prisma";
import { orderRepository } from "@/infrastructure/database/repositories/order-repository";
import { productRepository } from "@/infrastructure/database/repositories/product-repository";
import type { createCheckoutSchema } from "@/validations/order";
import type { z } from "zod";

type CheckoutInput = z.infer<typeof createCheckoutSchema>;

export const paymentService = {
  async createCheckoutSession(userId: string, input: CheckoutInput) {
    const stripe = getStripe();
    const lineItems: NonNullable<
      Parameters<ReturnType<typeof getStripe>["checkout"]["sessions"]["create"]>[0]
    >["line_items"] = [];
    let total = 0;

    for (const item of input.items) {
      const product = item.productId
        ? await productRepository.findById(item.productId)
        : await productRepository.findBySlug(item.slug!);
      if (!product || !product.isActive) {
        throw new AppError(ErrorCodes.NOT_FOUND, "Product not found", 404);
      }

      const unitPrice = decimalToNumber(product.discountedPrice ?? product.price);
      if (unitPrice === null || unitPrice <= 0) {
        throw new AppError(ErrorCodes.VALIDATION, `${product.name} is not available for purchase`, 400);
      }

      if (product.stock < item.quantity) {
        throw new AppError(ErrorCodes.VALIDATION, `Insufficient stock for ${product.name}`, 400);
      }

      total += unitPrice * item.quantity;

      lineItems.push({
        quantity: item.quantity,
        price_data: {
          currency: product.currency.toLowerCase(),
          unit_amount: Math.round(unitPrice * 100),
          product_data: {
            name: product.name,
            images: product.image ? [product.image] : undefined,
            metadata: { productId: product.id },
          },
        },
      });
    }

    const order = await orderRepository.create({
      user: { connect: { id: userId } },
      totalAmount: total,
      currency: "USD",
      status: "PENDING",
      paymentProvider: "stripe",
      shippingAddress: input.shippingAddress,
      orderItems: {
        create: await Promise.all(
          input.items.map(async (item) => {
            const product = item.productId
              ? await productRepository.findById(item.productId)
              : await productRepository.findBySlug(item.slug!);
            const price = decimalToNumber(product!.discountedPrice ?? product!.price)!;
            return {
              product: { connect: { id: product!.id } },
              quantity: item.quantity,
              price,
            };
          }),
        ),
      },
    });

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: undefined,
      line_items: lineItems,
      success_url: `${process.env.AUTH_URL}/orders/${order.id}?success=1`,
      cancel_url: `${process.env.AUTH_URL}/cart?cancelled=1`,
      metadata: { orderId: order.id, userId },
    });

    await orderRepository.updateStatus(order.id, "PENDING", {
      paymentIntentId:
        typeof session.payment_intent === "string" ? session.payment_intent : session.id,
    });

    return { sessionId: session.id, url: session.url, orderId: order.id };
  },

  async handleStripeWebhook(rawBody: string, signature: string) {
    const stripe = getStripe();
    const secret = process.env.STRIPE_WEBHOOK_SECRET;
    if (!secret) throw new Error("STRIPE_WEBHOOK_SECRET is not configured");

    const event = stripe.webhooks.constructEvent(rawBody, signature, secret);

    if (event.type === "checkout.session.completed") {
      const session = event.data.object;
      const orderId = session.metadata?.orderId;
      if (!orderId) return { received: true };

      const order = await orderRepository.findById(orderId);
      if (!order) return { received: true };

      await prisma.$transaction(async (tx) => {
        await tx.order.update({
          where: { id: orderId },
          data: {
            status: "PAID",
            paymentIntentId:
              typeof session.payment_intent === "string" ? session.payment_intent : undefined,
          },
        });

        for (const item of order.orderItems) {
          await tx.product.update({
            where: { id: item.productId },
            data: { stock: { decrement: item.quantity } },
          });
        }
      });
    }

    if (event.type === "checkout.session.expired") {
      const orderId = event.data.object.metadata?.orderId;
      if (orderId) {
        await orderRepository.updateStatus(orderId, "CANCELLED");
      }
    }

    return { received: true };
  },
};
