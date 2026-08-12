import type { ProductListItem } from "@/types/api";

export type MinerFormState = {
  name: string;
  slug: string;
  brand: string;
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
  algorithm: string;
  hashrate: string;
  hashrateUnit: string;
  power: string;
  efficiency: string;
  coolingType: "" | "AIR" | "HYDRO" | "IMMERSION";
};

export const emptyMinerForm = (): MinerFormState => ({
  name: "",
  slug: "",
  brand: "",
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
  algorithm: "",
  hashrate: "",
  hashrateUnit: "TH/s",
  power: "",
  efficiency: "",
  coolingType: "",
});

export function buildMinerImages(m: ProductListItem) {
  const gallery = [...(m.images ?? [])].filter((url): url is string => Boolean(url?.trim()));
  const main = m.image?.trim();
  if (main && !gallery.includes(main)) {
    gallery.unshift(main);
  }
  const primaryImageIndex = main ? Math.max(0, gallery.indexOf(main)) : 0;
  return { gallery, primaryImageIndex, image: main ?? gallery[0] ?? "" };
}

export function minerToForm(m: ProductListItem & { description?: string | null }): MinerFormState {
  const { gallery, primaryImageIndex, image } = buildMinerImages(m);
  return {
    name: m.name,
    slug: m.slug,
    brand: m.brand,
    shortDescription: m.shortDescription ?? "",
    description: m.description ?? "",
    image,
    images: gallery,
    primaryImageIndex,
    price: m.price != null ? String(m.price) : "",
    discountedPrice: m.discountedPrice != null ? String(m.discountedPrice) : "",
    stock: String(m.stock),
    stockStatus: m.stockStatus,
    isActive: m.isActive,
    isFeatured: m.isFeatured,
    algorithm: m.minerSpec?.algorithm ?? "",
    hashrate: m.minerSpec?.hashrate != null ? String(m.minerSpec.hashrate) : "",
    hashrateUnit: m.minerSpec?.hashrateUnit ?? "TH/s",
    power: m.minerSpec?.power ?? "",
    efficiency: m.minerSpec?.efficiency ?? "",
    coolingType: m.minerSpec?.coolingType ?? "",
  };
}

export function minerFormToPayload(form: MinerFormState) {
  const images = form.images.filter(Boolean);
  const primary = images[form.primaryImageIndex] ?? images[0] ?? (form.image.trim() || null);

  return {
    name: form.name.trim(),
    slug: form.slug.trim() || undefined,
    brand: form.brand.trim(),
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
    minerSpec: {
      algorithm: form.algorithm.trim() || null,
      hashrate: form.hashrate ? Number(form.hashrate) : null,
      hashrateUnit: form.hashrateUnit.trim() || null,
      hashrateValue: form.hashrate ? Number(form.hashrate) : null,
      power: form.power.trim() || null,
      efficiency: form.efficiency.trim() || null,
      coolingType: form.coolingType || null,
    },
  };
}
