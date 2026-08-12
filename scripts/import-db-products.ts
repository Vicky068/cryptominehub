import path from "path";
import { importDbProducts } from "../src/services/db-catalog-import-service";

const fileArg = process.argv[2];
const filePath = fileArg
  ? path.isAbsolute(fileArg)
    ? fileArg
    : path.join(process.cwd(), fileArg)
  : path.join(process.cwd(), "data", "products.json");

importDbProducts(filePath)
  .then((result) => {
    console.info(JSON.stringify(result, null, 2));
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
