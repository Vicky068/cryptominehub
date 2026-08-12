import { created } from "@/lib/api-response";
import { reviewService } from "@/application/reviews/review.service";
import { requireAuth } from "@/middleware/auth-guard";
import { withHandler } from "@/middleware/with-handler";
import { createReviewSchema } from "@/validations/order";

export const POST = withHandler(async (request) => {
  const user = await requireAuth();
  const body = createReviewSchema.parse(await request.json());

  const review = await reviewService.create({
    userId: user.id,
    productId: body.productId,
    rating: body.rating,
    comment: body.comment,
  });

  return created(review);
});
