export type ProfitPeriod = {
  period: "Daily" | "Weekly" | "Monthly" | "Yearly";
  revenue: number;
  cost: number;
  profit: number;
};

export type MiningProfitResult = {
  dailyRevenue: number;
  dailyCost: number;
  dailyProfit: number;
  coinAmountPerDay: number;
  periods: ProfitPeriod[];
};

export function electricityCostPerDay(powerW: number, usdPerKwh: number): number {
  return (powerW / 1000) * 24 * usdPerKwh;
}

export function buildProfitPeriods(dailyRevenue: number, dailyCost: number): ProfitPeriod[] {
  const dailyProfit = dailyRevenue - dailyCost;
  const multipliers: { period: ProfitPeriod["period"]; days: number }[] = [
    { period: "Daily", days: 1 },
    { period: "Weekly", days: 7 },
    { period: "Monthly", days: 30 },
    { period: "Yearly", days: 365 },
  ];

  return multipliers.map(({ period, days }) => ({
    period,
    revenue: dailyRevenue * days,
    cost: dailyCost * days,
    profit: dailyProfit * days,
  }));
}

export function calculateMiningProfit(input: {
  dailyCoinAmount: number;
  coinPriceUsd: number;
  powerW: number;
  usdPerKwh: number;
  poolFeePercent?: number;
}): MiningProfitResult {
  const poolMultiplier = 1 - (input.poolFeePercent ?? 0) / 100;
  const dailyRevenue = input.dailyCoinAmount * input.coinPriceUsd * poolMultiplier;
  const dailyCost = electricityCostPerDay(input.powerW, input.usdPerKwh);
  const dailyProfit = dailyRevenue - dailyCost;

  return {
    dailyRevenue,
    dailyCost,
    dailyProfit,
    coinAmountPerDay: input.dailyCoinAmount * poolMultiplier,
    periods: buildProfitPeriods(dailyRevenue, dailyCost),
  };
}

/** Share of network emission based on hashrate proportion. */
export function coinShareFromHashrate(
  userHashrateHs: number,
  networkHashrateHs: number,
  networkCoinsPerDay: number,
): number {
  if (networkHashrateHs <= 0 || userHashrateHs <= 0) return 0;
  return (userHashrateHs / networkHashrateHs) * networkCoinsPerDay;
}
