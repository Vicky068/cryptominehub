import type {
  CoolingType,
  ProductCategory,
  ProductStockStatus,
  ProductType,
} from "@prisma/client";
import { normalizeProductName } from "@/lib/normalize-product-name";
import { slugify } from "@/lib/slug";
import type { DbProductRecord } from "@/domain/catalog/db-product.types";

export type MergedProductRecord = {
  id?: string | number;
  productId?: string | null;
  externalProductId?: string;
  name: string;
  slug?: string;
  brand?: string;
  productLine?: string;
  productType?: string;
  category?: string;
  categories?: string[];
  catalogType?: string;
  partType?: string;
  description?: string | null;
  shortDescription?: string;
  image?: string | null;
  images?: Array<string | { src?: string | null } | null>;
  price?: number | string | null;
  discountedPrice?: number | string | null;
  currency?: string;
  stock?: number | string;
  stockStatus?: string | number;
  source?: string;
  sourceMatched?: boolean;
  minerUrl?: string;
  url?: string;
  algorithm?: string;
  supportedCoins?: string[] | string | null;
  coins?: string[] | string | null;
  hashrate?: number | string | null;
  hashrateUnit?: string;
  hashrateValue?: number | null;
  power?: string | number | null;
  efficiency?: string | null;
  coolingType?: string | null;
  cooling?: string | null;
  profitability?: string | number | null;
  profitabilityINR?: number | null;
  releaseDate?: string;
  release?: string;
  noiseLevel?: string;
  noise?: string;
  voltage?: string;
  dimensions?: string;
  weight?: string;
  isDiscontinued?: boolean;
  specs?: Record<string, string>;
  rawBitmain?: {
    preSellFlag?: string;
    productStatus?: number;
    subtitle?: string;
  } | null;
};

export type MergedCatalogFile = {
  meta: {
    name: string;
    description: string;
    schema: "DbProductRecord";
    schemaRef: string;
    version: number;
    generatedAt: string;
    sources: string[];
    counts: {
      total: number;
      miners: number;
      accessories: number;
      parts: number;
      solutions: number;
    };
    relatedFiles: {
      miners: string;
      parts: string;
      solutions: string;
      miningSolutions: string;
    };
  };
  products: DbProductRecord[];
};

const PRODUCT_TYPES = new Set(["MINER", "ACCESSORY", "PART", "SOLUTION"]);

export function isDbProductRecord(value: unknown): value is DbProductRecord {
  if (!value || typeof value !== "object") return false;
  const record = value as DbProductRecord;
  return (
    typeof record.name === "string" &&
    typeof record.brand === "string" &&
    PRODUCT_TYPES.has(record.productType) &&
    typeof record.category === "string"
  );
}

export function isLegacyMergedRecord(value: unknown): value is MergedProductRecord {
  if (!value || typeof value !== "object") return false;
  if (isDbProductRecord(value)) return false;
  const record = value as MergedProductRecord;
  return typeof record.name === "string";
}

export function parseCatalogProducts(
  parsed: unknown,
): Array<DbProductRecord | MergedProductRecord> {
  if (Array.isArray(parsed)) return parsed;
  if (parsed && typeof parsed === "object" && "products" in parsed) {
    const products = (parsed as { products?: unknown }).products;
    return Array.isArray(products) ? products : [];
  }
  return [];
}

const CATEGORY_MAP: Record<string, ProductCategory> = {
  miner: "MINER",
  whatsminer: "MINER",
  antminer: "MINER",
  "bitmain-antminer": "MINER",
  "iceriver-miner": "MINER",
  goldshell: "MINER",
  avalonminer: "MINER",
  jasminer: "MINER",
  elphapex: "MINER",
  bitdeer: "MINER",
  volcminer: "MINER",
  fluminer: "MINER",
  pinecone: "MINER",
  ipollo: "MINER",
  ibelink: "MINER",
  "dragonball-miner": "MINER",
  bombax: "MINER",
  colengine: "MINER",
  "solo-miner": "MINER",
  "other-brand": "MINER",
  "used-miner": "USED_MINER",
  used_miner: "USED_MINER",
  cable: "CABLE",
  psu: "PSU",
  "power supply": "PSU",
  fan: "FAN",
  "control-board": "CONTROL_BOARD",
  control_board: "CONTROL_BOARD",
  "control board": "CONTROL_BOARD",
  hashboard: "HASHBOARD",
  "hydro-part": "HYDRO_PART",
  hydro_part: "HYDRO_PART",
  accessory: "ACCESSORY",
  accessories: "ACCESSORY",
  "parts-accessories": "ACCESSORY",
  "parts/accessories": "ACCESSORY",
  "power-supply": "PSU",
  "miner-fans": "FAN",
  "miner fans": "FAN",
  "power-cord": "CABLE",
  "power cord": "CABLE",
  pdu: "ACCESSORY",
  "oil-cooled-parts": "HYDRO_PART",
  "oil-cooled": "HYDRO_PART",
  "water-cooling-plate": "HYDRO_PART",
  "pay-the-price-difference": "ACCESSORY",
  "pay the price difference": "ACCESSORY",
  others: "ACCESSORY",
  antfarm: "ACCESSORY",
  antrack: "ACCESSORY",
  antspace: "ACCESSORY",
  part: "HYDRO_PART",
};

const TYPE_MAP: Record<string, ProductType> = {
  miner: "MINER",
  whatsminer: "MINER",
  antminer: "MINER",
  "bitmain-antminer": "MINER",
  "iceriver-miner": "MINER",
  goldshell: "MINER",
  avalonminer: "MINER",
  jasminer: "MINER",
  elphapex: "MINER",
  bitdeer: "MINER",
  volcminer: "MINER",
  fluminer: "MINER",
  pinecone: "MINER",
  ipollo: "MINER",
  ibelink: "MINER",
  "dragonball-miner": "MINER",
  bombax: "MINER",
  colengine: "MINER",
  "solo-miner": "MINER",
  "other-brand": "MINER",
  accessory: "ACCESSORY",
  accessories: "ACCESSORY",
  "parts-accessories": "ACCESSORY",
  part: "PART",
  parts: "PART",
  "power-supply": "ACCESSORY",
  "miner-fans": "ACCESSORY",
  "power-cord": "ACCESSORY",
  pdu: "ACCESSORY",
  "oil-cooled-parts": "PART",
  "water-cooling-plate": "PART",
  "pay-the-price-difference": "ACCESSORY",
  cable: "ACCESSORY",
  "control-board": "PART",
  hashboard: "PART",
};

const IGNORE_PRODUCT_TYPES = new Set(["variable", "simple", "grouped", "external"]);

const COIN_ALIASES: Record<string, string> = {
  bitcoin: "BTC",
  btc: "BTC",
  bch: "BCH",
  bsv: "BSV",
  ethereum: "ETH",
  eth: "ETH",
  litecoin: "LTC",
  ltc: "LTC",
  dogecoin: "DOGE",
  doge: "DOGE",
  kaspa: "KAS",
  kas: "KAS",
};

function normalizeAlgorithm(value?: string | null): string | undefined {
  const algo = value?.trim();
  if (!algo) return undefined;
  if (/^sha[\s-]?256$/i.test(algo)) return "SHA-256";
  if (/^ethash$/i.test(algo)) return "Ethash";
  return algo;
}

function mapCooling(value?: string | null): CoolingType | undefined {
  if (!value) return undefined;
  const normalized = value.toLowerCase();
  if (normalized === "2" || normalized.includes("hydro")) return "HYDRO";
  if (normalized.includes("immersion")) return "IMMERSION";
  if (normalized === "1" || normalized.includes("air")) return "AIR";
  return "AIR";
}

function mapStockStatus(record: MergedProductRecord): ProductStockStatus {
  const raw = record.stockStatus ?? record.stock;
  if (typeof raw === "number") {
    if (raw === 0) return "OUT_OF_STOCK";
    if (raw === 2 || raw === 3) return "PREORDER";
    return "IN_STOCK";
  }

  if (typeof raw === "string") {
    const plain = raw.replace(/<[^>]+>/g, " ").toLowerCase();
    if (plain.includes("sold out") || plain.includes("out of stock")) return "OUT_OF_STOCK";
    if (plain.includes("backorder") || plain.includes("pre-order") || plain.includes("preorder")) {
      return "PREORDER";
    }
    if (plain.includes("in stock") || plain.includes("available")) return "IN_STOCK";

    const v = plain.toUpperCase().replace(/[\s-]/g, "_");
    if (v.includes("PRE")) return "PREORDER";
    if (v.includes("OUT") || v.includes("SOLD")) return "OUT_OF_STOCK";
    return "IN_STOCK";
  }

  if (record.rawBitmain?.preSellFlag === "1") return "PREORDER";
  if (record.description?.toLowerCase().includes("pre-order")) return "PREORDER";
  if (record.description?.toLowerCase().includes("shipping in")) return "PREORDER";

  if (record.isDiscontinued && !parsePrice(record.price)) return "OUT_OF_STOCK";

  return "IN_STOCK";
}

function parseStockCount(record: MergedProductRecord, price?: number): number {
  if (typeof record.stock === "number" && Number.isFinite(record.stock)) {
    return Math.max(0, Math.floor(record.stock));
  }

  const status = mapStockStatus(record);
  if (status === "OUT_OF_STOCK") return 0;
  if (status === "PREORDER") return 0;
  return price ? 1 : 1;
}

function parsePrice(value?: number | string | null): number | undefined {
  if (value === null || value === undefined || value === "") return undefined;
  const num = typeof value === "number" ? value : Number(String(value).replace(/[^0-9.-]/g, ""));
  return Number.isFinite(num) && num >= 0 ? num : undefined;
}

function normalizeCoin(coin: string): string {
  const trimmed = coin.trim();
  if (!trimmed) return "";
  const alias = COIN_ALIASES[trimmed.toLowerCase()];
  return alias ?? trimmed.toUpperCase();
}

function parseSupportedCoins(value?: string[] | string | null): string[] {
  if (!value) return [];
  const parts = Array.isArray(value)
    ? value
    : value.split(/[,;/|]+/).map((coin) => coin.trim());
  return Array.from(new Set(parts.map(normalizeCoin).filter(Boolean)));
}

function parseHashrateNumber(record: MergedProductRecord): number | undefined {
  if (typeof record.hashrate === "number") return record.hashrate;
  if (typeof record.hashrate === "string") {
    const match = record.hashrate.match(/([\d.]+)/);
    if (match) return Number(match[1]);
  }
  return undefined;
}

function parseHashrateUnit(record: MergedProductRecord): string | undefined {
  if (record.hashrateUnit?.trim()) return record.hashrateUnit.trim();
  const raw = typeof record.hashrate === "string" ? record.hashrate.toUpperCase() : "";
  if (raw.includes("PH")) return "PH/s";
  if (raw.includes("EH")) return "EH/s";
  if (raw.includes("TH") || /\bT\b/.test(raw) || /T(?![A-Z])/.test(raw)) return "TH/s";
  if (raw.includes("GH") || /\bG\b/.test(raw)) return "GH/s";
  if (raw.includes("MH")) return "MH/s";
  if (raw.includes("KH")) return "KH/s";
  return undefined;
}

function parseHashrateValue(record: MergedProductRecord): number | undefined {
  const display = parseHashrateNumber(record);
  const unit = (parseHashrateUnit(record) ?? "").toUpperCase();

  if (display !== undefined && unit) {
    if (unit.includes("PH")) return display * 1_000_000;
    if (unit.includes("EH")) return display * 1_000_000_000;
    if (unit.includes("TH")) return display;
    if (unit.includes("GH")) return display / 1_000;
    if (unit.includes("MH")) return display / 1_000_000;
    if (unit.includes("KH")) return display / 1_000_000_000;
    if (unit.includes("H/S") && !unit.includes("K") && !unit.includes("M") && !unit.includes("G") && !unit.includes("T")) {
      return display / 1e12;
    }
  }

  if (typeof record.hashrateValue === "number" && record.hashrateValue > 0) {
    if (record.hashrateValue > 10_000) return record.hashrateValue / 1_000;
    if (record.hashrateValue < 1) return record.hashrateValue;
    return record.hashrateValue;
  }

  return display;
}

function mapPartTypeToCategory(partType?: string | null): ProductCategory | null {
  const raw = (partType ?? "").toLowerCase().trim();
  if (!raw) return null;
  if (raw.includes("power supply") || raw.includes("psu")) return "PSU";
  if (raw.includes("fan")) return "FAN";
  if (raw.includes("control")) return "CONTROL_BOARD";
  if (raw.includes("cord") || raw.includes("cable")) return "CABLE";
  if (raw.includes("hashboard")) return "HASHBOARD";
  if (raw.includes("oil") || raw.includes("water") || raw.includes("cooling plate") || raw.includes("hydro")) {
    return "HYDRO_PART";
  }
  if (raw.includes("pdu")) return "ACCESSORY";
  return "ACCESSORY";
}

function inferCategory(record: MergedProductRecord): ProductCategory {
  const fromPartType = mapPartTypeToCategory(record.partType);
  if (fromPartType) return fromPartType;

  const raw = (record.category ?? record.productType ?? "miner").toLowerCase();
  if (CATEGORY_MAP[raw]) return CATEGORY_MAP[raw];
  if (
    raw.includes("miner") ||
    raw.includes("whatsminer") ||
    raw.includes("antminer") ||
    raw.includes("goldshell") ||
    raw.includes("avalon") ||
    raw.includes("iceriver") ||
    raw.includes("jasminer")
  ) {
    return "MINER";
  }
  if (raw.includes("antspace") || raw.includes("antrack") || raw.includes("antfarm")) {
    return "ACCESSORY";
  }
  if (raw.includes("control") && raw.includes("board")) return "CONTROL_BOARD";
  if (raw.includes("power") && raw.includes("supply")) return "PSU";
  if (raw.includes("fan")) return "FAN";
  if (raw.includes("cable") || raw.includes("cord")) return "CABLE";
  if (raw.includes("pdu")) return "ACCESSORY";
  if (raw.includes("oil") || raw.includes("water-cooling") || raw.includes("hydro")) return "HYDRO_PART";
  if (raw.includes("part")) return "ACCESSORY";

  const line = (record.productLine ?? "").toLowerCase();
  if (line.includes("antfarm") || line.includes("antspace") || line.includes("antrack")) {
    return "ACCESSORY";
  }
  if (line.includes("antminer")) {
    return "MINER";
  }
  if (record.algorithm && (record.brand ?? "").toLowerCase().includes("bitmain") && !line) {
    return "MINER";
  }

  const cats = (record.categories ?? []).map((c) => c.toLowerCase());
  if (cats.some((c) => c.includes("parts") || c.includes("accessor"))) return "ACCESSORY";

  return "ACCESSORY";
}

function inferProductType(record: MergedProductRecord): ProductType {
  const catalogType = (record.catalogType ?? "").toLowerCase();
  if (catalogType === "part") {
    const category = inferCategory(record);
    if (category === "CONTROL_BOARD" || category === "HASHBOARD" || category === "HYDRO_PART") {
      return "PART";
    }
    return "ACCESSORY";
  }

  const typeRaw = (record.productType ?? "").toLowerCase();
  if (typeRaw && !IGNORE_PRODUCT_TYPES.has(typeRaw) && TYPE_MAP[typeRaw]) {
    return TYPE_MAP[typeRaw];
  }

  const raw = (record.category ?? "miner").toLowerCase();
  if (TYPE_MAP[raw]) return TYPE_MAP[raw];
  if (
    raw.includes("miner") ||
    raw.includes("whatsminer") ||
    raw.includes("antminer") ||
    raw.includes("goldshell") ||
    raw.includes("avalon") ||
    raw.includes("iceriver") ||
    raw.includes("jasminer")
  ) {
    return "MINER";
  }
  if (raw.includes("access") || raw.includes("antfarm") || raw.includes("antspace") || raw.includes("antrack")) {
    return "ACCESSORY";
  }
  if (raw.includes("part") || raw.includes("board") || raw.includes("cable") || raw.includes("psu") || raw.includes("fan") || raw.includes("power")) {
    return raw.includes("cable") || raw.includes("fan") || raw.includes("power") ? "ACCESSORY" : "PART";
  }

  const line = (record.productLine ?? "").toLowerCase();
  if (line.includes("antminer") || (record.algorithm && (record.brand ?? "").toLowerCase().includes("bitmain") && line.includes("antminer"))) {
    return "MINER";
  }
  if (line.includes("antfarm") || line.includes("antspace") || line.includes("antrack")) {
    return "ACCESSORY";
  }

  const cats = (record.categories ?? []).map((c) => c.toLowerCase());
  if (cats.some((c) => c.includes("asic miner") || c.includes("miner"))) {
    return "MINER";
  }
  if (cats.some((c) => c.includes("parts") || c.includes("accessor"))) {
    return "ACCESSORY";
  }

  if (IGNORE_PRODUCT_TYPES.has(typeRaw) && CATEGORY_MAP[raw] === "MINER") {
    return "MINER";
  }
  if (IGNORE_PRODUCT_TYPES.has(typeRaw) && !raw) {
    return "MINER";
  }

  return "ACCESSORY";
}

function normalizeImageUrls(
  image?: string | null,
  images?: Array<string | { src?: string | null } | null> | null,
): string[] {
  const urls: string[] = [];
  const push = (value?: string | null) => {
    const trimmed = value?.trim();
    if (trimmed && !urls.includes(trimmed)) urls.push(trimmed);
  };

  push(image);
  for (const entry of images ?? []) {
    if (typeof entry === "string") push(entry);
    else if (entry && typeof entry === "object") push(entry.src);
  }
  return urls;
}

function buildExternalId(record: MergedProductRecord, slug: string): string {
  if (record.externalProductId) return String(record.externalProductId);
  if (record.productId) return String(record.productId);
  if (record.id !== undefined && record.id !== null && record.id !== "") {
    const hint = `${record.source ?? ""} ${record.url ?? ""} ${record.minerUrl ?? ""}`.toLowerCase();
    const prefix = hint.includes("bitmain") ? "bitmain" : "apexto";
    return `${prefix}-${record.id}`;
  }
  if (record.minerUrl) return record.minerUrl;
  if (record.url) return record.url;
  return slug;
}

/** Normalize a legacy scraped record into Prisma-shaped DbProductRecord JSON. */
export function normalizeMergedRecord(record: MergedProductRecord): DbProductRecord {
  const name = normalizeProductName(record.name);
  const slug = slugify(record.slug?.trim() ? record.slug : name);
  const category = inferCategory(record);
  const productType = inferProductType(record);
  const price = parsePrice(record.price) ?? null;
  const discountedPrice = parsePrice(record.discountedPrice) ?? price;
  const hashrateNum = parseHashrateNumber(record);
  const hashrateUnit = parseHashrateUnit(record);
  const isMiner = productType === "MINER";
  const description =
    record.description?.trim() ||
    record.shortDescription?.trim() ||
    null;
  const shortDescription =
    record.shortDescription?.trim() ||
    description?.slice(0, 280) ||
    null;
  const powerRaw =
    record.power != null && String(record.power).trim() !== ""
      ? String(record.power).trim()
      : record.specs?.["Power"] || record.specs?.["Power consumption"];
  const images = normalizeImageUrls(record.image, record.images);
  const image = images[0] ?? null;
  const externalProductId = buildExternalId(record, slug);
  const source = record.url ?? record.minerUrl ?? record.source ?? "import";

  return {
    name,
    slug,
    brand: record.brand ?? "Unknown",
    productType,
    category,
    description,
    shortDescription,
    image,
    images,
    price,
    discountedPrice,
    currency: record.currency ?? "USD",
    stock: parseStockCount(record, price ?? undefined),
    stockStatus: mapStockStatus(record),
    isActive: !record.isDiscontinued || Boolean(price),
    isFeatured: false,
    isDiscontinued: record.isDiscontinued ?? false,
    metaTitle: null,
    metaDescription: null,
    source,
    externalProductId,
    minerSpec: isMiner
      ? {
          algorithm:
            normalizeAlgorithm(record.algorithm) ||
            normalizeAlgorithm(record.specs?.Algorithm) ||
            null,
          supportedCoins: parseSupportedCoins(
            record.supportedCoins ?? record.coins ?? record.specs?.Coins,
          ),
          hashrate: hashrateNum ?? null,
          hashrateUnit: hashrateUnit ?? null,
          hashrateValue: parseHashrateValue({ ...record, hashrateUnit }) ?? null,
          power: powerRaw || null,
          efficiency: record.efficiency ?? record.specs?.["Power efficiency"] ?? null,
          coolingType: mapCooling(record.coolingType ?? record.cooling ?? record.specs?.Cooling) ?? null,
          profitability: record.profitability != null ? String(record.profitability) : null,
          profitabilityINR: record.profitabilityINR ?? null,
          releaseDate: record.releaseDate ?? record.release ?? null,
          noiseLevel: record.noiseLevel ?? record.noise ?? null,
          voltage: record.voltage ?? record.specs?.["Input voltage"] ?? null,
          dimensions: record.dimensions ?? record.specs?.["Server size"] ?? null,
          weight: record.weight != null ? String(record.weight) : record.specs?.["Net weight"] ?? null,
        }
      : null,
  };
}

export function sanitizeDbProductRecord(record: DbProductRecord): DbProductRecord {
  const images = Array.isArray(record.images)
    ? record.images.filter((url): url is string => typeof url === "string" && url.trim().length > 0)
    : [];

  return {
    ...record,
    name: record.name.trim(),
    brand: record.brand.trim(),
    slug: record.slug?.trim() || slugify(record.name),
    image: record.image ?? images[0] ?? null,
    images,
    minerSpec: record.productType === "MINER" ? record.minerSpec ?? null : null,
    isActive: record.isActive ?? true,
    isFeatured: record.isFeatured ?? false,
    isDiscontinued: record.isDiscontinued ?? false,
    currency: record.currency ?? "USD",
    stock: record.stock ?? 0,
    stockStatus: record.stockStatus ?? "IN_STOCK",
    metaTitle: record.metaTitle ?? null,
    metaDescription: record.metaDescription ?? null,
  };
}

export function toCatalogRecord(
  record: DbProductRecord | MergedProductRecord,
): DbProductRecord {
  if (isDbProductRecord(record)) return sanitizeDbProductRecord(record);
  return normalizeMergedRecord(record);
}
