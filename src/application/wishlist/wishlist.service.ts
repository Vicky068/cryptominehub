import "server-only";

import { AppError, ErrorCodes } from "@/lib/errors";
import { mapProductListItem } from "@/domain/mappers/product-mapper";
import { wishlistRepository } from "@/infrastructure/database/repositories/wishlist-repository";

export const wishlistService = {
  async listForUser(userId: string) {
    const items = await wishlistRepository.findByUser(userId);
    return items.map((item) => mapProductListItem(item.product));
  },

  async add(userId: string, productId: string) {
    try {
      await wishlistRepository.create({
        user: { connect: { id: userId } },
        product: { connect: { id: productId } },
      });
      return { productId };
    } catch {
      throw new AppError(ErrorCodes.CONFLICT, "Product already in wishlist", 409);
    }
  },

  async remove(userId: string, productId: string) {
    await wishlistRepository.deleteByUserAndProduct(userId, productId);
    return { removed: true };
  },
};
