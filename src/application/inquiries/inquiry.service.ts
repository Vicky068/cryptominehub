import "server-only";

import type { Inquiry, InquiryType } from "@prisma/client";
import { AppError, ErrorCodes } from "@/lib/errors";
import { prisma } from "@/infrastructure/database/prisma";
import type { InquiryPayload } from "@/types/inquiry";
import type {
  createContactInquirySchema,
  createProductInquirySchema,
  updateInquiryStatusSchema,
} from "@/validations/inquiry";
import type { z } from "zod";

type ContactInput = z.infer<typeof createContactInquirySchema>;
type ProductInput = z.infer<typeof createProductInquirySchema>;
type UpdateStatusInput = z.infer<typeof updateInquiryStatusSchema>;

function mapInquiry(row: Inquiry): InquiryPayload {
  return {
    id: row.id,
    type: row.type,
    status: row.status,
    name: row.name,
    email: row.email,
    phone: row.phone,
    firstName: row.firstName,
    lastName: row.lastName,
    subject: row.subject,
    message: row.message,
    quantity: row.quantity,
    destination: row.destination,
    contextTitle: row.contextTitle,
    productId: row.productId,
    listingId: row.listingId,
    createdAt: row.createdAt.toISOString(),
  };
}

function assertNotSpam(input: { companyWebsite?: string }) {
  if (input.companyWebsite) {
    throw new AppError(ErrorCodes.VALIDATION, "Invalid submission", 400);
  }
}

export const inquiryService = {
  async createContact(input: ContactInput, userId?: string) {
    assertNotSpam(input);

    const name = input.lastName?.trim()
      ? `${input.firstName} ${input.lastName}`.trim()
      : input.firstName.trim();
    const messageParts = [
      input.companyName?.trim() ? `Company: ${input.companyName.trim()}` : null,
      `Subject: ${input.subjectLine.trim()}`,
      input.message,
    ].filter(Boolean);
    const message = messageParts.join("\n\n");
    const row = await prisma.inquiry.create({
      data: {
        type: "CONTACT",
        name,
        email: input.email.toLowerCase(),
        phone: input.phone,
        firstName: input.firstName,
        lastName: input.lastName ?? null,
        subject: input.inquiryType,
        message,
        userId,
      },
    });

    return mapInquiry(row);
  },

  async createProductInquiry(input: ProductInput, userId?: string) {
    assertNotSpam(input);

    if (!input.productId && !input.listingId) {
      throw new AppError(ErrorCodes.VALIDATION, "Missing product or listing context", 400);
    }

    let type: InquiryType = "PRODUCT";
    let contextTitle = input.contextTitle;

    if (input.listingId) {
      type = "LISTING";
      const listing = await prisma.listing.findUnique({
        where: { id: input.listingId },
        include: { product: { select: { name: true } } },
      });
      if (!listing) {
        throw new AppError(ErrorCodes.NOT_FOUND, "Listing not found", 404);
      }
      contextTitle = contextTitle ?? `Used: ${listing.title || listing.product.name}`;
    } else if (input.productId) {
      const product = await prisma.product.findUnique({
        where: { id: input.productId },
        select: { name: true, isActive: true },
      });
      if (!product?.isActive) {
        throw new AppError(ErrorCodes.NOT_FOUND, "Product not found", 404);
      }
      contextTitle = contextTitle ?? product.name;
    }

    const row = await prisma.inquiry.create({
      data: {
        type,
        name: input.name,
        email: input.email.toLowerCase(),
        quantity: input.quantity,
        destination: input.destination,
        message: input.message,
        contextTitle,
        productId: input.productId,
        listingId: input.listingId,
        userId,
      },
    });

    return mapInquiry(row);
  },

  async listForAdmin(limit = 50, type?: InquiryType) {
    const rows = await prisma.inquiry.findMany({
      where: type ? { type } : undefined,
      orderBy: { createdAt: "desc" },
      take: limit,
    });
    return rows.map(mapInquiry);
  },

  async updateStatus(input: UpdateStatusInput) {
    const row = await prisma.inquiry.update({
      where: { id: input.inquiryId },
      data: { status: input.status },
    });
    return mapInquiry(row);
  },
};
