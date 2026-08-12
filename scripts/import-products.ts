import { importMergedProducts } from "../src/services/import-service";
import { MERGED_PRODUCTS_PATH } from "../src/lib/catalog-paths";

const filePath = process.argv[2] ?? MERGED_PRODUCTS_PATH;
const dryRun = process.argv.includes("--dry-run");

importMergedProducts(filePath, { dryRun })
  .then((result) => {
    console.info(JSON.stringify(result, null, 2));
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
