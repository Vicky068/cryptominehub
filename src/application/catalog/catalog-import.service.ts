import "server-only";

import { readFile } from "fs/promises";
import path from "path";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/infrastructure/database/prisma";
import { slugify } from "@/lib/slug";
import type { DbProductRecord } from "@/domain/catalog/db-product.types";

export type { DbProductRecord } from "@/domain/catalog/db-product.types";

type ImportResult = {
  created: number;
  updated: number;
  skipped: number;
  errors: string[];
};

export async function importDbProducts(
  filePath = path.join(process.cwd(), "data", "products.json"),
): Promise<ImportResult> {
  const fileRaw = JSON.parse(await readFile(filePath, "utf8")) as DbProductRecord[] | { products: DbProductRecord[] };
  const raw = Array.isArray(fileRaw) ? fileRaw : fileRaw.products;
  if (!Array.isArray(raw)) throw new Error("Catalog file must be an array or { products: [] }");

  const result: ImportResult = { created: 0, updated: 0, skipped: 0, errors: [] };

  for (const record of raw) {
    try {
      if (!record.name?.trim() || !record.brand?.trim()) {
        result.skipped += 1;
        continue;
      }

      const slug = slugify(record.slug || record.name);
      const data: Prisma.ProductCreateInput = {
        name: record.name.trim(),
        slug,
        brand: record.brand.trim(),
        productType: record.productType,
        category: record.category,
        description: record.description ?? null,
        shortDescription: record.shortDescription ?? null,
        image: record.image ?? null,
        images: record.images ?? [],
        price: record.price ?? null,
        discountedPrice: record.discountedPrice ?? null,
        currency: record.currency || "USD",
        stock: record.stock ?? 0,
        stockStatus: record.stockStatus ?? "IN_STOCK",
        isActive: record.isActive ?? true,
        isFeatured: record.isFeatured ?? false,
        isDiscontinued: record.isDiscontinued ?? false,
        metaTitle: record.metaTitle ?? null,
        metaDescription: record.metaDescription ?? null,
        source: record.source ?? null,
        externalProductId: record.externalProductId ?? null,
      };

      const existing = await prisma.product.findFirst({
        where: {
          OR: [
            { slug },
            ...(record.externalProductId
              ? [{ externalProductId: record.externalProductId }]
              : []),
          ],
        },
        include: { minerSpec: true },
      });

      let productId: string;
      if (!existing) {
        const created = await prisma.product.create({ data });
        productId = created.id;
        result.created += 1;
      } else {
        // Keep existing slug when another row already owns the target slug
        const slugTakenByOther =
          existing.slug !== slug
            ? await prisma.product.findFirst({
                where: { slug, id: { not: existing.id } },
                select: { id: true },
              })
            : null;

        await prisma.product.update({
          where: { id: existing.id },
          data: {
            name: data.name,
            ...(slugTakenByOther ? {} : { slug: data.slug }),
            brand: data.brand,
            productType: data.productType,
            category: data.category,
            description: data.description,
            shortDescription: data.shortDescription,
            image: data.image,
            images: data.images,
            price: data.price,
            discountedPrice: data.discountedPrice,
            currency: data.currency,
            stock: data.stock,
            stockStatus: data.stockStatus,
            isActive: data.isActive,
            isFeatured: data.isFeatured,
            isDiscontinued: data.isDiscontinued,
            metaTitle: data.metaTitle,
            metaDescription: data.metaDescription,
            source: data.source,
            externalProductId: data.externalProductId,
          },
        });
        productId = existing.id;
        result.updated += 1;
      }

      if (record.minerSpec && record.productType === "MINER") {
        const spec = record.minerSpec;
        await prisma.minerSpec.upsert({
          where: { productId },
          create: {
            productId,
            algorithm: spec.algorithm ?? null,
            supportedCoins: spec.supportedCoins ?? [],
            hashrate: spec.hashrate ?? null,
            hashrateUnit: spec.hashrateUnit ?? null,
            hashrateValue: spec.hashrateValue ?? null,
            power: spec.power ?? null,
            efficiency: spec.efficiency ?? null,
            coolingType: spec.coolingType ?? null,
            profitability: spec.profitability ?? null,
            profitabilityINR: spec.profitabilityINR ?? null,
            releaseDate: spec.releaseDate ?? null,
            noiseLevel: spec.noiseLevel ?? null,
            voltage: spec.voltage ?? null,
            dimensions: spec.dimensions ?? null,
            weight: spec.weight ?? null,
          },
          update: {
            algorithm: spec.algorithm ?? null,
            supportedCoins: spec.supportedCoins ?? [],
            hashrate: spec.hashrate ?? null,
            hashrateUnit: spec.hashrateUnit ?? null,
            hashrateValue: spec.hashrateValue ?? null,
            power: spec.power ?? null,
            efficiency: spec.efficiency ?? null,
            coolingType: spec.coolingType ?? null,
            profitability: spec.profitability ?? null,
            profitabilityINR: spec.profitabilityINR ?? null,
            releaseDate: spec.releaseDate ?? null,
            noiseLevel: spec.noiseLevel ?? null,
            voltage: spec.voltage ?? null,
            dimensions: spec.dimensions ?? null,
            weight: spec.weight ?? null,
          },
        });
      }
    } catch (error) {
      result.skipped += 1;
      result.errors.push(
        `${record.slug || record.name}: ${error instanceof Error ? error.message : String(error)}`,
      );
    }
  }

  return result;
}
