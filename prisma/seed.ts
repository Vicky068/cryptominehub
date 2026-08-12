import { hash } from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import { importMergedProducts } from "../src/services/import-service";
import { MERGED_PRODUCTS_PATH } from "../src/lib/catalog-paths";
import { printMockUserCredentials, seedMockUsers } from "../scripts/seed-mock-users";

const prisma = new PrismaClient();

async function seedAdmin() {
  const email = process.env.SEED_ADMIN_EMAIL ?? "admin@cryptominehub.com";
  const password = process.env.SEED_ADMIN_PASSWORD ?? "ChangeMe123!";

  const passwordHash = await hash(password, 12);

  await prisma.user.upsert({
    where: { email },
    update: { role: "ADMIN", passwordHash },
    create: {
      email,
      name: "Platform Admin",
      role: "ADMIN",
      passwordHash,
    },
  });

  console.info(`Admin user ready: ${email}`);
}

async function seedSampleListings() {
  const existing = await prisma.listing.count();
  if (existing > 0) {
    console.info(`Listings already present (${existing}), skipping sample listings`);
    return;
  }

  const seller =
    (await prisma.user.findFirst({ where: { email: "seller@cryptominehub.com" } })) ??
    (await prisma.user.findFirst({ where: { role: "SELLER" } })) ??
    (await prisma.user.findFirst({ where: { role: "ADMIN" } }));
  if (!seller) {
    console.warn("No user for sample listings");
    return;
  }

  const products = await prisma.product.findMany({
    where: { category: "MINER", isActive: true },
    take: 3,
    orderBy: { createdAt: "desc" },
  });
  if (!products.length) {
    console.warn("No miner products for sample listings — import products first");
    return;
  }

  const samples = [
    { condition: "USED" as const, price: 4200, location: "Lucknow, India" },
    { condition: "REFURBISHED" as const, price: 5800, location: "Kathmandu, Nepal" },
    { condition: "USED" as const, price: 3100, location: "Dhaka, Bangladesh" },
  ];

  for (let i = 0; i < Math.min(products.length, samples.length); i++) {
    const product = products[i]!;
    const sample = samples[i]!;
    await prisma.listing.create({
      data: {
        title: `Used ${product.name}`,
        description: `Verified used listing for ${product.name}. Runtime and condition notes available on request.`,
        condition: sample.condition,
        price: sample.price,
        images: product.image ? [product.image] : [],
        location: sample.location,
        isApproved: true,
        isSold: false,
        userId: seller.id,
        productId: product.id,
      },
    });
  }

  console.info(`Created ${Math.min(products.length, samples.length)} approved sample listings`);
}

async function main() {
  await seedAdmin();
  await seedMockUsers(prisma, { withSamples: false });

  const importPath = process.env.IMPORT_PRODUCTS_PATH ?? MERGED_PRODUCTS_PATH;

  try {
    const result = await importMergedProducts(importPath);
    console.info(
      `Product import (${importPath}): created=${result.created} updated=${result.updated} skipped=${result.skipped} errors=${result.errors.length}`,
    );
    if (result.errors.length > 0) {
      console.warn(result.errors.slice(0, 15));
    }
  } catch (error) {
    console.warn(
      "merged-products.json not imported:",
      error instanceof Error ? error.message : error,
    );
    console.warn("Place data/merged-products.json in the project and run: npm run db:seed");
  }

  await seedMockUsers(prisma, { withSamples: true });
  await seedSampleListings();
  printMockUserCredentials();
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
