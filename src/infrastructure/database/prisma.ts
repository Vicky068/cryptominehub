import "server-only";

import { PrismaClient } from "@prisma/client";
import { ensureDatabaseUrl, getDatabaseConfig } from "@/lib/database-config";

ensureDatabaseUrl();

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient | undefined };
const databaseUrl = getDatabaseConfig().url;

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    datasourceUrl: databaseUrl,
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
