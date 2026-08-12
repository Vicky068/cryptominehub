import type { HashrateUnit } from "@/lib/mining/hashrate";

export type MiningCoinId = "btc" | "ltc" | "doge" | "kas" | "bch" | "etc";

export type MiningCoinConfig = {
  id: MiningCoinId;
  label: string;
  symbol: string;
  algorithm: string;
  defaultHashrate: number;
  defaultHashrateUnit: HashrateUnit;
  defaultPowerW: number;
};

export const MINING_CALCULATOR_COINS: MiningCoinConfig[] = [
  {
    id: "btc",
    label: "Bitcoin (SHA-256)",
    symbol: "BTC",
    algorithm: "SHA-256",
    defaultHashrate: 140,
    defaultHashrateUnit: "TH/s",
    defaultPowerW: 3000,
  },
  {
    id: "kas",
    label: "Kaspa (kHeavyHash)",
    symbol: "KAS",
    algorithm: "kHeavyHash",
    defaultHashrate: 100,
    defaultHashrateUnit: "TH/s",
    defaultPowerW: 2800,
  },
  {
    id: "ltc",
    label: "Litecoin (Scrypt)",
    symbol: "LTC",
    algorithm: "Scrypt",
    defaultHashrate: 9,
    defaultHashrateUnit: "GH/s",
    defaultPowerW: 3250,
  },
  {
    id: "doge",
    label: "Dogecoin (Scrypt)",
    symbol: "DOGE",
    algorithm: "Scrypt",
    defaultHashrate: 9,
    defaultHashrateUnit: "GH/s",
    defaultPowerW: 3250,
  },
  {
    id: "bch",
    label: "Bitcoin Cash (SHA-256)",
    symbol: "BCH",
    algorithm: "SHA-256",
    defaultHashrate: 140,
    defaultHashrateUnit: "TH/s",
    defaultPowerW: 3000,
  },
  {
    id: "etc",
    label: "Ethereum Classic (Etchash)",
    symbol: "ETC",
    algorithm: "Etchash",
    defaultHashrate: 200,
    defaultHashrateUnit: "MH/s",
    defaultPowerW: 1200,
  },
];

export function getMiningCoin(id: string): MiningCoinConfig | undefined {
  return MINING_CALCULATOR_COINS.find((c) => c.id === id);
}
