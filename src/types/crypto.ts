export type CryptoMarketPrice = {
  id: string;
  symbol: string;
  name: string;
  image: string | null;
  priceUsd: number;
  change24hPercent: number | null;
  marketCapUsd: number | null;
  lastUpdated: string;
};

export type CryptoTradeRequestPayload = {
  id: string;
  mode: "BUY" | "SELL";
  assetSymbol: string;
  fiatCurrency: string;
  fiatAmount: number;
  cryptoAmount: number | null;
  name: string;
  email: string;
  phone: string | null;
  govtIdType: string | null;
  govtIdNumber: string | null;
  bankAccountHolder: string | null;
  bankAccountNumber: string | null;
  bankName: string | null;
  bankIfsc: string | null;
  status: "PENDING" | "CONTACTED" | "CLOSED";
  createdAt: string;
};
