export type HashrateUnit = "H/s" | "KH/s" | "MH/s" | "GH/s" | "TH/s" | "PH/s" | "EH/s";

const MULTIPLIERS: Record<HashrateUnit, number> = {
  "H/s": 1,
  "KH/s": 1e3,
  "MH/s": 1e6,
  "GH/s": 1e9,
  "TH/s": 1e12,
  "PH/s": 1e15,
  "EH/s": 1e18,
};

export function hashrateToHs(value: number, unit: HashrateUnit): number {
  return value * MULTIPLIERS[unit];
}

export function hsToThs(hs: number): number {
  return hs / 1e12;
}

export function suggestUnitForAlgorithm(algorithm: string): HashrateUnit {
  const a = algorithm.toLowerCase();
  if (a.includes("sha-256") || a.includes("sha256")) return "TH/s";
  if (a.includes("scrypt")) return "GH/s";
  if (a.includes("kheavy") || a.includes("kaspa")) return "TH/s";
  if (a.includes("ethash") || a.includes("etchash")) return "MH/s";
  return "TH/s";
}
