import "server-only";

import { AppError, ErrorCodes } from "@/lib/errors";
import { reviewRepository } from "@/infrastructure/database/repositories/review-repository";

export const reviewService = {
  async create(input: {
    userId: string;
    productId: string;
    rating: number;
    comment?: string;
  }) {
    try {
      return await reviewRepository.create({
        user: { connect: { id: input.userId } },
        product: { connect: { id: input.productId } },
        rating: input.rating,
        comment: input.comment,
      });
    } catch {
      throw new AppError(ErrorCodes.CONFLICT, "You already reviewed this product", 409);
    }
  },
};
