/**
 * Create or update mock buyer and seller test accounts.
 *
 * Usage:
 *   npm run create-mock-users
 */
import { PrismaClient } from "@prisma/client";
import { printMockUserCredentials, seedMockUsers } from "./seed-mock-users";

const prisma = new PrismaClient();

async function main() {
  await seedMockUsers(prisma);
  console.info("Mock accounts ready.\n");
  printMockUserCredentials();
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
