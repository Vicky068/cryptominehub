import "server-only";

import type { Prisma } from "@prisma/client";
import { prisma } from "@/infrastructure/database/prisma";
import type { listingFilterSchema } from "@/validations/listing";
import type { z } from "zod";

export type ListingFilters = z.infer<typeof listingFilterSchema>;

const listingInclude = {
  user: { select: { id: true, name: true, image: true, company: true } },
  product: { include: { minerSpec: true } },
} satisfies Prisma.ListingInclude;

export const listingRepository = {
  findMany(filters: ListingFilters) {
    const skip = (filters.page - 1) * filters.limit;
    const where: Prisma.ListingWhereInput = {};

    if (filters.userId) where.userId = filters.userId;
    if (filters.productId) where.productId = filters.productId;
    if (filters.condition) where.condition = filters.condition;
    if (filters.approvedOnly) where.isApproved = true;
    if (!filters.includeSold) where.isSold = false;

    if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
      where.price = {};
      if (filters.minPrice !== undefined) where.price.gte = filters.minPrice;
      if (filters.maxPrice !== undefined) where.price.lte = filters.maxPrice;
    }

    return prisma.$transaction([
      prisma.listing.findMany({
        where,
        include: listingInclude,
        orderBy: { createdAt: "desc" },
        skip,
        take: filters.limit,
      }),
      prisma.listing.count({ where }),
    ]);
  },

  findById(id: string) {
    return prisma.listing.findUnique({
      where: { id },
      include: listingInclude,
    });
  },

  create(data: Prisma.ListingCreateInput) {
    return prisma.listing.create({
      data,
      include: listingInclude,
    });
  },

  update(id: string, data: Prisma.ListingUpdateInput) {
    return prisma.listing.update({
      where: { id },
      data,
      include: listingInclude,
    });
  },
};
