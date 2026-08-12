import { success } from "@/lib/api-response";
import { requireAdmin } from "@/middleware/auth-guard";
import { withHandler } from "@/middleware/with-handler";
import { cryptoTradeService } from "@/services/crypto-trade-service";
import { updateCryptoTradeRequestStatusSchema } from "@/validations/crypto";

export const GET = withHandler(async (request) => {
  await requireAdmin();
  const limit = Number(request.nextUrl.searchParams.get("limit") ?? 50);
  const trades = await cryptoTradeService.listForAdmin(limit);
  return success(trades);
});

export const PATCH = withHandler(async (request) => {
  await requireAdmin();
  const input = updateCryptoTradeRequestStatusSchema.parse(await request.json());
  const trade = await cryptoTradeService.updateStatus(input);
  return success(trade);
});
