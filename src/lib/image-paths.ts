/** Consolidated static image paths under public/images/ */
export const IMAGE_PATHS = {
  site: {
    favicon: "/images/site/favicon.png",
    hero: "/images/site/hero.png",
    placeholder: "/images/site/placeholder.webp",
    regionsHero: "/images/site/regions-hero.webp",
  },
  brands: (brand: string, file = "") =>
    file ? `/images/brands/${brand}/${file.replace(/^\//, "")}` : `/images/brands/${brand}`,
  marketing: (file: string) => `/images/marketing/${file.replace(/^\//, "")}`,
  parts: (file: string) => `/images/parts/${file.replace(/^\//, "")}`,
  solutions: (file: string) => `/images/solutions/${file.replace(/^\//, "")}`,
} as const;

const SITE_FILES = new Set(["favicon.png", "hero.png", "placeholder.webp", "regions-hero.webp"]);

const BRAND_DIRS = new Set([
  "avalon",
  "bitdeer",
  "bitmain",
  "bitmain-com",
  "bombax",
  "colengine",
  "dragonball",
  "elphapex",
  "fluminer",
  "goldshell",
  "ibelink",
  "iceriver",
  "ipollo",
  "jasminer",
  "other-brand",
  "pinecone",
  "solo-miner",
  "volcminer",
  "whatsminer",
]);

/** Map legacy /images/... URLs to the consolidated folder layout. */
export function remapImageUrl(url: string): string {
  if (!url || typeof url !== "string") return url;
  const trimmed = url.trim();
  if (!trimmed.startsWith("/images/") && !trimmed.startsWith("images/")) return trimmed;

  const u = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;

  for (const file of SITE_FILES) {
    if (u === `/images/${file}`) return `/images/site/${file}`;
  }

  if (u.startsWith("/images/marketing/")) {
    return u.replace("/images/marketing/", "/images/marketing/");
  }

  for (const brand of BRAND_DIRS) {
    if (u.startsWith(`/images/${brand}/`)) {
      return u.replace(`/images/${brand}/`, `/images/brands/${brand}/`);
    }
  }

  return u;
}
