import { spawnSync } from "child_process";
import { mkdir, access } from "fs/promises";
import path from "path";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const HOST = "apextomining.com";
const OUT_DIR = path.join(process.cwd(), "public", "uploads", "products");

function safeFilename(url: string): string {
  const parts = new URL(url).pathname.split("/").filter(Boolean);
  const joined = parts.slice(-3).join("-") || path.basename(new URL(url).pathname) || "image.jpg";
  return joined.replace(/[^a-zA-Z0-9._-]/g, "_");
}

async function downloadWithCurl(url: string, dest: string): Promise<boolean> {
  try {
    await access(dest);
    return true;
  } catch {
    // continue
  }

  const result = spawnSync(
    "curl.exe",
    [
      "-fsSL",
      "--retry",
      "2",
      "-A",
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      "-e",
      "https://apextomining.com/",
      "-H",
      "Accept: image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
      "-o",
      dest,
      url,
    ],
    { encoding: "utf8" },
  );

  if (result.status !== 0) {
    console.warn(`FAIL curl ${result.status} ${url} ${result.stderr?.slice(0, 120) ?? ""}`);
    return false;
  }

  return true;
}

async function mirrorUrl(url: string | null | undefined): Promise<string | null> {
  if (!url?.trim()) return null;
  if (!url.includes(HOST)) return url;

  const filename = safeFilename(url);
  const dest = path.join(OUT_DIR, filename);
  const ok = await downloadWithCurl(url, dest);
  return ok ? `/uploads/products/${filename}` : null;
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });

  const products = await prisma.product.findMany({
    where: {
      OR: [
        { image: { contains: HOST } },
        { source: { contains: HOST } },
        { externalProductId: { startsWith: "apexto-" } },
      ],
    },
    select: { id: true, name: true, image: true, images: true },
  });

  let updated = 0;
  let failed = 0;

  for (const product of products) {
    const localImage = await mirrorUrl(product.image);
    const localImages: string[] = [];

    for (const img of product.images ?? []) {
      const mirrored = await mirrorUrl(img);
      if (mirrored) localImages.push(mirrored);
    }

    if (!localImage && localImages.length === 0) {
      failed += 1;
      console.warn(`No image saved for: ${product.name}`);
      continue;
    }

    const primary = localImage ?? localImages[0]!;
    const gallery = localImages.length ? localImages : [primary];

    await prisma.product.update({
      where: { id: product.id },
      data: {
        image: primary,
        images: gallery,
      },
    });
    updated += 1;
    console.info(`OK ${product.name} -> ${primary}`);
  }

  console.info(JSON.stringify({ total: products.length, updated, failed }, null, 2));
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
