import "server-only";

import type { Prisma } from "@prisma/client";
import { AppError, ErrorCodes } from "@/lib/errors";
import { mapProductDetail, mapProductListItem } from "@/domain/mappers/product-mapper";
import { slugify } from "@/lib/slug";
import { productRepository } from "@/infrastructure/database/repositories/product-repository";
import type { adminMinerBodySchema, adminMinerListSchema } from "@/validations/admin-miner";
import type { adminPartBodySchema, adminPartListSchema } from "@/validations/admin-part";
import type { createProductSchema, productFilterSchema, updateProductSchema } from "@/validations/product";
import type { z } from "zod";

type CreateInput = z.infer<typeof createProductSchema>;
type UpdateInput = z.infer<typeof updateProductSchema>;
type Filters = z.infer<typeof productFilterSchema>;
type AdminMinerInput = z.infer<typeof adminMinerBodySchema>;
type AdminMinerList = z.infer<typeof adminMinerListSchema>;
type AdminPartInput = z.infer<typeof adminPartBodySchema>;
type AdminPartList = z.infer<typeof adminPartListSchema>;

const PART_CATEGORIES = new Set(["CONTROL_BOARD", "HASHBOARD", "HYDRO_PART"]);

function resolvePartType(category?: AdminPartInput["category"], productType?: AdminPartInput["productType"]) {
  if (productType) return productType;
  if (category && PART_CATEGORIES.has(category)) return "PART" as const;
  return "ACCESSORY" as const;
}

function resolvePartCategory(
  category?: AdminPartInput["category"],
  productType?: AdminPartInput["productType"],
) {
  if (category) return category;
  return productType === "PART" ? "HASHBOARD" : "ACCESSORY";
}

function buildMinerSpecInput(
  minerSpec: CreateInput["minerSpec"],
): Prisma.MinerSpecCreateNestedOneWithoutProductInput | undefined {
  if (!minerSpec) return undefined;
  return {
    create: {
      algorithm: minerSpec.algorithm,
      supportedCoins: minerSpec.supportedCoins ?? [],
      hashrate: minerSpec.hashrate,
      hashrateUnit: minerSpec.hashrateUnit,
      hashrateValue: minerSpec.hashrateValue,
      power: minerSpec.power,
      efficiency: minerSpec.efficiency,
      coolingType: minerSpec.coolingType,
      profitability: minerSpec.profitability,
      profitabilityINR: minerSpec.profitabilityINR,
      releaseDate: minerSpec.releaseDate,
      noiseLevel: minerSpec.noiseLevel,
      voltage: minerSpec.voltage,
      dimensions: minerSpec.dimensions,
      weight: minerSpec.weight,
    },
  };
}

export const productService = {
  async list(filters: Filters) {
    const [products, total] = await productRepository.findMany(filters);
    return {
      items: products.map(mapProductListItem),
      meta: {
        page: filters.page,
        limit: filters.limit,
        total,
        totalPages: Math.ceil(total / filters.limit),
      },
    };
  },

  getMinerFacets() {
    return productRepository.findMinerFacets();
  },

  getPartsFacets() {
    return productRepository.findPartsFacets();
  },

  async getBySlug(slug: string) {
    const product = await productRepository.findBySlug(slug);
    if (!product) {
      throw new AppError(ErrorCodes.NOT_FOUND, "Product not found", 404);
    }
    return mapProductDetail(product);
  },

  async getById(id: string) {
    const product = await productRepository.findById(id);
    if (!product) {
      throw new AppError(ErrorCodes.NOT_FOUND, "Product not found", 404);
    }
    return mapProductListItem(product);
  },

  async create(input: CreateInput) {
    const slug = input.slug ?? slugify(input.name);
    const existing = await productRepository.findBySlug(slug);
    if (existing) {
      throw new AppError(ErrorCodes.CONFLICT, "Product slug already exists", 409);
    }

    const product = await productRepository.create({
      name: input.name,
      slug,
      brand: input.brand,
      productType: input.productType,
      category: input.category,
      description: input.description,
      shortDescription: input.shortDescription,
      image: input.image ?? undefined,
      images: input.images ?? [],
      price: input.price,
      discountedPrice: input.discountedPrice,
      currency: input.currency,
      stock: input.stock ?? 0,
      stockStatus: input.stockStatus,
      isActive: input.isActive,
      isFeatured: input.isFeatured,
      isDiscontinued: input.isDiscontinued,
      metaTitle: input.metaTitle,
      metaDescription: input.metaDescription,
      source: input.source,
      externalProductId: input.externalProductId,
      minerSpec: buildMinerSpecInput(input.minerSpec),
    });

    return mapProductListItem(product);
  },

  async update(id: string, input: UpdateInput) {
    await this.getById(id);

    const data: Prisma.ProductUpdateInput = {
      ...(input.name !== undefined && { name: input.name }),
      ...(input.brand !== undefined && { brand: input.brand }),
      ...(input.productType !== undefined && { productType: input.productType }),
      ...(input.category !== undefined && { category: input.category }),
      ...(input.description !== undefined && { description: input.description }),
      ...(input.shortDescription !== undefined && { shortDescription: input.shortDescription }),
      ...(input.image !== undefined && { image: input.image }),
      ...(input.images !== undefined && { images: input.images }),
      ...(input.price !== undefined && { price: input.price }),
      ...(input.discountedPrice !== undefined && { discountedPrice: input.discountedPrice }),
      ...(input.currency !== undefined && { currency: input.currency }),
      ...(input.stock !== undefined && { stock: input.stock }),
      ...(input.stockStatus !== undefined && { stockStatus: input.stockStatus }),
      ...(input.isActive !== undefined && { isActive: input.isActive }),
      ...(input.isFeatured !== undefined && { isFeatured: input.isFeatured }),
      ...(input.isDiscontinued !== undefined && { isDiscontinued: input.isDiscontinued }),
      ...(input.metaTitle !== undefined && { metaTitle: input.metaTitle }),
      ...(input.metaDescription !== undefined && { metaDescription: input.metaDescription }),
    };

    if (input.slug) {
      data.slug = input.slug;
    }

    if (input.minerSpec) {
      data.minerSpec = {
        upsert: {
          create: {
            algorithm: input.minerSpec.algorithm,
            supportedCoins: input.minerSpec.supportedCoins ?? [],
            hashrate: input.minerSpec.hashrate,
            hashrateUnit: input.minerSpec.hashrateUnit,
            hashrateValue: input.minerSpec.hashrateValue,
            power: input.minerSpec.power,
            efficiency: input.minerSpec.efficiency,
            coolingType: input.minerSpec.coolingType,
            profitability: input.minerSpec.profitability,
            profitabilityINR: input.minerSpec.profitabilityINR,
            releaseDate: input.minerSpec.releaseDate,
            noiseLevel: input.minerSpec.noiseLevel,
            voltage: input.minerSpec.voltage,
            dimensions: input.minerSpec.dimensions,
            weight: input.minerSpec.weight,
          },
          update: {
            algorithm: input.minerSpec.algorithm,
            supportedCoins: input.minerSpec.supportedCoins,
            hashrate: input.minerSpec.hashrate,
            hashrateUnit: input.minerSpec.hashrateUnit,
            hashrateValue: input.minerSpec.hashrateValue,
            power: input.minerSpec.power,
            efficiency: input.minerSpec.efficiency,
            coolingType: input.minerSpec.coolingType,
            profitability: input.minerSpec.profitability,
            profitabilityINR: input.minerSpec.profitabilityINR,
            releaseDate: input.minerSpec.releaseDate,
            noiseLevel: input.minerSpec.noiseLevel,
            voltage: input.minerSpec.voltage,
            dimensions: input.minerSpec.dimensions,
            weight: input.minerSpec.weight,
          },
        },
      };
    }

    const product = await productRepository.update(id, data);
    return mapProductListItem(product);
  },

  async remove(id: string) {
    await this.getById(id);
    await productRepository.delete(id);
    return { deleted: true };
  },

  async listMinersForAdmin(filters: AdminMinerList) {
    const [products, total] = await productRepository.findMinersForAdmin(filters);
    return {
      items: products.map(mapProductListItem),
      meta: {
        page: filters.page,
        limit: filters.limit,
        total,
        totalPages: Math.ceil(total / filters.limit),
      },
    };
  },

  async getMinerForAdmin(id: string) {
    const product = await productRepository.findMinerById(id);
    if (!product) {
      throw new AppError(ErrorCodes.NOT_FOUND, "Miner not found", 404);
    }
    return {
      ...mapProductListItem(product),
      description: product.description,
    };
  },

  async createMiner(input: AdminMinerInput) {
    return this.create({
      ...input,
      productType: "MINER",
      category: "MINER",
      currency: "USD",
      description: input.description ?? undefined,
      shortDescription: input.shortDescription ?? undefined,
      image: input.image ?? undefined,
      images: input.images?.filter((url): url is string => Boolean(url)) ?? undefined,
      price: input.price ?? undefined,
      discountedPrice: input.discountedPrice ?? undefined,
      minerSpec: input.minerSpec
        ? {
            ...input.minerSpec,
            algorithm: input.minerSpec.algorithm ?? undefined,
            hashrate: input.minerSpec.hashrate ?? undefined,
            hashrateUnit: input.minerSpec.hashrateUnit ?? undefined,
            hashrateValue: input.minerSpec.hashrateValue ?? undefined,
            power: input.minerSpec.power ?? undefined,
            efficiency: input.minerSpec.efficiency ?? undefined,
            coolingType: input.minerSpec.coolingType ?? undefined,
            profitability: input.minerSpec.profitability ?? undefined,
            profitabilityINR: input.minerSpec.profitabilityINR ?? undefined,
          }
        : undefined,
    });
  },

  async updateMiner(id: string, input: Partial<AdminMinerInput>) {
    await this.getMinerForAdmin(id);
    return this.update(id, {
      ...input,
      description: input.description ?? undefined,
      shortDescription: input.shortDescription ?? undefined,
      image: input.image ?? undefined,
      images: input.images?.filter((url): url is string => Boolean(url)) ?? undefined,
      price: input.price ?? undefined,
      discountedPrice: input.discountedPrice ?? undefined,
      minerSpec: input.minerSpec
        ? {
            ...input.minerSpec,
            algorithm: input.minerSpec.algorithm ?? undefined,
            hashrate: input.minerSpec.hashrate ?? undefined,
            hashrateUnit: input.minerSpec.hashrateUnit ?? undefined,
            hashrateValue: input.minerSpec.hashrateValue ?? undefined,
            power: input.minerSpec.power ?? undefined,
            efficiency: input.minerSpec.efficiency ?? undefined,
            coolingType: input.minerSpec.coolingType ?? undefined,
            profitability: input.minerSpec.profitability ?? undefined,
            profitabilityINR: input.minerSpec.profitabilityINR ?? undefined,
          }
        : undefined,
    });
  },

  async removeMiner(id: string) {
    await this.getMinerForAdmin(id);
    await productRepository.delete(id);
    return { deleted: true };
  },

  async listPartsForAdmin(filters: AdminPartList) {
    const [products, total] = await productRepository.findPartsForAdmin(filters);
    return {
      items: products.map(mapProductListItem),
      meta: {
        page: filters.page,
        limit: filters.limit,
        total,
        totalPages: Math.ceil(total / filters.limit),
      },
    };
  },

  async getPartForAdmin(id: string) {
    const product = await productRepository.findPartById(id);
    if (!product) {
      throw new AppError(ErrorCodes.NOT_FOUND, "Part not found", 404);
    }
    return {
      ...mapProductListItem(product),
      description: product.description,
    };
  },

  async createPart(input: AdminPartInput) {
    const productType = resolvePartType(input.category, input.productType);
    const category = resolvePartCategory(input.category, productType);

    return this.create({
      ...input,
      productType,
      category,
      currency: "USD",
      description: input.description ?? undefined,
      shortDescription: input.shortDescription ?? undefined,
      image: input.image ?? undefined,
      images: input.images?.filter((url): url is string => Boolean(url)) ?? undefined,
      price: input.price ?? undefined,
      discountedPrice: input.discountedPrice ?? undefined,
    });
  },

  async updatePart(id: string, input: Partial<AdminPartInput>) {
    await this.getPartForAdmin(id);

    const productType =
      input.productType ?? (input.category ? resolvePartType(input.category) : undefined);
    const category =
      input.category ?? (productType ? resolvePartCategory(undefined, productType) : undefined);

    return this.update(id, {
      ...input,
      ...(productType ? { productType } : {}),
      ...(category ? { category } : {}),
      description: input.description ?? undefined,
      shortDescription: input.shortDescription ?? undefined,
      image: input.image ?? undefined,
      images: input.images?.filter((url): url is string => Boolean(url)) ?? undefined,
      price: input.price ?? undefined,
      discountedPrice: input.discountedPrice ?? undefined,
    });
  },

  async removePart(id: string) {
    await this.getPartForAdmin(id);
    await productRepository.delete(id);
    return { deleted: true };
  },
};
