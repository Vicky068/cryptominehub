import { decimalToNumber } from "@/lib/decimal";
import type { OrderPayload } from "@/types/api";
import type { Order, OrderItem, Product, User } from "@prisma/client";

type OrderWithItems = Order & {
  orderItems: (OrderItem & {
    product: Pick<Product, "id" | "name" | "slug" | "image">;
  })[];
};

export function mapOrder(order: OrderWithItems): OrderPayload {
  return {
    id: order.id,
    status: order.status,
    totalAmount: decimalToNumber(order.totalAmount) ?? 0,
    currency: order.currency,
    createdAt: order.createdAt.toISOString(),
    orderItems: order.orderItems.map((item) => ({
      id: item.id,
      quantity: item.quantity,
      price: decimalToNumber(item.price) ?? 0,
      product: item.product,
    })),
  };
}

export type AdminOrderPayload = OrderPayload & {
  paymentProvider: string | null;
  user: Pick<User, "id" | "email" | "name">;
};

export function mapAdminOrder(
  order: OrderWithItems & { user: Pick<User, "id" | "email" | "name"> },
): AdminOrderPayload {
  return {
    ...mapOrder(order),
    paymentProvider: order.paymentProvider,
    user: order.user,
  };
}
