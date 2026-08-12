import "server-only";

import { readFile } from "fs/promises";
import { MERGED_PRODUCTS_PATH } from "@/lib/catalog-paths";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/infrastructure/database/prisma";
import type { DbProductRecord } from "@/domain/catalog/db-product.types";
import {
  isDbProductRecord,
  normalizeMergedRecord,
  parseCatalogProducts,
  type MergedProductRecord,
} from "@/application/catalog/merged-product-normalizer";

type ImportResult = {
  created: number;
  updated: number;
  skipped: number;
  errors: string[];
};

function toImportPayload(record: DbProductRecord | MergedProductRecord) {
  const normalized = isDbProductRecord(record) ? record : normalizeMergedRecord(record);
  const { minerSpec, ...productData } = normalized;
  return { productData, minerSpecData: normalized.productType === "MINER" ? minerSpec : undefined };
}

function resolveDefaultPath(): string {
  return MERGED_PRODUCTS_PATH;
}

export async function importMergedProducts(
  filePath?: string,
  options: { dryRun?: boolean } = {},
): Promise<ImportResult> {
  const resolvedPath = filePath ?? resolveDefaultPath();
  const parsed = JSON.parse(await readFile(resolvedPath, "utf-8"));
  const records = parseCatalogProducts(parsed);

  const result: ImportResult = { created: 0, updated: 0, skipped: 0, errors: [] };

  for (const record of records) {
    try {
      if (!record.name?.trim()) {
        result.skipped += 1;
        continue;
      }

      const { productData, minerSpecData } = toImportPayload(record);

      if (options.dryRun) {
        result.created += 1;
        continue;
      }

      const existing =
        (await prisma.product.findUnique({
          where: { slug: productData.slug! },
          include: { minerSpec: true },
        })) ??
        (productData.externalProductId
          ? await prisma.product.findFirst({
              where: { externalProductId: productData.externalProductId },
              include: { minerSpec: true },
            })
          : null);

      if (existing) {
        const { slug: _slug, ...updateData } = productData;
        await prisma.product.update({
          where: { id: existing.id },
          data: {
            ...updateData,
            slug: existing.slug,
            minerSpec: minerSpecData
              ? {
                  upsert: {
                    create: minerSpecData as Prisma.MinerSpecCreateWithoutProductInput,
                    update: minerSpecData as Prisma.MinerSpecUpdateWithoutProductInput,
                  },
                }
              : existing.minerSpec
                ? { delete: true }
                : undefined,
          },
        });
        result.updated += 1;
      } else {
        await prisma.product.create({
          data: {
            ...productData,
            slug: productData.slug!,
            ...(minerSpecData
              ? { minerSpec: { create: minerSpecData as Prisma.MinerSpecCreateWithoutProductInput } }
              : {}),
          },
        });
        result.created += 1;
      }
    } catch (error) {
      result.errors.push(
        `${record.name ?? "unknown"}: ${error instanceof Error ? error.message : "import failed"}`,
      );
    }
  }

  return result;
}

export type { MergedProductRecord } from "@/application/catalog/merged-product-normalizer";
