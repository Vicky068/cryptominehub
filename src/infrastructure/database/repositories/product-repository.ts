import "server-only";

import type { Prisma, ProductType } from "@prisma/client";
import { prisma } from "@/infrastructure/database/prisma";
import type { productFilterSchema } from "@/validations/product";
import type { z } from "zod";

export type ProductFilters = z.infer<typeof productFilterSchema>;

function buildWhere(filters: ProductFilters): Prisma.ProductWhereInput {
  const where: Prisma.ProductWhereInput = {
    isActive: filters.isActive ?? true,
  };
  const and: Prisma.ProductWhereInput[] = [];

  if (filters.search) {
    and.push({
      OR: [
        { name: { contains: filters.search } },
        { brand: { contains: filters.search } },
        { slug: { contains: filters.search } },
        { shortDescription: { contains: filters.search } },
        { externalProductId: { contains: filters.search } },
      ],
    });
  }

  if (filters.brandIn && filters.brandIn.length > 0) {
    and.push({
      OR: filters.brandIn.map((brand) => ({
        brand: { equals: brand },
      })),
    });
  } else if (filters.brand) {
    where.brand = { equals: filters.brand };
  }

  if (and.length) where.AND = and;

  if (filters.category) {
    where.category = filters.category.toUpperCase().replace(/-/g, "_") as Prisma.EnumProductCategoryFilter;
  }

  if (filters.productTypeIn && filters.productTypeIn.length > 0) {
    where.productType = { in: filters.productTypeIn };
  } else if (filters.productType) {
    where.productType = filters.productType;
  }

  if (filters.isFeatured !== undefined) {
    where.isFeatured = filters.isFeatured;
  }

  if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
    where.price = {};
    if (filters.minPrice !== undefined) where.price.gte = filters.minPrice;
    if (filters.maxPrice !== undefined) where.price.lte = filters.maxPrice;
  }

  const minerSpecWhere: Prisma.MinerSpecWhereInput = {};

  if (filters.algorithm) {
    minerSpecWhere.algorithm = { equals: filters.algorithm };
  }

  if (filters.coolingType) {
    minerSpecWhere.coolingType = filters.coolingType;
  }

  if (filters.minHashrate !== undefined || filters.maxHashrate !== undefined) {
    minerSpecWhere.hashrateValue = {};
    if (filters.minHashrate !== undefined) minerSpecWhere.hashrateValue.gte = filters.minHashrate;
    if (filters.maxHashrate !== undefined) minerSpecWhere.hashrateValue.lte = filters.maxHashrate;
  }

  if (filters.minProfitability !== undefined) {
    minerSpecWhere.profitabilityINR = { gte: filters.minProfitability };
  }

  if (Object.keys(minerSpecWhere).length > 0) {
    where.minerSpec = { is: minerSpecWhere };
  }

  return where;
}

function buildOrderBy(sort: ProductFilters["sort"]): Prisma.ProductOrderByWithRelationInput[] {
  switch (sort) {
    case "price_asc":
      return [{ price: "asc" }];
    case "price_desc":
      return [{ price: "desc" }];
    case "hashrate_desc":
      return [{ minerSpec: { hashrateValue: "desc" } }];
    case "profit_desc":
      return [{ minerSpec: { profitabilityINR: "desc" } }];
    case "name":
      return [{ name: "asc" }];
    case "newest":
    default:
      return [{ createdAt: "desc" }];
  }
}

export const productRepository = {
  findMany(filters: ProductFilters) {
    const skip = (filters.page - 1) * filters.limit;
    const where = buildWhere(filters);

    return prisma.$transaction([
      prisma.product.findMany({
        where,
        include: { minerSpec: true },
        orderBy: buildOrderBy(filters.sort),
        skip,
        take: filters.limit,
      }),
      prisma.product.count({ where }),
    ]);
  },

  findBySlug(slug: string) {
    return prisma.product.findUnique({
      where: { slug },
      include: { minerSpec: true },
    });
  },

  findById(id: string) {
    return prisma.product.findUnique({
      where: { id },
      include: { minerSpec: true },
    });
  },

  findMinerById(id: string) {
    return prisma.product.findFirst({
      where: { id, productType: "MINER" },
      include: { minerSpec: true },
    });
  },

  findMinersForAdmin(filters: { page: number; limit: number; search?: string; isActive?: boolean }) {
    const skip = (filters.page - 1) * filters.limit;
    const where: Prisma.ProductWhereInput = { productType: "MINER" };

    if (filters.isActive !== undefined) {
      where.isActive = filters.isActive;
    }

    if (filters.search?.trim()) {
      where.OR = [
        { name: { contains: filters.search } },
        { brand: { contains: filters.search } },
        { slug: { contains: filters.search } },
      ];
    }

    return prisma.$transaction([
      prisma.product.findMany({
        where,
        include: { minerSpec: true },
        orderBy: { updatedAt: "desc" },
        skip,
        take: filters.limit,
      }),
      prisma.product.count({ where }),
    ]);
  },

  findPartById(id: string) {
    return prisma.product.findFirst({
      where: { id, productType: { in: ["ACCESSORY", "PART"] } },
      include: { minerSpec: true },
    });
  },

  findPartsForAdmin(filters: { page: number; limit: number; search?: string; isActive?: boolean }) {
    const skip = (filters.page - 1) * filters.limit;
    const where: Prisma.ProductWhereInput = { productType: { in: ["ACCESSORY", "PART"] } };

    if (filters.isActive !== undefined) {
      where.isActive = filters.isActive;
    }

    if (filters.search?.trim()) {
      where.OR = [
        { name: { contains: filters.search } },
        { brand: { contains: filters.search } },
        { slug: { contains: filters.search } },
      ];
    }

    return prisma.$transaction([
      prisma.product.findMany({
        where,
        include: { minerSpec: true },
        orderBy: { updatedAt: "desc" },
        skip,
        take: filters.limit,
      }),
      prisma.product.count({ where }),
    ]);
  },

  create(data: Prisma.ProductCreateInput) {
    return prisma.product.create({
      data,
      include: { minerSpec: true },
    });
  },

  update(id: string, data: Prisma.ProductUpdateInput) {
    return prisma.product.update({
      where: { id },
      data,
      include: { minerSpec: true },
    });
  },

  delete(id: string) {
    return prisma.product.delete({ where: { id } });
  },

  findByExternalId(externalProductId: string) {
    return prisma.product.findFirst({
      where: { externalProductId },
    });
  },

  async findMinerFacets() {
    const [brandRows, algorithmRows] = await Promise.all([
      prisma.product.findMany({
        where: { isActive: true, productType: "MINER" },
        distinct: ["brand"],
        select: { brand: true },
        orderBy: { brand: "asc" },
      }),
      prisma.minerSpec.findMany({
        where: {
          algorithm: { not: null },
          product: { isActive: true, productType: "MINER" },
        },
        distinct: ["algorithm"],
        select: { algorithm: true },
        orderBy: { algorithm: "asc" },
      }),
    ]);

    return {
      brands: brandRows.map((row) => row.brand).filter((brand) => brand.trim().length > 0),
      algorithms: algorithmRows
        .map((row) => row.algorithm)
        .filter((algorithm): algorithm is string => Boolean(algorithm?.trim())),
    };
  },

  async findPartsFacets() {
    const partProductTypes: ProductType[] = ["ACCESSORY", "PART"];
    const partWhere: Prisma.ProductWhereInput = {
      isActive: true,
      productType: { in: partProductTypes },
    };

    const [brandRows, categoryRows] = await Promise.all([
      prisma.product.findMany({
        where: partWhere,
        distinct: ["brand"],
        select: { brand: true },
        orderBy: { brand: "asc" },
      }),
      prisma.product.findMany({
        where: partWhere,
        distinct: ["category"],
        select: { category: true },
        orderBy: { category: "asc" },
      }),
    ]);

    return {
      brands: brandRows.map((row) => row.brand).filter((brand) => brand.trim().length > 0),
      categories: categoryRows.map((row) => row.category),
    };
  },
};
