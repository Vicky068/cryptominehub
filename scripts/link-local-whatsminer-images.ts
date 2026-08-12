import { cpSync, existsSync, mkdirSync, readdirSync } from "fs";
import path from "path";
import { PrismaClient } from "@prisma/client";
import { normalizeProductName } from "../src/lib/normalize-product-name";
import { slugify } from "../src/lib/slug";

const prisma = new PrismaClient();
const SRC = path.join(process.cwd(), "public", "images", "brands", "whatsminer");
const DEST = SRC;
const PUBLIC_PREFIX = "/images/brands/whatsminer";

function groupLocalImages(): Map<string, string[]> {
  const files = readdirSync(SRC).filter((f) => /\.(jpe?g|png|webp|gif)$/i.test(f));
  const groups = new Map<string, string[]>();

  for (const file of files) {
    const base = file.replace(/\.(jpe?g|png|webp|gif)$/i, "");
    const key = base.replace(/-\d+$/, "").toLowerCase();
    const list = groups.get(key) ?? [];
    list.push(file);
    groups.set(key, list);
  }

  for (const [key, list] of groups) {
    list.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    groups.set(key, list);
  }

  return groups;
}

function candidateKeys(sku?: string | null, name?: string | null): string[] {
  const keys: string[] = [];
  const add = (value?: string | null) => {
    if (!value?.trim()) return;
    keys.push(value.trim().toLowerCase().replace(/\s+/g, "-"));
  };

  if (sku) {
    add(sku);
    add(sku.replace(/^Whatsminer\s+/i, "Whatsminer "));
    add(`Whatsminer ${sku.replace(/^Whatsminer\s+/i, "")}`);
    add(`Used-${sku}`);
    add(`Used ${sku}`);
  }

  if (name) {
    const m = name.match(/whatsminer\s+([a-z0-9+]+)/i);
    if (m?.[1]) {
      add(`Whatsminer-${m[1]}`);
      add(`Whatsminer ${m[1]}`);
      if (/^used\b/i.test(name)) add(`Used-Whatsminer-${m[1]}`);
    }
  }

  return Array.from(new Set(keys));
}

function findImages(
  groups: Map<string, string[]>,
  sku?: string | null,
  name?: string | null,
): string[] {
  for (const key of candidateKeys(sku, name)) {
    const hit = groups.get(key);
    if (hit?.length) return hit;
  }

  // fuzzy: group key ends with model token
  const model = (sku ?? "")
    .replace(/^Whatsminer\s+/i, "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-");
  if (model) {
    for (const [key, files] of groups) {
      if (key === `whatsminer-${model}` || key.endsWith(`-${model}`) || key.endsWith(model)) {
        return files;
      }
    }
  }

  return [];
}

async function main() {
  if (!existsSync(SRC)) {
    throw new Error(`Missing folder: ${SRC}`);
  }

  mkdirSync(DEST, { recursive: true });
  cpSync(SRC, DEST, { recursive: true });

  const groups = groupLocalImages();
  const json = JSON.parse(
    await import("fs/promises").then((fs) =>
      fs.readFile(path.join(process.cwd(), "data", "products.miners.json"), "utf8"),
    ),
  ) as Array<{ externalProductId?: string | null; name: string; slug: string; brand: string }>;

  let updated = 0;
  let missing = 0;

  for (const item of json) {
    if (!/whatsminer|microbt/i.test(`${item.brand} ${item.name}`)) continue;

    const files = findImages(groups, item.slug, item.name);
    if (!files.length) {
      missing += 1;
      console.warn(`No local image for: ${item.name}`);
      continue;
    }

    const urls = files.map((f) => `${PUBLIC_PREFIX}/${f}`);
    const name = normalizeProductName(item.name);
    const slug = slugify(item.slug || name);
    const externalProductId = item.externalProductId ?? undefined;

    const product =
      (externalProductId
        ? await prisma.product.findFirst({ where: { externalProductId } })
        : null) ??
      (await prisma.product.findUnique({ where: { slug } })) ??
      (await prisma.product.findFirst({
        where: { name: { equals: name, mode: "insensitive" } },
      }));

    if (!product) {
      missing += 1;
      console.warn(`Product not in DB: ${item.name}`);
      continue;
    }

    await prisma.product.update({
      where: { id: product.id },
      data: {
        image: urls[0],
        images: urls,
      },
    });
    updated += 1;
    console.info(`OK ${product.name} -> ${urls[0]} (${urls.length} images)`);
  }

  console.info(JSON.stringify({ updated, missing, copiedTo: PUBLIC_PREFIX }, null, 2));
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
