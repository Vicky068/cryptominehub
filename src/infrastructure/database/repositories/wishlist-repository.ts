import "server-only";

import type { Prisma } from "@prisma/client";
import { prisma } from "@/infrastructure/database/prisma";

export const wishlistRepository = {
  findByUser(userId: string) {
    return prisma.wishlist.findMany({
      where: { userId },
      include: { product: { include: { minerSpec: true } } },
      orderBy: { createdAt: "desc" },
    });
  },

  create(data: Prisma.WishlistCreateInput) {
    return prisma.wishlist.create({ data });
  },

  deleteByUserAndProduct(userId: string, productId: string) {
    return prisma.wishlist.delete({
      where: { userId_productId: { userId, productId } },
    });
  },
};
