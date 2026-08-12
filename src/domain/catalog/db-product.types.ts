import type { CoolingType, ProductCategory, ProductStockStatus, ProductType } from "@prisma/client";

export type DbMinerSpec = {
  algorithm?: string | null;
  supportedCoins?: string[];
  hashrate?: number | null;
  hashrateUnit?: string | null;
  hashrateValue?: number | null;
  power?: string | null;
  efficiency?: string | null;
  coolingType?: CoolingType | null;
  profitability?: string | null;
  profitabilityINR?: number | null;
  releaseDate?: string | null;
  noiseLevel?: string | null;
  voltage?: string | null;
  dimensions?: string | null;
  weight?: string | null;
};

/** JSON shape matching Prisma Product + nested MinerSpec (see data/schema.catalog.json). */
export type DbProductRecord = {
  name: string;
  slug?: string;
  brand: string;
  productType: ProductType;
  category: ProductCategory;
  description?: string | null;
  shortDescription?: string | null;
  image?: string | null;
  images?: string[];
  price?: number | null;
  discountedPrice?: number | null;
  currency?: string;
  stock?: number;
  stockStatus?: ProductStockStatus;
  isActive?: boolean;
  isFeatured?: boolean;
  isDiscontinued?: boolean;
  metaTitle?: string | null;
  metaDescription?: string | null;
  source?: string | null;
  externalProductId?: string | null;
  minerSpec?: DbMinerSpec | null;
};
