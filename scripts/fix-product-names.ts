/**
 * One-off: dedupe Bitmain-style product names already stored in the database.
 * Run: npx tsx scripts/fix-product-names.ts
 * Dry run: npx tsx scripts/fix-product-names.ts --dry-run
 */
import { PrismaClient } from "@prisma/client";
import { normalizeProductName } from "../src/lib/normalize-product-name";
import { slugify } from "../src/lib/slug";

const prisma = new PrismaClient();
const dryRun = process.argv.includes("--dry-run");

async function uniqueSlug(base: string, excludeId: string): Promise<string> {
  const slug = slugify(base);
  let attempt = slug;
  let n = 0;
  while (true) {
    const existing = await prisma.product.findFirst({
      where: { slug: attempt, NOT: { id: excludeId } },
      select: { id: true },
    });
    if (!existing) return attempt;
    n += 1;
    attempt = `${slug}-${n}`;
  }
}

async function main() {
  const products = await prisma.product.findMany({
    select: { id: true, name: true, slug: true },
  });

  let updated = 0;

  for (const product of products) {
    const name = normalizeProductName(product.name);
    if (name === product.name) continue;

    const slug = await uniqueSlug(name, product.id);

    if (dryRun) {
      console.log(`${product.name}`);
      console.log(`  → ${name}`);
      console.log(`  slug: ${product.slug} → ${slug}\n`);
    } else {
      await prisma.product.update({
        where: { id: product.id },
        data: { name, slug },
      });
    }
    updated += 1;
  }

  console.info(dryRun ? `[dry-run] Would update ${updated} products` : `Updated ${updated} products`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
