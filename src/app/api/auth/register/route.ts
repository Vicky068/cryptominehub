import { created } from "@/lib/api-response";
import { withHandler } from "@/middleware/with-handler";
import { authService } from "@/services/auth-service";
import { registerSchema } from "@/validations/auth";

export const POST = withHandler(async (request) => {
  const body = registerSchema.parse(await request.json());
  const user = await authService.register(body);
  return created(user);
});
