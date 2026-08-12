import { success } from "@/lib/api-response";
import { AppError, ErrorCodes } from "@/lib/errors";
import { prisma } from "@/lib/db";
import { requireAuth } from "@/middleware/auth-guard";
import { withHandler } from "@/middleware/with-handler";

export const POST = withHandler(async () => {
  const user = await requireAuth();

  if (user.role === "SELLER" || user.role === "ADMIN") {
    return success({ role: user.role });
  }

  if (user.role !== "USER") {
    throw new AppError(ErrorCodes.FORBIDDEN, "Cannot upgrade this account", 403);
  }

  const updated = await prisma.user.update({
    where: { id: user.id },
    data: { role: "SELLER" },
    select: { role: true },
  });

  return success({ role: updated.role });
});
