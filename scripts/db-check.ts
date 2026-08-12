import { PrismaClient } from "@prisma/client";
import { getDatabaseConfig } from "../src/lib/database-config";

async function main() {
  const config = getDatabaseConfig();

  console.info("CryptoMineHub database");
  console.info("──────────────────────────────────────");
  console.info(`Environment : ${config.environment}`);
  console.info(`Database    : MySQL`);
  console.info(`ORM         : Prisma`);
  console.info(`Dashboard   : ${config.dashboard}`);
  console.info(`Host        : ${config.host}:${config.port}`);
  console.info(`Database    : ${config.name}`);
  console.info(`User        : ${config.user}`);
  console.info("──────────────────────────────────────");

  const prisma = new PrismaClient({ datasourceUrl: config.url });

  try {
    await prisma.$queryRaw`SELECT 1`;
    const tables = await prisma.$queryRaw<Array<{ TABLE_NAME: string }>>`
      SELECT TABLE_NAME
      FROM information_schema.TABLES
      WHERE TABLE_SCHEMA = DATABASE()
      ORDER BY TABLE_NAME
    `;
    console.info(`Connection  : OK (${tables.length} tables)`);
    process.exitCode = 0;
  } catch (error) {
    console.error("Connection  : FAILED");
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

main();
