import { success } from "@/lib/api-response";
import { requireAdmin } from "@/middleware/auth-guard";
import { withHandler } from "@/middleware/with-handler";
import { adminService } from "@/services/admin-service";

export const GET = withHandler(async () => {
  await requireAdmin();
  const stats = await adminService.getStats();
  return success(stats);
});
