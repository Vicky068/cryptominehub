import { success } from "@/lib/api-response";
import { withHandler } from "@/middleware/with-handler";
import { cryptoPriceService } from "@/services/crypto-price-service";

export const GET = withHandler(async () => {
  const prices = await cryptoPriceService.getMarketPrices();
  return success(prices, undefined, { cachedSeconds: 60 });
});
