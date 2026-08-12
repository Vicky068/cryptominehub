import { readFile } from "fs/promises";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function classify(url: string): string {
  if (!url?.trim()) return "empty";
  if (url.startsWith("/images/")) return "local-public-images";
  if (url.startsWith("/uploads/")) return "local-uploads";
  if (url.startsWith("/api/image-proxy")) return "proxied";
  if (url.includes("apextomining.com")) return "remote-apextomining";
  if (url.includes("bitmain.com")) return "remote-bitmain";
  if (url.includes("unsplash.com")) return "remote-unsplash";
  if (url.startsWith("http")) return "remote-other";
  return "other";
}

function tally(urls: string[]) {
  const counts: Record<string, number> = {};
  for (const url of urls) {
    const key = classify(url);
    counts[key] = (counts[key] ?? 0) + 1;
  }
  return counts;
}

function mergeCounts(...parts: Record<string, number>[]) {
  const out: Record<string, number> = {};
  for (const part of parts) {
    for (const [k, v] of Object.entries(part)) out[k] = (out[k] ?? 0) + v;
  }
  return out;
}

async function fromJson(path: string, pick: (row: Record<string, unknown>) => string[]) {
  const raw = JSON.parse(await readFile(path, "utf8"));
  const rows = Array.isArray(raw) ? raw : (raw.products ?? []);
  const urls: string[] = [];
  for (const row of rows) {
    if (row.image) urls.push(String(row.image));
    if (Array.isArray(row.images)) urls.push(...row.images.map(String));
  }
  return { file: path, rows: rows.length, counts: tally(urls) };
}

async function main() {
  const products = await prisma.product.findMany({ select: { image: true, images: true } });
  const solutions = await prisma.miningSolution.findMany({ select: { image: true, images: true } });

  const dbUrls: string[] = [];
  for (const row of [...products, ...solutions]) {
    if (row.image) dbUrls.push(row.image);
    if (Array.isArray(row.images)) dbUrls.push(...(row.images as string[]));
  }

  const jsonReports = await Promise.all([
    fromJson("data/products.json", () => []),
    fromJson("data/merged-products.json", () => []),
    fromJson("data/mining-solutions.json", () => []),
  ]);

  console.log(
    JSON.stringify(
      {
        database: {
          products: products.length,
          miningSolutions: solutions.length,
          imageUrlCounts: tally(dbUrls),
        },
        jsonFiles: jsonReports,
        localFolders: {
          "public/images/site": "favicon, hero, placeholder, regions (UI)",
          "public/images/marketing": "about page assets",
          "public/images/brands/*": "miner brand photos (bitmain, whatsminer, …)",
          "public/images/parts": "parts photos",
          "public/images/solutions": "solution photos",
          "public/images/_manifests": "import mapping JSON only",
          "public/uploads": "user uploads (listings, payments)",
        },
        runtime: {
          apextomining: "shown via /api/image-proxy (hotlink blocked)",
          bitmainCdn: "loaded directly from assets-www.bitmain.com.cn",
          placeholder: "/images/site/placeholder.webp when no image",
        },
      },
      null,
      2,
    ),
  );
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
