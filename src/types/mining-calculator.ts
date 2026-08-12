import type { MiningCoinId } from "@/lib/mining/coins";
import type { HashrateUnit } from "@/lib/mining/hashrate";
import type { MiningProfitResult } from "@/lib/mining/calculate-profit";

export type MiningCalculatorMeta = {
  coinId: MiningCoinId;
  symbol: string;
  coinPriceUsd: number;
  networkHashrateHs: number;
  networkCoinsPerDay: number;
  source: string;
  fetchedAt: string;
};

export type MiningCalculatorResult = MiningProfitResult & {
  meta: MiningCalculatorMeta;
};
