import { success } from "@/lib/api-response";
import { withHandler } from "@/middleware/with-handler";
import { authService } from "@/services/auth-service";
import { resetPasswordSchema } from "@/validations/auth";

export const POST = withHandler(async (request) => {
  const body = resetPasswordSchema.parse(await request.json());
  const result = await authService.resetPassword(body);
  return success(result);
});
