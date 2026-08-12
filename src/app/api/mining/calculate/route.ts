import { success } from "@/lib/api-response";
import type { MiningCoinId } from "@/lib/mining/coins";
import { withHandler } from "@/middleware/with-handler";
import { miningCalculatorService } from "@/services/mining-calculator-service";
import { miningCalculatorQuerySchema } from "@/validations/mining-calculator";

export const GET = withHandler(async (request) => {
  const params = Object.fromEntries(request.nextUrl.searchParams);
  const query = miningCalculatorQuerySchema.parse(params);

  const result = await miningCalculatorService.calculate({
    coinId: query.coin as MiningCoinId,
    hashrate: query.hashrate,
    hashrateUnit: query.hashrateUnit,
    powerW: query.powerW,
    usdPerKwh: query.electricity,
    poolFeePercent: query.poolFee,
  });

  return success(result);
});
