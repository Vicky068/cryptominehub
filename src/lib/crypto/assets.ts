/** Mining-relevant assets tracked on /crypto pages (CoinGecko `id`). */
export const CRYPTO_ASSETS = [
  { id: "bitcoin", symbol: "BTC", name: "Bitcoin" },
  { id: "ethereum", symbol: "ETH", name: "Ethereum" },
  { id: "kaspa", symbol: "KAS", name: "Kaspa" },
  { id: "litecoin", symbol: "LTC", name: "Litecoin" },
  { id: "dogecoin", symbol: "DOGE", name: "Dogecoin" },
  { id: "solana", symbol: "SOL", name: "Solana" },
  { id: "monero", symbol: "XMR", name: "Monero" },
  { id: "bitcoin-cash", symbol: "BCH", name: "Bitcoin Cash" },
  { id: "zcash", symbol: "ZEC", name: "Zcash" },
  { id: "ravencoin", symbol: "RVN", name: "Ravencoin" },
  { id: "alephium", symbol: "ALPH", name: "Alephium" },
  { id: "ethereum-classic", symbol: "ETC", name: "Ethereum Classic" },
] as const;

export const COINGECKO_IDS = CRYPTO_ASSETS.map((a) => a.id).join(",");

export const CRYPTO_SYMBOLS = CRYPTO_ASSETS.map((a) => a.symbol);

export function symbolToCoingeckoId(symbol: string): string | undefined {
  const upper = symbol.toUpperCase();
  return CRYPTO_ASSETS.find((a) => a.symbol === upper)?.id;
}
