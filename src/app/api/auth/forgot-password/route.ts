import { success } from "@/lib/api-response";
import { withHandler } from "@/middleware/with-handler";
import { authService } from "@/services/auth-service";
import { forgotPasswordSchema } from "@/validations/auth";

export const POST = withHandler(async (request) => {
  const body = forgotPasswordSchema.parse(await request.json());
  const result = await authService.requestPasswordReset(body);
  return success(result);
});
