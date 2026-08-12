import path from "path";

/** Unified product catalog for seed/import (meta + products[]). */
export const MERGED_PRODUCTS_PATH = path.join(process.cwd(), "data", "merged-products.json");

export const CATALOG_DATA_DIR = path.join(process.cwd(), "data");

export const CATALOG_FILES = {
  products: path.join(CATALOG_DATA_DIR, "products.json"),
  miners: path.join(CATALOG_DATA_DIR, "products.miners.json"),
  parts: path.join(CATALOG_DATA_DIR, "products.parts.json"),
  solutions: path.join(CATALOG_DATA_DIR, "products.solutions.json"),
  miningSolutions: path.join(CATALOG_DATA_DIR, "mining-solutions.json"),
  schema: path.join(CATALOG_DATA_DIR, "schema.catalog.json"),
  merged: MERGED_PRODUCTS_PATH,
} as const;
