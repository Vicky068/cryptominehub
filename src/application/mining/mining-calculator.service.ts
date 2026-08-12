import "server-only";

import { unstable_cache } from "next/cache";
import { calculateMiningProfit, coinShareFromHashrate } from "@/lib/mining/calculate-profit";
import { getMiningCoin, type MiningCoinId } from "@/lib/mining/coins";
import { hashrateToHs, type HashrateUnit } from "@/lib/mining/hashrate";
import { cryptoPriceService } from "@/application/crypto/crypto-price.service";
import type { MiningCalculatorResult } from "@/types/mining-calculator";

type NetworkSnapshot = {
  networkHashrateHs: number;
  networkCoinsPerDay: number;
  coinPriceUsd: number;
  source: string;
};

type BlockchairStats = {
  hashrate_24h: string;
  inflation_24h: number;
  market_price_usd: number;
};

type BlockchainStats = {
  hash_rate: number;
  market_price_usd: number;
  n_btc_mined: number;
  n_blocks_mined: number;
};

async function fetchBlockchair(chain: string): Promise<BlockchairStats> {
  const res = await fetch(`https://api.blockchair.com/${chain}/stats`, {
    next: { revalidate: 300 },
  });
  if (!res.ok) throw new Error(`Blockchair ${chain}: ${res.status}`);
  const json = (await res.json()) as { data: BlockchairStats };
  return json.data;
}

async function fetchBitcoinNetwork(): Promise<NetworkSnapshot> {
  const res = await fetch("https://api.blockchain.info/stats", { next: { revalidate: 300 } });
  if (!res.ok) throw new Error(`Blockchain.info: ${res.status}`);
  const stats = (await res.json()) as BlockchainStats;

  const networkHashrateHs = stats.hash_rate * 1e9;
  const networkCoinsPerDay = stats.n_btc_mined / 1e8;

  return {
    networkHashrateHs,
    networkCoinsPerDay,
    coinPriceUsd: stats.market_price_usd,
    source: "blockchain.info",
  };
}

async function fetchBlockchairNetwork(chain: string, decimals: number): Promise<NetworkSnapshot> {
  const stats = await fetchBlockchair(chain);
  const networkHashrateHs = Number(stats.hashrate_24h);
  const networkCoinsPerDay = stats.inflation_24h / 10 ** decimals;

  return {
    networkHashrateHs,
    networkCoinsPerDay,
    coinPriceUsd: stats.market_price_usd,
    source: `blockchair/${chain}`,
  };
}

async function fetchKaspaNetwork(): Promise<NetworkSnapshot> {
  const [hashRes, rewardRes, priceRow] = await Promise.all([
    fetch("https://api.kaspa.org/info/hashrate?string=true", { next: { revalidate: 300 } }),
    fetch("https://api.kaspa.org/info/blockreward?string=true", { next: { revalidate: 300 } }),
    cryptoPriceService.getPriceBySymbol("KAS"),
  ]);

  if (!hashRes.ok || !rewardRes.ok) throw new Error("Kaspa API unavailable");

  const hashJson = (await hashRes.json()) as number | { hashrate: number };
  const hashrateTh = typeof hashJson === "number" ? hashJson : Number(hashJson.hashrate);
  const rewardJson = (await rewardRes.json()) as number | { blockreward: number };
  const reward = typeof rewardJson === "number" ? rewardJson : Number(rewardJson.blockreward);
  const blocksPerDay = 86400 * 10;

  return {
    networkHashrateHs: hashrateTh * 1e12,
    networkCoinsPerDay: blocksPerDay * reward,
    coinPriceUsd: priceRow?.priceUsd ?? 0,
    source: "kaspa.org",
  };
}

async function fetchWhatToMineByAlgorithm(algorithm: string): Promise<NetworkSnapshot | null> {
  const res = await fetch("https://whattomine.com/coins.json", { next: { revalidate: 300 } });
  if (!res.ok) return null;

  const json = (await res.json()) as {
    coins: Record<
      string,
      {
        algorithm: string;
        nethash: number;
        block_time: string;
        block_reward: number;
        exchange_rate: number;
        exchange_rate_curr: string;
        btc_revenue24: string;
      }
    >;
  };

  const needle = algorithm.toLowerCase();
  const match = Object.values(json.coins).find((c) => c.algorithm.toLowerCase().includes(needle));
  if (!match) return null;

  const blockTime = Number(match.block_time);
  const blocksPerDay = blockTime > 0 ? 86400 / blockTime : 0;
  const networkCoinsPerDay = blocksPerDay * match.block_reward;

  let coinPriceUsd = match.exchange_rate;
  if (match.exchange_rate_curr === "BTC") {
    const btc = await fetchBitcoinNetwork();
    coinPriceUsd = match.exchange_rate * btc.coinPriceUsd;
  }

  return {
    networkHashrateHs: match.nethash,
    networkCoinsPerDay,
    coinPriceUsd,
    source: `whattomine/${match.algorithm}`,
  };
}

const getCachedNetwork = unstable_cache(
  async (coinId: MiningCoinId): Promise<NetworkSnapshot> => {
    switch (coinId) {
      case "btc":
        return fetchBitcoinNetwork();
      case "ltc":
        return fetchBlockchairNetwork("litecoin", 8);
      case "doge":
        return fetchBlockchairNetwork("dogecoin", 8);
      case "bch":
        return fetchBlockchairNetwork("bitcoin-cash", 8);
      case "kas":
        return fetchKaspaNetwork();
      case "etc": {
        const wtm = await fetchWhatToMineByAlgorithm("Etchash");
        if (wtm) return wtm;
        throw new Error("ETC network data unavailable");
      }
      default:
        throw new Error("Unsupported coin");
    }
  },
  ["mining-network-snapshot-v2"],
  { revalidate: 300 },
);

export type CalculateMiningInput = {
  coinId: MiningCoinId;
  hashrate: number;
  hashrateUnit: HashrateUnit;
  powerW: number;
  usdPerKwh: number;
  poolFeePercent?: number;
};

export const miningCalculatorService = {
  async calculate(input: CalculateMiningInput): Promise<MiningCalculatorResult> {
    const coin = getMiningCoin(input.coinId);
    if (!coin) throw new Error("Unknown coin");

    const network = await getCachedNetwork(input.coinId);
    const userHs = hashrateToHs(input.hashrate, input.hashrateUnit);

    let coinPriceUsd = network.coinPriceUsd;
    if (coinPriceUsd <= 0) {
      const live = await cryptoPriceService.getPriceBySymbol(coin.symbol);
      coinPriceUsd = live?.priceUsd ?? 0;
    }

    const dailyCoinAmount = coinShareFromHashrate(
      userHs,
      network.networkHashrateHs,
      network.networkCoinsPerDay,
    );

    const profit = calculateMiningProfit({
      dailyCoinAmount,
      coinPriceUsd,
      powerW: input.powerW,
      usdPerKwh: input.usdPerKwh,
      poolFeePercent: input.poolFeePercent,
    });

    return {
      ...profit,
      meta: {
        coinId: input.coinId,
        symbol: coin.symbol,
        coinPriceUsd,
        networkHashrateHs: network.networkHashrateHs,
        networkCoinsPerDay: network.networkCoinsPerDay,
        source: network.source,
        fetchedAt: new Date().toISOString(),
      },
    };
  },
};
