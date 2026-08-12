import { importDbMiningSolutions } from "../src/services/db-mining-solution-import-service";

async function main() {
  console.info("Importing Mining Solutions from data/mining-solutions.json ...\n");
  const result = await importDbMiningSolutions();
  console.info(JSON.stringify(result, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
