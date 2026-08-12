import { z } from "zod";

const minerSpecSchema = z.object({
  algorithm: z.string().optional(),
  supportedCoins: z.array(z.string()).optional(),
  hashrate: z.number().optional(),
  hashrateUnit: z.string().optional(),
  hashrateValue: z.number().optional(),
  power: z.string().optional(),
  efficiency: z.string().optional(),
  coolingType: z.enum(["AIR", "HYDRO", "IMMERSION"]).optional(),
  profitability: z.string().optional(),
  profitabilityINR: z.number().optional(),
  releaseDate: z.string().optional(),
  noiseLevel: z.string().optional(),
  voltage: z.string().optional(),
  dimensions: z.string().optional(),
  weight: z.string().optional(),
});

export const createProductSchema = z.object({
  name: z.string().min(1).max(300),
  slug: z.string().min(1).max(300).optional(),
  brand: z.string().min(1).max(100),
  productType: z.enum(["MINER", "ACCESSORY", "PART"]),
  category: z.enum([
    "MINER",
    "USED_MINER",
    "CABLE",
    "PSU",
    "FAN",
    "CONTROL_BOARD",
    "HASHBOARD",
    "HYDRO_PART",
    "ACCESSORY",
  ]),
  description: z.string().optional(),
  shortDescription: z.string().optional(),
  image: z.string().url().optional().nullable(),
  images: z.array(z.string().url()).optional(),
  price: z.number().nonnegative().optional(),
  discountedPrice: z.number().nonnegative().optional(),
  currency: z.string().default("USD"),
  stock: z.number().int().nonnegative().optional(),
  stockStatus: z.enum(["IN_STOCK", "OUT_OF_STOCK", "PREORDER"]).optional(),
  isActive: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
  isDiscontinued: z.boolean().optional(),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  source: z.string().optional(),
  externalProductId: z.string().optional(),
  minerSpec: minerSpecSchema.optional(),
});

export const updateProductSchema = createProductSchema.partial();

export const productFilterSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(500).default(24),
  search: z.string().optional(),
  brand: z.string().optional(),
  /** Comma-separated brands for alias pages, e.g. `MicroBT,Whatsminer` */
  brandIn: z
    .string()
    .optional()
    .transform((raw) => {
      if (!raw?.trim()) return undefined;
      const vals = raw
        .split(",")
        .map((v) => v.trim())
        .filter(Boolean);
      return vals.length > 0 ? vals : undefined;
    }),
  category: z.string().optional(),
  productType: z.enum(["MINER", "ACCESSORY", "PART"]).optional(),
  /** Comma-separated product types, e.g. `ACCESSORY,PART` for the parts catalog */
  productTypeIn: z
    .string()
    .optional()
    .transform((raw) => {
      if (!raw?.trim()) return undefined;
      const allowed = new Set(["MINER", "ACCESSORY", "PART"]);
      const vals = raw
        .split(",")
        .map((v) => v.trim().toUpperCase())
        .filter((v): v is "MINER" | "ACCESSORY" | "PART" => allowed.has(v));
      return vals.length > 0 ? vals : undefined;
    }),
  algorithm: z.string().optional(),
  coolingType: z.enum(["AIR", "HYDRO", "IMMERSION"]).optional(),
  minPrice: z.coerce.number().optional(),
  maxPrice: z.coerce.number().optional(),
  minHashrate: z.coerce.number().optional(),
  maxHashrate: z.coerce.number().optional(),
  minProfitability: z.coerce.number().optional(),
  isFeatured: z.coerce.boolean().optional(),
  isActive: z.coerce.boolean().optional(),
  sort: z
    .enum(["price_asc", "price_desc", "profit_desc", "hashrate_desc", "newest", "name"])
    .optional()
    .default("newest"),
});
