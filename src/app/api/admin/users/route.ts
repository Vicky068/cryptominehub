import { z } from "zod";
import { success } from "@/lib/api-response";
import { requireAdmin } from "@/middleware/auth-guard";
import { withHandler } from "@/middleware/with-handler";
import { adminService } from "@/services/admin-service";

const listSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
  role: z.enum(["USER", "ADMIN", "SELLER"]).optional(),
});

const updateRoleSchema = z.object({
  userId: z.string().cuid(),
  role: z.enum(["USER", "ADMIN", "SELLER"]),
});

export const GET = withHandler(async (request) => {
  await requireAdmin();
  const params = listSchema.parse(Object.fromEntries(request.nextUrl.searchParams.entries()));
  const result = await adminService.listUsers(params.page, params.limit, params.role);
  return success(result.items, undefined, result.meta);
});

export const PATCH = withHandler(async (request) => {
  await requireAdmin();
  const body = updateRoleSchema.parse(await request.json());
  const user = await adminService.updateUserRole(body.userId, body.role);
  return success(user);
});
