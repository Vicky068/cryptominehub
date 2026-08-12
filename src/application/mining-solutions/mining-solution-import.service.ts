import "server-only";

import { readFile, readdir } from "fs/promises";
import path from "path";
import type { Prisma, SolutionType } from "@prisma/client";
import { prisma } from "@/infrastructure/database/prisma";
import { asStringArray } from "@/lib/json-arrays";
import { slugify } from "@/lib/slug";

export type SolutionJsonRecord = {
  id?: string | number;
  name: string;
  slug?: string;
  sku?: string | null;
  model?: string | null;
  brand?: string | null;
  url?: string | null;
  category?: string | null;
  categories?: string[];
  solutionType?: string | null;
  series?: string | null;
  scale?: string | null;
  description?: string | null;
  shortDescription?: string | null;
  features?: string[];
  faqs?: unknown;
  specs?: Record<string, string> | null;
  attributes?: Record<string, unknown> | null;
  image?: string | null;
  images?: Array<string | { src?: string | null } | null>;
  price?: number | string | null;
  priceMin?: number | string | null;
  priceMax?: number | string | null;
  currency?: string | null;
  onSale?: boolean;
  stock?: string | number | null;
  isInStock?: boolean;
  isOnBackorder?: boolean;
  dimensions?: string | null;
  weight?: string | null;
  power?: string | null;
  cooling?: string | null;
  noise?: string | null;
  warranty?: string | null;
  source?: string | null;
};

type ImportResult = {
  files: number;
  created: number;
  updated: number;
  skipped: number;
  errors: string[];
};

const SOLUTION_TYPE_MAP: Record<string, SolutionType> = {
  "hydro cooling": "HYDRO_COOLING",
  hydro: "HYDRO_COOLING",
  hydro_cooling: "HYDRO_COOLING",
  "immersion cooling": "IMMERSION_COOLING",
  immersion: "IMMERSION_COOLING",
  immersion_cooling: "IMMERSION_COOLING",
  "air cooling": "AIR_COOLING",
  air: "AIR_COOLING",
  air_cooling: "AIR_COOLING",
  "power generation": "POWER_GENERATION",
  power: "POWER_GENERATION",
  power_generation: "POWER_GENERATION",
};

/** Prefer specific series catalogs over umbrella category dumps when merging duplicates. */
const FILE_PRIORITY: Record<string, number> = {
  "apexto-solution-home-racks.json": 10,
  "apexto-solution-industrial-racks.json": 10,
  "apexto-solution-indoor-racks.json": 10,
  "apexto-solution-containers.json": 10,
  "apexto-solution-modular-3u.json": 10,
  "apexto-solution-antminer-hydro.json": 8,
  "apexto-solution-whatsminer-hydro.json": 8,
  "apexto-solution-avalon-hydro.json": 8,
  "apexto-solution-immersion-b-series.json": 8,
  "apexto-solution-immersion-c-series.json": 8,
  "apexto-solution-hydro-cooling.json": 4,
  "apexto-solution-immersion-cooling.json": 4,
  "apexto-solution-air-cooling.json": 6,
  "apexto-solution-power-generation.json": 6,
};

function parseMoney(value: number | string | null | undefined): number | null {
  if (value === null || value === undefined || value === "") return null;
  const n = typeof value === "number" ? value : Number(String(value).replace(/[^0-9.-]/g, ""));
  return Number.isFinite(n) ? n : null;
}

function imageUrls(record: SolutionJsonRecord): string[] {
  const urls: string[] = [];
  if (record.image) urls.push(record.image);
  for (const item of record.images ?? []) {
    if (!item) continue;
    if (typeof item === "string") urls.push(item);
    else if (item.src) urls.push(item.src);
  }
  return [...new Set(urls.filter(Boolean))];
}

function mapSolutionType(record: SolutionJsonRecord): SolutionType | null {
  const raw = (record.solutionType || "").trim().toLowerCase();
  if (raw && SOLUTION_TYPE_MAP[raw]) return SOLUTION_TYPE_MAP[raw];

  const haystack = [record.category, ...(record.categories ?? [])]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  if (haystack.includes("immersion")) return "IMMERSION_COOLING";
  if (haystack.includes("power") || haystack.includes("generator")) return "POWER_GENERATION";
  if (haystack.includes("air cool") || haystack.includes("air-cooling")) return "AIR_COOLING";
  if (haystack.includes("hydro") || haystack.includes("water cool")) return "HYDRO_COOLING";
  return null;
}

function normalizeSeries(value: string | null | undefined): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  // Ignore slug-like placeholders used when series is missing
  if (/^[a-z0-9-]+$/.test(trimmed) && !trimmed.includes(" ")) return null;
  return trimmed;
}

function toCreateData(record: SolutionJsonRecord): Prisma.MiningSolutionCreateInput | null {
  const name = record.name?.trim();
  if (!name) return null;

  const solutionType = mapSolutionType(record);
  if (!solutionType) return null;

  const images = imageUrls(record);
  const slug = slugify(record.slug || name) || slugify(name);
  if (!slug) return null;

  const externalId =
    record.id !== undefined && record.id !== null ? String(record.id) : null;

  return {
    name,
    slug,
    sku: record.sku?.trim() || null,
    model: record.model?.trim() || record.sku?.trim() || null,
    brand: record.brand?.trim() || "Apexto",
    solutionType,
    series: normalizeSeries(record.series),
    scale: record.scale?.trim() || null,
    category: record.category?.trim() || null,
    categories: (record.categories ?? []).filter(Boolean),
    description: record.description?.trim() || null,
    shortDescription: record.shortDescription?.trim() || null,
    features: (record.features ?? []).filter(Boolean),
    faqs: (record.faqs as Prisma.InputJsonValue) ?? undefined,
    specs: (record.specs as Prisma.InputJsonValue) ?? undefined,
    attributes: (record.attributes as Prisma.InputJsonValue) ?? undefined,
    image: images[0] ?? null,
    images,
    price: parseMoney(record.price),
    priceMin: parseMoney(record.priceMin),
    priceMax: parseMoney(record.priceMax),
    currency: record.currency?.trim() || "USD",
    onSale: Boolean(record.onSale),
    stockLabel: record.stock != null ? String(record.stock) : null,
    isInStock: record.isInStock !== false,
    isOnBackorder: Boolean(record.isOnBackorder),
    dimensions: record.dimensions?.trim() || null,
    weight: record.weight?.trim() || null,
    power: record.power != null ? String(record.power) : null,
    cooling: record.cooling?.trim() || null,
    noise: record.noise?.trim() || null,
    warranty: record.warranty?.trim() || null,
    source: record.source?.trim() || "apextomining.com",
    sourceUrl: record.url?.trim() || null,
    externalProductId: externalId,
    isActive: true,
  };
}

async function syncSolutionProduct(
  solution: {
    id: string;
    slug: string;
    name: string;
    brand: string;
    description: string | null;
    shortDescription: string | null;
    image: string | null;
    images: unknown;
    price: Prisma.Decimal | number | null;
    currency: string;
    isInStock: boolean;
    isOnBackorder: boolean;
    source: string | null;
    externalProductId: string | null;
    productId: string | null;
  },
): Promise<string> {
  const stockStatus = solution.isOnBackorder
    ? "PREORDER"
    : solution.isInStock
      ? "IN_STOCK"
      : "OUT_OF_STOCK";

  const productData = {
    name: solution.name,
    slug: solution.slug,
    brand: solution.brand,
    productType: "SOLUTION" as const,
    category: "MINING_SOLUTION" as const,
    description: solution.description,
    shortDescription: solution.shortDescription,
    image: solution.image,
    images: asStringArray(solution.images),
    price: solution.price,
    currency: solution.currency || "USD",
    stock: solution.isInStock ? 100 : 0,
    stockStatus: stockStatus as "IN_STOCK" | "OUT_OF_STOCK" | "PREORDER",
    isActive: true,
    source: solution.source,
    externalProductId: solution.externalProductId
      ? `solution:${solution.externalProductId}`
      : `solution-slug:${solution.slug}`,
  };

  if (solution.productId) {
    await prisma.product.update({
      where: { id: solution.productId },
      data: productData,
    });
    return solution.productId;
  }

  const existingBySlug = await prisma.product.findUnique({ where: { slug: solution.slug } });
  if (existingBySlug) {
    await prisma.product.update({
      where: { id: existingBySlug.id },
      data: productData,
    });
    await prisma.miningSolution.update({
      where: { id: solution.id },
      data: { productId: existingBySlug.id },
    });
    return existingBySlug.id;
  }

  const created = await prisma.product.create({ data: productData });
  await prisma.miningSolution.update({
    where: { id: solution.id },
    data: { productId: created.id },
  });
  return created.id;
}

async function upsertSolution(
  data: Prisma.MiningSolutionCreateInput,
): Promise<"created" | "updated"> {
  const existing = await prisma.miningSolution.findFirst({
    where: {
      OR: [
        { slug: data.slug },
        ...(data.externalProductId
          ? [{ externalProductId: data.externalProductId }]
          : []),
      ],
    },
  });

  let solutionId: string;
  let status: "created" | "updated";

  if (!existing) {
    const created = await prisma.miningSolution.create({ data });
    solutionId = created.id;
    status = "created";
  } else {
    const updated = await prisma.miningSolution.update({
      where: { id: existing.id },
      data: {
        name: data.name,
        slug: data.slug,
        sku: data.sku,
        model: data.model,
        brand: data.brand,
        solutionType: data.solutionType,
        series: data.series,
        scale: data.scale,
        category: data.category,
        categories: data.categories,
        description: data.description,
        shortDescription: data.shortDescription,
        features: data.features,
        faqs: data.faqs,
        specs: data.specs,
        attributes: data.attributes,
        image: data.image,
        images: data.images,
        price: data.price,
        priceMin: data.priceMin,
        priceMax: data.priceMax,
        currency: data.currency,
        onSale: data.onSale,
        stockLabel: data.stockLabel,
        isInStock: data.isInStock,
        isOnBackorder: data.isOnBackorder,
        dimensions: data.dimensions,
        weight: data.weight,
        power: data.power,
        cooling: data.cooling,
        noise: data.noise,
        warranty: data.warranty,
        source: data.source,
        sourceUrl: data.sourceUrl,
        externalProductId: data.externalProductId,
        isActive: true,
      },
    });
    solutionId = updated.id;
    status = "updated";
  }

  const solution = await prisma.miningSolution.findUniqueOrThrow({ where: { id: solutionId } });
  await syncSolutionProduct(solution);
  return status;
}

export async function loadSolutionRecordsFromDataDir(
  dataDir = path.join(process.cwd(), "data"),
): Promise<Array<{ file: string; record: SolutionJsonRecord }>> {
  const files = (await readdir(dataDir))
    .filter((f) => f.startsWith("apexto-solution-") && f.endsWith(".json"))
    .sort((a, b) => (FILE_PRIORITY[b] ?? 0) - (FILE_PRIORITY[a] ?? 0) || a.localeCompare(b));

  const bySlug = new Map<string, { file: string; record: SolutionJsonRecord; priority: number }>();

  for (const file of files) {
    const raw = JSON.parse(await readFile(path.join(dataDir, file), "utf8")) as SolutionJsonRecord[];
    if (!Array.isArray(raw)) continue;
    const priority = FILE_PRIORITY[file] ?? 0;

    for (const record of raw) {
      const slug = slugify(record.slug || record.name || "");
      if (!slug) continue;
      const prev = bySlug.get(slug);
      if (!prev || priority >= prev.priority) {
        bySlug.set(slug, { file, record, priority });
      }
    }
  }

  return [...bySlug.values()].map(({ file, record }) => ({ file, record }));
}

export async function importMiningSolutions(
  dataDir = path.join(process.cwd(), "data"),
): Promise<ImportResult> {
  const entries = await loadSolutionRecordsFromDataDir(dataDir);
  const result: ImportResult = {
    files: new Set(entries.map((e) => e.file)).size,
    created: 0,
    updated: 0,
    skipped: 0,
    errors: [],
  };

  for (const { file, record } of entries) {
    try {
      const data = toCreateData(record);
      if (!data) {
        result.skipped += 1;
        result.errors.push(`${file}: skipped ${record.slug || record.name || "?"}`);
        continue;
      }
      const status = await upsertSolution(data);
      if (status === "created") result.created += 1;
      else result.updated += 1;
    } catch (error) {
      result.errors.push(
        `${file}:${record.slug || record.name}: ${error instanceof Error ? error.message : String(error)}`,
      );
      result.skipped += 1;
    }
  }

  return result;
}
