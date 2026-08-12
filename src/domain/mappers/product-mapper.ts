import { decimalToNumber } from "@/lib/decimal";
import { asStringArray } from "@/lib/json-arrays";
import { normalizeProductName } from "@/lib/normalize-product-name";
import { resolveProductImageUrl } from "@/lib/product-image";
import type { MinerSpecPayload, ProductDetail, ProductListItem } from "@/types/api";

type MinerSpecRow = {
  algorithm: string | null;
  supportedCoins: unknown;
  hashrate: number | null;
  hashrateUnit: string | null;
  hashrateValue: number | null;
  power: string | null;
  efficiency: string | null;
  coolingType: "AIR" | "HYDRO" | "IMMERSION" | null;
  profitability: string | null;
  profitabilityINR: number | null;
  releaseDate: string | null;
  noiseLevel: string | null;
};

type ProductRow = {
  id: string;
  name: string;
  slug: string;
  brand: string;
  productType: ProductListItem["productType"];
  category: ProductListItem["category"];
  shortDescription: string | null;
  description: string | null;
  metaTitle: string | null;
  metaDescription: string | null;
  source: string | null;
  externalProductId: string | null;
  image: string | null;
  images: unknown;
  price: { toString(): string } | number | string | null;
  discountedPrice: { toString(): string } | number | string | null;
  currency: string;
  stock: number | null;
  stockStatus: ProductListItem["stockStatus"];
  isActive: boolean;
  isFeatured: boolean;
  minerSpec: MinerSpecRow | null;
};

type ReviewRow = {
  id: string;
  rating: number;
  comment: string | null;
  createdAt: Date;
  user: { id: string; name: string | null; image: string | null };
};

type ProductWithSpec = ProductRow;
type ProductWithReviews = ProductRow & { reviews?: ReviewRow[] };

export function mapMinerSpec(spec: MinerSpecRow | null): MinerSpecPayload | null {
  if (!spec) return null;
  return {
    algorithm: spec.algorithm,
    supportedCoins: asStringArray(spec.supportedCoins),
    hashrate: spec.hashrate,
    hashrateUnit: spec.hashrateUnit,
    hashrateValue: spec.hashrateValue,
    power: spec.power,
    efficiency: spec.efficiency,
    coolingType: spec.coolingType,
    profitability: spec.profitability,
    profitabilityINR: spec.profitabilityINR,
    releaseDate: spec.releaseDate,
    noiseLevel: spec.noiseLevel,
  };
}

export function mapProductListItem(product: ProductWithSpec): ProductListItem {
  return {
    id: product.id,
    name: normalizeProductName(product.name),
    slug: product.slug,
    brand: product.brand,
    productType: product.productType,
    category: product.category,
    shortDescription: product.shortDescription,
    image: resolveProductImageUrl(product.image, product.images),
    images: asStringArray(product.images),
    price: decimalToNumber(product.price),
    discountedPrice: decimalToNumber(product.discountedPrice),
    currency: product.currency,
    stock: product.stock ?? 0,
    stockStatus: product.stockStatus,
    isActive: product.isActive,
    isFeatured: product.isFeatured,
    minerSpec: mapMinerSpec(product.minerSpec),
  };
}

export function mapProductDetail(product: ProductWithReviews): ProductDetail {
  const reviews = product.reviews ?? [];
  const ratings = reviews.map((r) => r.rating);
  const averageRating =
    ratings.length > 0 ? ratings.reduce((a, b) => a + b, 0) / ratings.length : null;

  return {
    ...mapProductListItem(product),
    description: product.description,
    metaTitle: product.metaTitle,
    metaDescription: product.metaDescription,
    source: product.source,
    externalProductId: product.externalProductId,
    averageRating,
    reviews: reviews.map((review) => ({
      id: review.id,
      rating: review.rating,
      comment: review.comment,
      user: {
        id: review.user.id,
        name: review.user.name,
        image: review.user.image,
      },
      createdAt: review.createdAt.toISOString(),
    })),
  };
}
