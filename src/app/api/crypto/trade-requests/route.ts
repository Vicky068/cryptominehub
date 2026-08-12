import { created } from "@/lib/api-response";
import { auth } from "@/lib/auth";
import { withHandler } from "@/middleware/with-handler";
import { cryptoTradeService } from "@/services/crypto-trade-service";
import { createCryptoTradeRequestSchema } from "@/validations/crypto";

export const POST = withHandler(async (request) => {
  const body = createCryptoTradeRequestSchema.parse(await request.json());
  const session = await auth();
  const trade = await cryptoTradeService.create(body, session?.user?.id);
  return created(trade);
});
