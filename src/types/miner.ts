export type MinerAvailability = "In stock" | "Pre-order" | "Limited" | "Quote only";

export type Miner = {
  id?: string;
  slug: string;
  name: string;
  brand: string;
  algorithm: string;
  category: string;
  image: string;
  hashrate: string;
  power: number;
  efficiency: string;
  revenueDay: number;
  electricityDay: number;
  profitDay: number;
  roiMonths: number;
  price: number;
  availability: MinerAvailability;
  noise: string;
  cooling: "Air" | "Hydro" | "Immersion ready";
  description: string;
  specs: Record<string, string>;
};

export type UsedMiner = Miner & {
  usedSlug: string;
  condition: "Excellent" | "Good" | "Refurbished" | "Parts only";
  runtime: string;
  country: string;
  location: string;
  seller: string;
  verifiedSeller: boolean;
  expectedPrice: number;
  quantity: number;
  hashboardStatus: string;
  psuStatus: string;
};

export type Guide = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
};
