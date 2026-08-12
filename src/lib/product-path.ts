import type { ProductType } from "@prisma/client";

export function isPartOrAccessory(productType: ProductType) {
  return productType === "ACCESSORY" || productType === "PART";
}

export function isMiningSolution(productType: ProductType) {
  return productType === "SOLUTION";
}

export function getProductDetailPath(slug: string, productType: ProductType) {
  const encoded = encodeURIComponent(slug);
  if (isMiningSolution(productType)) return `/mining-solutions/product/${encoded}`;
  return isPartOrAccessory(productType) ? `/parts/${encoded}` : `/miner/${encoded}`;
}
