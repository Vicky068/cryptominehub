import type { ProductListItem } from "@/types/api";

export type PartFormState = {
  name: string;
  slug: string;
  brand: string;
  productType: "ACCESSORY" | "PART";
  category: "PSU" | "FAN" | "CABLE" | "CONTROL_BOARD" | "HASHBOARD" | "HYDRO_PART" | "ACCESSORY";
  shortDescription: string;
  description: string;
  image: string;
  images: string[];
  primaryImageIndex: number;
  price: string;
  discountedPrice: string;
  stock: string;
  stockStatus: "IN_STOCK" | "OUT_OF_STOCK" | "PREORDER";
  isActive: boolean;
  isFeatured: boolean;
};

export const PART_CATEGORY_OPTIONS = [
  "ACCESSORY",
  "PSU",
  "FAN",
  "CABLE",
  "CONTROL_BOARD",
  "HASHBOARD",
  "HYDRO_PART",
] as const;

export const emptyPartForm = (): PartFormState => ({
  name: "",
  slug: "",
  brand: "",
  productType: "ACCESSORY",
  category: "ACCESSORY",
  shortDescription: "",
  description: "",
  image: "",
  images: [],
  primaryImageIndex: 0,
  price: "",
  discountedPrice: "",
  stock: "0",
  stockStatus: "IN_STOCK",
  isActive: true,
  isFeatured: false,
});

function buildPartImages(product: ProductListItem) {
  const gallery = [...(product.images ?? [])].filter((url): url is string => Boolean(url?.trim()));
  const main = product.image?.trim();
  if (main && !gallery.includes(main)) {
    gallery.unshift(main);
  }
  const primaryImageIndex = main ? Math.max(0, gallery.indexOf(main)) : 0;
  return { gallery, primaryImageIndex, image: main ?? gallery[0] ?? "" };
}

export function partToForm(product: ProductListItem & { description?: string | null }): PartFormState {
  const { gallery, primaryImageIndex, image } = buildPartImages(product);
  const productType = product.productType === "PART" ? "PART" : "ACCESSORY";
  const category = PART_CATEGORY_OPTIONS.includes(product.category as (typeof PART_CATEGORY_OPTIONS)[number])
    ? (product.category as PartFormState["category"])
    : "ACCESSORY";

  return {
    name: product.name,
    slug: product.slug,
    brand: product.brand,
    productType,
    category,
    shortDescription: product.shortDescription ?? "",
    description: product.description ?? "",
    image,
    images: gallery,
    primaryImageIndex,
    price: product.price != null ? String(product.price) : "",
    discountedPrice: product.discountedPrice != null ? String(product.discountedPrice) : "",
    stock: String(product.stock),
    stockStatus: product.stockStatus,
    isActive: product.isActive,
    isFeatured: product.isFeatured,
  };
}

export function partFormToPayload(form: PartFormState) {
  const images = form.images.filter(Boolean);
  const primary = images[form.primaryImageIndex] ?? images[0] ?? (form.image.trim() || null);

  return {
    name: form.name.trim(),
    slug: form.slug.trim() || undefined,
    brand: form.brand.trim(),
    productType: form.productType,
    category: form.category,
    shortDescription: form.shortDescription.trim() || null,
    description: form.description.trim() || null,
    image: primary,
    images,
    price: form.price ? Number(form.price) : null,
    discountedPrice: form.discountedPrice ? Number(form.discountedPrice) : null,
    stock: Number(form.stock) || 0,
    stockStatus: form.stockStatus,
    isActive: form.isActive,
    isFeatured: form.isFeatured,
  };
}
