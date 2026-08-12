import { readFile, writeFile } from "fs/promises";
import type { DbProductRecord } from "@/domain/catalog/db-product.types";
import {
  parseCatalogProducts,
  sanitizeDbProductRecord,
  toCatalogRecord,
  type MergedCatalogFile,
} from "@/application/catalog/merged-product-normalizer";
import { CATALOG_FILES } from "@/lib/catalog-paths";

async function loadJson(filePath: string): Promise<unknown> {
  return JSON.parse(await readFile(filePath, "utf8"));
}

function countByType(products: DbProductRecord[]) {
  return {
    total: products.length,
    miners: products.filter((p) => p.productType === "MINER").length,
    accessories: products.filter((p) => p.productType === "ACCESSORY").length,
    parts: products.filter((p) => p.productType === "PART").length,
    solutions: products.filter((p) => p.productType === "SOLUTION").length,
  };
}

async function main() {
  const basePath = CATALOG_FILES.products;
  const outPath = CATALOG_FILES.merged;
  const legacyPath = outPath;

  const baseRecords = parseCatalogProducts(await loadJson(basePath)) as DbProductRecord[];
  let legacyRecords: unknown[] = [];
  try {
    legacyRecords = parseCatalogProducts(await loadJson(legacyPath));
  } catch {
    console.warn("No existing data/merged-products.json — building from data/products.json only");
  }

  const bySlug = new Map<string, DbProductRecord>();

  for (const record of baseRecords) {
    const normalized = sanitizeDbProductRecord(toCatalogRecord(record));
    bySlug.set(normalized.slug!, normalized);
  }

  let addedFromLegacy = 0;
  for (const record of legacyRecords) {
    const normalized = sanitizeDbProductRecord(toCatalogRecord(record as DbProductRecord));
    const slug = normalized.slug!;
    if (!bySlug.has(slug)) {
      bySlug.set(slug, normalized);
      addedFromLegacy += 1;
    }
  }

  const products = Array.from(bySlug.values()).sort((a, b) => {
    const type = a.productType.localeCompare(b.productType);
    if (type !== 0) return type;
    const brand = a.brand.localeCompare(b.brand);
    if (brand !== 0) return brand;
    return a.name.localeCompare(b.name);
  });

  const catalog: MergedCatalogFile = {
    meta: {
      name: "CryptoMineHub Unified Product Catalog",
      description:
        "Full product catalog in DbProductRecord shape (Product + MinerSpec). Used by db:seed and import pipelines.",
      schema: "DbProductRecord",
      schemaRef: "data/schema.catalog.json",
      version: 1,
      generatedAt: new Date().toISOString(),
      sources: [
        "data/products.json (Apexto + catalog)",
        "legacy merged Bitmain / ASICMinerValue scrape (unique slugs only)",
      ],
      counts: countByType(products),
      relatedFiles: {
        miners: "data/products.miners.json",
        parts: "data/products.parts.json",
        solutions: "data/products.solutions.json",
        miningSolutions: "data/mining-solutions.json",
      },
    },
    products,
  };

  await writeFile(outPath, `${JSON.stringify(catalog, null, 2)}\n`, "utf8");

  console.info(`Wrote ${outPath}`);
  console.info(`  Total products: ${products.length}`);
  console.info(`  Added from legacy scrape: ${addedFromLegacy}`);
  console.info(`  Miners: ${catalog.meta.counts.miners}`);
  console.info(`  Accessories: ${catalog.meta.counts.accessories}`);
  console.info(`  Parts: ${catalog.meta.counts.parts}`);
  console.info(`  Solutions: ${catalog.meta.counts.solutions}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
