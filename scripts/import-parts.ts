import path from "path";
import { importDbProducts } from "../src/services/db-catalog-import-service";

async function main() {
  const filePath = path.join(process.cwd(), "data", "products.parts.json");
  console.info("Importing parts from data/products.parts.json ...\n");
  const result = await importDbProducts(filePath);
  console.info(JSON.stringify(result, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
