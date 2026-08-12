import "server-only";

import { prisma } from "@/infrastructure/database/prisma";
import type { OrderStatus, Prisma } from "@prisma/client";

export const orderRepository = {
  findById(id: string) {
    return prisma.order.findUnique({
      where: { id },
      include: {
        orderItems: {
          include: {
            product: { select: { id: true, name: true, slug: true, image: true } },
          },
        },
      },
    });
  },

  findByUser(userId: string) {
    return prisma.order.findMany({
      where: { userId },
      include: {
        orderItems: {
          include: {
            product: { select: { id: true, name: true, slug: true, image: true } },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });
  },

  create(data: Prisma.OrderCreateInput) {
    return prisma.order.create({
      data,
      include: {
        orderItems: {
          include: {
            product: { select: { id: true, name: true, slug: true, image: true } },
          },
        },
      },
    });
  },

  updateStatus(id: string, status: OrderStatus, extra?: Prisma.OrderUpdateInput) {
    return prisma.order.update({
      where: { id },
      data: { status, ...extra },
      include: {
        orderItems: {
          include: {
            product: { select: { id: true, name: true, slug: true, image: true } },
          },
        },
        user: { select: { id: true, email: true, name: true } },
      },
    });
  },

  findAll(limit = 50) {
    return prisma.order.findMany({
      take: limit,
      orderBy: { createdAt: "desc" },
      include: {
        orderItems: {
          include: {
            product: { select: { id: true, name: true, slug: true, image: true } },
          },
        },
        user: { select: { id: true, email: true, name: true } },
      },
    });
  },
};
