import { success } from "@/lib/api-response";
import { getDatabaseConfig } from "@/lib/database-config";
import { prisma } from "@/infrastructure/database/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  const db = getDatabaseConfig();

  try {
    await prisma.$queryRaw`SELECT 1`;
    return success({
      ok: true,
      database: {
        host: db.host,
        name: db.name,
        user: db.user,
        connected: true,
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("[health] Database check failed:", error);
    return success({
      ok: false,
      database: {
        host: db.host,
        name: db.name,
        user: db.user,
        connected: false,
        error: message,
      },
    });
  }
}
