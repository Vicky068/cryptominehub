import "server-only";

import { AppError, ErrorCodes } from "@/lib/errors";
import { mapListing } from "@/domain/mappers/listing-mapper";
import { listingRepository } from "@/infrastructure/database/repositories/listing-repository";
import { productRepository } from "@/infrastructure/database/repositories/product-repository";
import type { createListingSchema, listingFilterSchema, updateListingSchema } from "@/validations/listing";
import type { z } from "zod";

type CreateInput = z.infer<typeof createListingSchema>;
type UpdateInput = z.infer<typeof updateListingSchema>;
type Filters = z.infer<typeof listingFilterSchema>;

export const listingService = {
  async list(filters: Filters) {
    const [listings, total] = await listingRepository.findMany(filters);
    return {
      items: listings.map(mapListing),
      meta: {
        page: filters.page,
        limit: filters.limit,
        total,
        totalPages: Math.ceil(total / filters.limit),
      },
    };
  },

  async getById(id: string) {
    const listing = await listingRepository.findById(id);
    if (!listing) {
      throw new AppError(ErrorCodes.NOT_FOUND, "Listing not found", 404);
    }
    return mapListing(listing);
  },

  async create(userId: string, input: CreateInput) {
    const product = await productRepository.findById(input.productId);
    if (!product) {
      throw new AppError(ErrorCodes.NOT_FOUND, "Product not found", 404);
    }

    const listing = await listingRepository.create({
      title: input.title,
      description: input.description,
      condition: input.condition,
      price: input.price,
      images: input.images,
      location: input.location,
      user: { connect: { id: userId } },
      product: { connect: { id: input.productId } },
    });

    return mapListing(listing);
  },

  async update(id: string, userId: string, role: string, input: UpdateInput) {
    const listing = await listingRepository.findById(id);
    if (!listing) {
      throw new AppError(ErrorCodes.NOT_FOUND, "Listing not found", 404);
    }

    const isOwner = listing.userId === userId;
    const isAdmin = role === "ADMIN";

    if (!isOwner && !isAdmin) {
      throw new AppError(ErrorCodes.FORBIDDEN, "Cannot update this listing", 403);
    }

    if (input.isApproved !== undefined && !isAdmin) {
      throw new AppError(ErrorCodes.FORBIDDEN, "Only admins can approve listings", 403);
    }

    const updated = await listingRepository.update(id, {
      ...(input.title !== undefined && { title: input.title }),
      ...(input.description !== undefined && { description: input.description }),
      ...(input.condition !== undefined && { condition: input.condition }),
      ...(input.price !== undefined && { price: input.price }),
      ...(input.images !== undefined && { images: input.images }),
      ...(input.location !== undefined && { location: input.location }),
      ...(input.isSold !== undefined && { isSold: input.isSold }),
      ...(input.isApproved !== undefined && { isApproved: input.isApproved }),
    });

    return mapListing(updated);
  },
};
