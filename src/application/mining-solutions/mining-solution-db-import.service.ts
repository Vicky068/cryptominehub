import "server-only";

import { readFile } from "fs/promises";
import path from "path";
import type { Prisma, SolutionType } from "@prisma/client";
import { prisma } from "@/infrastructure/database/prisma";
import { asStringArray } from "@/lib/json-arrays";
import { slugify } from "@/lib/slug";

export type DbMiningSolutionRecord = {
  name: string;
  slug?: string;
  sku?: string | null;
  model?: string | null;
  brand?: string | null;
  solutionType: SolutionType;
  series?: string | null;
  scale?: string | null;
  category?: string | null;
  categories?: string[];
  description?: string | null;
  shortDescription?: string | null;
  features?: string[];
  faqs?: unknown;
  specs?: Record<string, string> | null;
  attributes?: Record<string, unknown> | null;
  image?: string | null;
  images?: string[];
  price?: number | null;
  priceMin?: number | null;
  priceMax?: number | null;
  currency?: string | null;
  onSale?: boolean;
  stockLabel?: string | null;
  isInStock?: boolean;
  isOnBackorder?: boolean;
  dimensions?: string | null;
  weight?: string | null;
  power?: string | null;
  cooling?: string | null;
  noise?: string | null;
  warranty?: string | null;
  isActive?: boolean;
  source?: string | null;
  sourceUrl?: string | null;
  externalProductId?: string | null;
};

type ImportResult = {
  created: number;
  updated: number;
  skipped: number;
  errors: string[];
};

async function syncSolutionProduct(solution: {
  id: string;
  slug: string;
  name: string;
  brand: string;
  description: string | null;
  shortDescription: string | null;
  image: string | null;
  images: unknown;
  price: Prisma.Decimal | number | null;
  currency: string;
  isInStock: boolean;
  isOnBackorder: boolean;
  source: string | null;
  externalProductId: string | null;
  productId: string | null;
}): Promise<string> {
  const stockStatus = solution.isOnBackorder
    ? "PREORDER"
    : solution.isInStock
      ? "IN_STOCK"
      : "OUT_OF_STOCK";

  const productData = {
    name: solution.name,
    slug: solution.slug,
    brand: solution.brand,
    productType: "SOLUTION" as const,
    category: "MINING_SOLUTION" as const,
    description: solution.description,
    shortDescription: solution.shortDescription,
    image: solution.image,
    images: asStringArray(solution.images),
    price: solution.price,
    currency: solution.currency || "USD",
    stock: solution.isInStock ? 100 : 0,
    stockStatus: stockStatus as "IN_STOCK" | "OUT_OF_STOCK" | "PREORDER",
    isActive: true,
    source: solution.source,
    externalProductId: solution.externalProductId
      ? `solution:${solution.externalProductId}`
      : `solution-slug:${solution.slug}`,
  };

  if (solution.productId) {
    await prisma.product.update({ where: { id: solution.productId }, data: productData });
    return solution.productId;
  }

  const existingBySlug = await prisma.product.findUnique({ where: { slug: solution.slug } });
  if (existingBySlug) {
    await prisma.product.update({ where: { id: existingBySlug.id }, data: productData });
    await prisma.miningSolution.update({
      where: { id: solution.id },
      data: { productId: existingBySlug.id },
    });
    return existingBySlug.id;
  }

  const created = await prisma.product.create({ data: productData });
  await prisma.miningSolution.update({
    where: { id: solution.id },
    data: { productId: created.id },
  });
  return created.id;
}

export async function importDbMiningSolutions(
  filePath = path.join(process.cwd(), "data", "mining-solutions.json"),
): Promise<ImportResult> {
  const records = JSON.parse(await readFile(filePath, "utf8")) as DbMiningSolutionRecord[];
  if (!Array.isArray(records)) throw new Error("mining-solutions.json must be an array");

  const result: ImportResult = { created: 0, updated: 0, skipped: 0, errors: [] };

  for (const record of records) {
    try {
      const name = record.name?.trim();
      if (!name || !record.solutionType) {
        result.skipped += 1;
        continue;
      }

      const slug = slugify(record.slug || name);
      const data: Prisma.MiningSolutionCreateInput = {
        name,
        slug,
        sku: record.sku ?? null,
        model: record.model ?? null,
        brand: record.brand?.trim() || "Apexto",
        solutionType: record.solutionType,
        series: record.series ?? null,
        scale: record.scale ?? null,
        category: record.category ?? null,
        categories: record.categories ?? [],
        description: record.description ?? null,
        shortDescription: record.shortDescription ?? null,
        features: record.features ?? [],
        faqs: (record.faqs as Prisma.InputJsonValue) ?? undefined,
        specs: (record.specs as Prisma.InputJsonValue) ?? undefined,
        attributes: (record.attributes as Prisma.InputJsonValue) ?? undefined,
        image: record.image ?? null,
        images: record.images ?? [],
        price: record.price ?? null,
        priceMin: record.priceMin ?? null,
        priceMax: record.priceMax ?? null,
        currency: record.currency || "USD",
        onSale: Boolean(record.onSale),
        stockLabel: record.stockLabel ?? null,
        isInStock: record.isInStock !== false,
        isOnBackorder: Boolean(record.isOnBackorder),
        dimensions: record.dimensions ?? null,
        weight: record.weight ?? null,
        power: record.power ?? null,
        cooling: record.cooling ?? null,
        noise: record.noise ?? null,
        warranty: record.warranty ?? null,
        isActive: record.isActive !== false,
        source: record.source ?? "apextomining.com",
        sourceUrl: record.sourceUrl ?? null,
        externalProductId: record.externalProductId ?? null,
      };

      const existing = await prisma.miningSolution.findFirst({
        where: {
          OR: [
            { slug },
            ...(data.externalProductId ? [{ externalProductId: data.externalProductId }] : []),
          ],
        },
      });

      let solutionId: string;
      if (!existing) {
        const created = await prisma.miningSolution.create({ data });
        solutionId = created.id;
        result.created += 1;
      } else {
        await prisma.miningSolution.update({
          where: { id: existing.id },
          data: {
            name: data.name,
            slug: data.slug,
            sku: data.sku,
            model: data.model,
            brand: data.brand,
            solutionType: data.solutionType,
            series: data.series,
            scale: data.scale,
            category: data.category,
            categories: data.categories,
            description: data.description,
            shortDescription: data.shortDescription,
            features: data.features,
            faqs: data.faqs,
            specs: data.specs,
            attributes: data.attributes,
            image: data.image,
            images: data.images,
            price: data.price,
            priceMin: data.priceMin,
            priceMax: data.priceMax,
            currency: data.currency,
            onSale: data.onSale,
            stockLabel: data.stockLabel,
            isInStock: data.isInStock,
            isOnBackorder: data.isOnBackorder,
            dimensions: data.dimensions,
            weight: data.weight,
            power: data.power,
            cooling: data.cooling,
            noise: data.noise,
            warranty: data.warranty,
            isActive: data.isActive,
            source: data.source,
            sourceUrl: data.sourceUrl,
            externalProductId: data.externalProductId,
          },
        });
        solutionId = existing.id;
        result.updated += 1;
      }

      const solution = await prisma.miningSolution.findUniqueOrThrow({ where: { id: solutionId } });
      await syncSolutionProduct(solution);
    } catch (error) {
      result.skipped += 1;
      result.errors.push(
        `${record.slug || record.name}: ${error instanceof Error ? error.message : String(error)}`,
      );
    }
  }

  return result;
}
