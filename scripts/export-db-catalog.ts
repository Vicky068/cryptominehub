import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const outDir = path.join(process.cwd(), "data");

function money(value: unknown): number | null {
  if (value === null || value === undefined) return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

async function main() {
  await mkdir(outDir, { recursive: true });

  const products = await prisma.product.findMany({
    include: { minerSpec: true },
    orderBy: [{ productType: "asc" }, { brand: "asc" }, { name: "asc" }],
  });

  const productsJson = products.map((p) => ({
    // Product table
    name: p.name,
    slug: p.slug,
    brand: p.brand,
    productType: p.productType,
    category: p.category,
    description: p.description,
    shortDescription: p.shortDescription,
    image: p.image,
    images: p.images,
    price: money(p.price),
    discountedPrice: money(p.discountedPrice),
    currency: p.currency,
    stock: p.stock,
    stockStatus: p.stockStatus,
    isActive: p.isActive,
    isFeatured: p.isFeatured,
    isDiscontinued: p.isDiscontinued,
    metaTitle: p.metaTitle,
    metaDescription: p.metaDescription,
    source: p.source,
    externalProductId: p.externalProductId,
    // MinerSpec table (nested when present)
    minerSpec: p.minerSpec
      ? {
          algorithm: p.minerSpec.algorithm,
          supportedCoins: p.minerSpec.supportedCoins,
          hashrate: p.minerSpec.hashrate,
          hashrateUnit: p.minerSpec.hashrateUnit,
          hashrateValue: p.minerSpec.hashrateValue,
          power: p.minerSpec.power,
          efficiency: p.minerSpec.efficiency,
          coolingType: p.minerSpec.coolingType,
          profitability: p.minerSpec.profitability,
          profitabilityINR: p.minerSpec.profitabilityINR,
          releaseDate: p.minerSpec.releaseDate,
          noiseLevel: p.minerSpec.noiseLevel,
          voltage: p.minerSpec.voltage,
          dimensions: p.minerSpec.dimensions,
          weight: p.minerSpec.weight,
        }
      : null,
  }));

  const solutions = await prisma.miningSolution.findMany({
    orderBy: [{ solutionType: "asc" }, { series: "asc" }, { name: "asc" }],
  });

  const solutionsJson = solutions.map((s) => ({
    // MiningSolution table
    name: s.name,
    slug: s.slug,
    sku: s.sku,
    model: s.model,
    brand: s.brand,
    solutionType: s.solutionType,
    series: s.series,
    scale: s.scale,
    category: s.category,
    categories: s.categories,
    description: s.description,
    shortDescription: s.shortDescription,
    features: s.features,
    faqs: s.faqs,
    specs: s.specs,
    attributes: s.attributes,
    image: s.image,
    images: s.images,
    price: money(s.price),
    priceMin: money(s.priceMin),
    priceMax: money(s.priceMax),
    currency: s.currency,
    onSale: s.onSale,
    stockLabel: s.stockLabel,
    isInStock: s.isInStock,
    isOnBackorder: s.isOnBackorder,
    dimensions: s.dimensions,
    weight: s.weight,
    power: s.power,
    cooling: s.cooling,
    noise: s.noise,
    warranty: s.warranty,
    isActive: s.isActive,
    source: s.source,
    sourceUrl: s.sourceUrl,
    externalProductId: s.externalProductId,
  }));

  const miners = productsJson.filter((p) => p.productType === "MINER");
  const parts = productsJson.filter((p) => p.productType === "ACCESSORY" || p.productType === "PART");
  const solutionProducts = productsJson.filter((p) => p.productType === "SOLUTION");

  await writeFile(path.join(outDir, "products.json"), JSON.stringify(productsJson, null, 2), "utf8");
  await writeFile(path.join(outDir, "products.miners.json"), JSON.stringify(miners, null, 2), "utf8");
  await writeFile(path.join(outDir, "products.parts.json"), JSON.stringify(parts, null, 2), "utf8");
  await writeFile(
    path.join(outDir, "products.solutions.json"),
    JSON.stringify(solutionProducts, null, 2),
    "utf8",
  );
  await writeFile(
    path.join(outDir, "mining-solutions.json"),
    JSON.stringify(solutionsJson, null, 2),
    "utf8",
  );

  const schema = {
    description: "CryptoMineHub catalog JSON shaped to Prisma tables",
    tables: {
      Product: "products.json (also split: products.miners.json, products.parts.json, products.solutions.json)",
      MinerSpec: "nested under Product.minerSpec",
      MiningSolution: "mining-solutions.json",
    },
    enums: {
      ProductType: ["MINER", "ACCESSORY", "PART", "SOLUTION"],
      ProductCategory: [
        "MINER",
        "USED_MINER",
        "CABLE",
        "PSU",
        "FAN",
        "CONTROL_BOARD",
        "HASHBOARD",
        "HYDRO_PART",
        "ACCESSORY",
        "MINING_SOLUTION",
      ],
      ProductStockStatus: ["IN_STOCK", "OUT_OF_STOCK", "PREORDER"],
      CoolingType: ["AIR", "HYDRO", "IMMERSION"],
      SolutionType: ["HYDRO_COOLING", "IMMERSION_COOLING", "AIR_COOLING", "POWER_GENERATION"],
    },
    counts: {
      products: productsJson.length,
      miners: miners.length,
      parts: parts.length,
      solutionProducts: solutionProducts.length,
      miningSolutions: solutionsJson.length,
    },
  };

  await writeFile(path.join(outDir, "schema.catalog.json"), JSON.stringify(schema, null, 2), "utf8");

  console.info(JSON.stringify(schema.counts, null, 2));
  console.info("Wrote DB-shaped JSON to data/");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
