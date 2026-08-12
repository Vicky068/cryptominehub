import "server-only";

import type { Prisma } from "@prisma/client";
import { prisma } from "@/infrastructure/database/prisma";

export const reviewRepository = {
  create(data: Prisma.ReviewCreateInput) {
    return prisma.review.create({ data });
  },
};
