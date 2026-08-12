import "server-only";

import { unstable_cache } from "next/cache";
import type { MiningSolution, SolutionType } from "@prisma/client";
import { miningSolutionRepository } from "@/infrastructure/database/repositories/mining-solution-repository";
import { slugify } from "@/lib/slug";
import { resolveProductImageUrl } from "@/lib/product-image";
import type {
  MiningSolutionsCatalog,
  SolutionCategory,
  SolutionIcon,
  SolutionSeries,
} from "@/types/mining-solutions";

export const SOLUTION_CATEGORY_META: Record<
  SolutionType,
  { id: string; title: string; description: string; icon: SolutionIcon }
> = {
  HYDRO_COOLING: {
    id: "hydro-cooling",
    title: "Hydro Cooling",
    description: "Silent operation, superior cooling.",
    icon: "hydro",
  },
  IMMERSION_COOLING: {
    id: "immersion-cooling",
    title: "Immersion Cooling",
    description: "Overclocking power, high efficiency.",
    icon: "immersion",
  },
  AIR_COOLING: {
    id: "air-cooling",
    title: "Air Cooling",
    description: "Proven deployments, flexible install.",
    icon: "air",
  },
  POWER_GENERATION: {
    id: "power-generation",
    title: "Power Generation",
    description: "Low-cost & stable power.",
    icon: "power",
  },
};

const CATEGORY_ORDER: SolutionType[] = [
  "HYDRO_COOLING",
  "IMMERSION_COOLING",
  "AIR_COOLING",
  "POWER_GENERATION",
];

export function solutionTypeFromCategoryId(categoryId: string): SolutionType | null {
  const entry = Object.entries(SOLUTION_CATEGORY_META).find(([, meta]) => meta.id === categoryId);
  return (entry?.[0] as SolutionType | undefined) ?? null;
}

export function categoryIdFromSolutionType(type: SolutionType): string {
  return SOLUTION_CATEGORY_META[type].id;
}

function seriesKey(series: string | null, scale: string | null): string {
  return [series || "general", scale || "all"].join(" / ");
}

function seriesId(series: string | null, scale: string | null): string {
  return slugify([series || "general", scale || "all"].join("-"));
}

function seriesHref(categoryId: string, seriesIdValue: string): string {
  return `/mining-solutions/${categoryId}?series=${encodeURIComponent(seriesIdValue)}`;
}

function productHref(slug: string): string {
  return `/mining-solutions/product/${slug}`;
}

function brandLabel(series: string | null, type: SolutionType): string {
  if (series) return series;
  return SOLUTION_CATEGORY_META[type].title;
}

function scaleTitle(scale: string | null, series: string | null, type: SolutionType): string {
  if (scale) return scale;
  if (series) return series;
  return SOLUTION_CATEGORY_META[type].title;
}

export function buildMiningSolutionsCatalog(rows: MiningSolution[]): MiningSolutionsCatalog {
  const categories: SolutionCategory[] = [];

  for (const type of CATEGORY_ORDER) {
    const meta = SOLUTION_CATEGORY_META[type];
    const items = rows.filter((row) => row.solutionType === type);
    if (!items.length) continue;

    const grouped = new Map<string, MiningSolution[]>();
    for (const item of items) {
      const key = seriesKey(item.series, item.scale);
      const list = grouped.get(key) ?? [];
      list.push(item);
      grouped.set(key, list);
    }

    const seriesList: SolutionSeries[] = [];
    for (const [, products] of grouped) {
      const first = products[0]!;
      const id = seriesId(first.series, first.scale);
      seriesList.push({
        id,
        brandLabel: brandLabel(first.series, type),
        title: scaleTitle(first.scale, first.series, type),
        image: resolveProductImageUrl(first.image, first.images),
        href: seriesHref(meta.id, id),
        products: products.map((product) => ({
          id: product.id,
          name: displayProductName(product),
          image: resolveProductImageUrl(product.image, product.images),
          href: productHref(product.slug),
        })),
      });
    }

    seriesList.sort((a, b) => a.brandLabel.localeCompare(b.brandLabel) || a.title.localeCompare(b.title));

    categories.push({
      id: meta.id,
      title: meta.title,
      description: meta.description,
      icon: meta.icon,
      series: seriesList,
    });
  }

  return {
    categories,
    cta: {
      title: "Planning a Mining Farm?",
      description: "From site to power and cooling, we help you build scalable, fully managed operations.",
      href: "/contact",
    },
  };
}

function displayProductName(product: MiningSolution): string {
  const sku = product.sku?.trim();
  const capacity =
    product.specs && typeof product.specs === "object" && !Array.isArray(product.specs)
      ? String((product.specs as Record<string, string>)["Miners Capacity"] || "").trim()
      : "";
  const heat =
    product.specs && typeof product.specs === "object" && !Array.isArray(product.specs)
      ? String((product.specs as Record<string, string>)["Heat dissipation"] || "").trim()
      : "";

  if (sku && heat && capacity) return `${sku} ${heat.replace(/ Hydro Cooling Unit$/i, "")} (${capacity})`;
  if (sku && product.power) return `${sku} ${product.power}`;
  if (sku) return `${sku} · ${product.name}`;
  return product.name;
}

const getCachedMiningSolutionsCatalog = unstable_cache(
  async () => {
    const rows = await miningSolutionRepository.findAllActive();
    return buildMiningSolutionsCatalog(rows);
  },
  ["mining-solutions-catalog"],
  { revalidate: 300, tags: ["mining-solutions"] },
);

export const miningSolutionService = {
  getCatalog() {
    return getCachedMiningSolutionsCatalog();
  },

  async getByCategory(categoryId: string) {
    const type = solutionTypeFromCategoryId(categoryId);
    if (!type) return null;

    const rows = await miningSolutionRepository.findActiveByType(type);
    const catalog = buildMiningSolutionsCatalog(rows);
    return catalog.categories[0] ?? null;
  },

  getBySlug(slug: string) {
    return miningSolutionRepository.findActiveBySlug(slug);
  },

  getRelated(solution: MiningSolution, limit = 6) {
    return miningSolutionRepository.findRelated({
      solutionType: solution.solutionType,
      slug: solution.slug,
      series: solution.series,
      limit,
    });
  },

  getActiveSlugs() {
    return miningSolutionRepository.findActiveSlugs();
  },

  formatPrice(value: MiningSolution["price"]): number | null {
    if (value === null || value === undefined) return null;
    return Number(value);
  },
};

/** @deprecated Use miningSolutionService.getCatalog() */
export async function getMiningSolutionsCatalog() {
  return miningSolutionService.getCatalog();
}

/** @deprecated Use miningSolutionService.getByCategory() */
export async function getMiningSolutionsByCategory(categoryId: string) {
  return miningSolutionService.getByCategory(categoryId);
}

/** @deprecated Use miningSolutionService.getBySlug() */
export async function getMiningSolutionBySlug(slug: string) {
  return miningSolutionService.getBySlug(slug);
}

/** @deprecated Use miningSolutionService.getRelated() */
export async function getRelatedMiningSolutions(solution: MiningSolution, limit = 6) {
  return miningSolutionService.getRelated(solution, limit);
}

/** @deprecated Use miningSolutionService.formatPrice() */
export function formatSolutionPrice(value: MiningSolution["price"]): number | null {
  return miningSolutionService.formatPrice(value);
}
