import { access, readFile, readdir } from "fs/promises";
import path from "path";
import { PrismaClient } from "@prisma/client";
import { remapImageUrl } from "../src/lib/image-paths";
import { asStringArray } from "../src/lib/json-arrays";

const prisma = new PrismaClient();
const PUBLIC_IMAGES = path.join(process.cwd(), "public", "images");
const BRANDS_ROOT = path.join(PUBLIC_IMAGES, "brands");
const MANIFESTS_ROOT = path.join(PUBLIC_IMAGES, "_manifests");

const MANIFEST_FILES = [
  "bitmain-official-match-manifest.json",
  "bitmain-com-manifest.json",
  "goldshell-official-manifest.json",
  "whatsminer-official-manifest.json",
  "iceriver-manifest.json",
];

type ManifestRow = {
  id?: string | number;
  sku?: string | null;
  name?: string | null;
  local?: string | null;
  images?: string[] | null;
};

type ImageEntry = {
  localPaths: string[];
  publicUrls: string[];
  keys: string[];
};

function normKey(value: string): string {
  return value
    .toLowerCase()
    .replace(/\+/g, "plus")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function addKeys(keys: Set<string>, ...values: Array<string | null | undefined>) {
  for (const value of values) {
    if (!value?.trim()) continue;
    keys.add(normKey(value));
    keys.add(normKey(value.replace(/^whatsminer\s+/i, "")));
    keys.add(normKey(value.replace(/^antminer\s+/i, "")));
  }
}

async function fileExists(filePath: string): Promise<boolean> {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

function resolvePublicPath(relative: string): string {
  const cleaned = remapImageUrl(relative.replace(/\\/g, "/").replace(/^\//, ""));
  const withoutPrefix = cleaned.replace(/^\//, "");
  if (withoutPrefix.startsWith("images/")) {
    return path.join(process.cwd(), "public", withoutPrefix);
  }
  return path.join(PUBLIC_IMAGES, withoutPrefix.replace(/^images\//, ""));
}

function toPublicUrl(relative: string): string {
  const cleaned = relative.replace(/\\/g, "/").replace(/^\//, "");
  const remapped = remapImageUrl(cleaned.startsWith("images/") ? `/${cleaned}` : `/images/${cleaned}`);
  return remapped;
}

async function publishLocalFile(relative: string): Promise<string | null> {
  const diskPath = resolvePublicPath(relative);
  if (!(await fileExists(diskPath))) return null;
  return toPublicUrl(relative);
}

async function publishGallery(relativePaths: string[]): Promise<string[]> {
  const urls: string[] = [];
  for (const rel of relativePaths) {
    const url = await publishLocalFile(rel);
    if (url) urls.push(url);
  }
  return urls;
}

async function loadManifestIndex(): Promise<Map<string, ImageEntry>> {
  const index = new Map<string, ImageEntry>();

  function register(row: ManifestRow, relativePaths: string[]) {
    const existingPaths = relativePaths.filter(Boolean);
    if (!existingPaths.length) return;

    const keys = new Set<string>();
    if (row.id !== undefined && row.id !== null) {
      keys.add(`apexto-${row.id}`);
      keys.add(String(row.id));
    }
    addKeys(keys, row.sku, row.name);
    if (row.name) {
      const model = row.name.match(
        /(?:Antminer|Whatsminer|WhatsMiner|Goldshell|IceRiver|ICERIVER)\s+([A-Za-z0-9+.\s-]+)/i,
      );
      if (model?.[1]) addKeys(keys, model[1]);
    }

    const entry: ImageEntry = {
      localPaths: existingPaths,
      publicUrls: existingPaths.map((p) => toPublicUrl(p.replace(/\\/g, "/"))),
      keys: [...keys],
    };

    for (const key of keys) {
      if (!key) continue;
      index.set(key, entry);
    }
  }

  for (const manifestRel of MANIFEST_FILES) {
    const manifestPath = path.join(MANIFESTS_ROOT, manifestRel);
    if (!(await fileExists(manifestPath))) continue;

    const rows = JSON.parse(await readFile(manifestPath, "utf8")) as ManifestRow[];
    if (!Array.isArray(rows)) continue;

    for (const row of rows) {
      const paths: string[] = [];
      if (row.local) paths.push(row.local);
      if (row.images?.length) paths.push(...row.images);
      register(row, paths);
    }
  }

  return index;
}

async function loadFlatWhatsminerIndex(): Promise<Map<string, ImageEntry>> {
  const index = new Map<string, ImageEntry>();
  const whatsminerDir = path.join(BRANDS_ROOT, "whatsminer");
  if (!(await fileExists(whatsminerDir))) return index;

  const files = (await readdir(whatsminerDir)).filter((f: string) => /\.(jpe?g|png|webp|gif)$/i.test(f));

  const groups = new Map<string, string[]>();
  for (const file of files) {
    const base = file.replace(/\.(jpe?g|png|webp|gif)$/i, "");
    const key = base.replace(/-\d+$/, "");
    const list = groups.get(key) ?? [];
    list.push(file);
    groups.set(key, list);
  }

  for (const [key, list] of groups) {
    list.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    const relativePaths = list.map((f) => `brands/whatsminer/${f}`);
    const entry: ImageEntry = {
      localPaths: relativePaths,
      publicUrls: relativePaths.map((p) => toPublicUrl(p)),
      keys: [normKey(key), normKey(key.replace(/^used-/i, "")), normKey(key.replace(/^whatsminer-/i, ""))],
    };
    for (const k of entry.keys) index.set(k, entry);
  }

  return index;
}

function isApextoImage(url: string | null | undefined): boolean {
  if (!url) return false;
  const lower = url.toLowerCase();
  return lower.includes("apextomining.com") || lower.includes("/apexto/");
}

function productKeys(product: {
  name: string;
  slug: string;
  brand: string;
  externalProductId: string | null;
  category?: string;
  productType?: string;
}): string[] {
  const keys = new Set<string>();
  if (product.externalProductId) {
    keys.add(normKey(product.externalProductId));
    keys.add(product.externalProductId.toLowerCase());
  }
  addKeys(keys, product.slug);

  const isMiner =
    product.productType === "MINER" ||
    product.category === "MINER" ||
    product.category === "MINING_SOLUTION";

  if (isMiner) {
    addKeys(keys, product.name);
    const model = product.name.match(
      /(?:Antminer|Whatsminer|WhatsMiner|Goldshell|IceRiver|ICERIVER|SealMiner|Avalon)\s+([A-Za-z0-9+.\s-]+)/i,
    );
    if (model?.[1]) addKeys(keys, model[1].split(/\s+/)[0]);
  }

  return [...keys].filter(Boolean);
}

function findEntry(
  keys: string[],
  manifestIndex: Map<string, ImageEntry>,
  flatIndex: Map<string, ImageEntry>,
): ImageEntry | null {
  for (const key of keys) {
    const hit = manifestIndex.get(key) ?? flatIndex.get(key);
    if (hit) return hit;
  }
  return null;
}

async function main() {
  const manifestIndex = await loadManifestIndex();
  const flatIndex = await loadFlatWhatsminerIndex();

  const allProducts = await prisma.product.findMany({
    select: {
      id: true,
      name: true,
      slug: true,
      brand: true,
      image: true,
      images: true,
      externalProductId: true,
      category: true,
      productType: true,
    },
  });

  const apextoProducts = allProducts.filter(
    (p) => isApextoImage(p.image) || asStringArray(p.images).some((img) => isApextoImage(img)),
  );

  const allSolutions = await prisma.miningSolution.findMany({
    select: {
      id: true,
      name: true,
      slug: true,
      brand: true,
      image: true,
      images: true,
      externalProductId: true,
      productId: true,
    },
  });
  const apextoSolutions = allSolutions.filter(
    (s) => isApextoImage(s.image) || asStringArray(s.images).some((img) => isApextoImage(img)),
  );

  const stats = {
    productsChecked: apextoProducts.length,
    solutionsChecked: apextoSolutions.length,
    productsUpdated: 0,
    solutionsUpdated: 0,
    noLocalImage: 0,
    noMatch: 0,
    linkedProducts: 0,
  };

  for (const product of apextoProducts) {
    const keys = productKeys(product);
    const entry = findEntry(keys, manifestIndex, flatIndex);
    if (!entry) {
      stats.noMatch += 1;
      continue;
    }

    const published = await publishGallery(entry.localPaths);
    if (!published.length) {
      stats.noLocalImage += 1;
      continue;
    }

    await prisma.product.update({
      where: { id: product.id },
      data: { image: published[0]!, images: published },
    });
    stats.productsUpdated += 1;
    console.info(`OK [product] ${product.name} -> ${published[0]} (${published.length} images)`);

    const linked = await prisma.miningSolution.findFirst({ where: { productId: product.id } });
    if (linked) {
      await prisma.miningSolution.update({
        where: { id: linked.id },
        data: { image: published[0]!, images: published },
      });
      stats.linkedProducts += 1;
    }
  }

  for (const solution of apextoSolutions) {
    const keys = productKeys({
      name: solution.name,
      slug: solution.slug,
      brand: solution.brand,
      externalProductId: solution.externalProductId,
      category: "MINING_SOLUTION",
      productType: "SOLUTION",
    });
    const entry = findEntry(keys, manifestIndex, flatIndex);
    if (!entry) {
      stats.noMatch += 1;
      continue;
    }

    const published = await publishGallery(entry.localPaths);
    if (!published.length) {
      stats.noLocalImage += 1;
      continue;
    }

    await prisma.miningSolution.update({
      where: { id: solution.id },
      data: { image: published[0]!, images: published },
    });
    stats.solutionsUpdated += 1;
    console.info(`OK [solution] ${solution.name} -> ${published[0]} (${published.length} images)`);

    if (solution.productId) {
      await prisma.product.update({
        where: { id: solution.productId },
        data: { image: published[0]!, images: published },
      });
      stats.linkedProducts += 1;
    }
  }

  console.info(JSON.stringify(stats, null, 2));
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
