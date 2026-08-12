import "server-only";

import { unstable_cache } from "next/cache";
import { COINGECKO_IDS } from "@/lib/crypto/assets";
import type { CryptoMarketPrice } from "@/types/crypto";

type CoinGeckoMarketRow = {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number | null;
  market_cap: number | null;
  price_change_percentage_24h: number | null;
  last_updated: string;
};

async function fetchFromCoinGecko(): Promise<CryptoMarketPrice[]> {
  const params = new URLSearchParams({
    vs_currency: "usd",
    ids: COINGECKO_IDS,
    order: "market_cap_desc",
    sparkline: "false",
    price_change_percentage: "24h",
  });

  const headers: HeadersInit = { Accept: "application/json" };
  const apiKey = process.env.COINGECKO_API_KEY?.trim();
  if (apiKey) {
    headers["x-cg-demo-api-key"] = apiKey;
  }

  const res = await fetch(`https://api.coingecko.com/api/v3/coins/markets?${params}`, {
    headers,
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error(`CoinGecko error: ${res.status}`);
  }

  const rows = (await res.json()) as CoinGeckoMarketRow[];

  return rows
    .filter((row) => row.current_price != null)
    .map((row) => ({
      id: row.id,
      symbol: row.symbol.toUpperCase(),
      name: row.name,
      image: row.image ?? null,
      priceUsd: row.current_price!,
      change24hPercent: row.price_change_percentage_24h,
      marketCapUsd: row.market_cap,
      lastUpdated: row.last_updated,
    }));
}

const getCachedPrices = unstable_cache(fetchFromCoinGecko, ["crypto-market-prices"], {
  revalidate: 60,
  tags: ["crypto-prices"],
});

export const cryptoPriceService = {
  async getMarketPrices(): Promise<CryptoMarketPrice[]> {
    try {
      return await getCachedPrices();
    } catch {
      return [];
    }
  },

  async getPriceBySymbol(symbol: string): Promise<CryptoMarketPrice | undefined> {
    const prices = await this.getMarketPrices();
    return prices.find((p) => p.symbol === symbol.toUpperCase());
  },
};
