import { guides } from "@/lib/data";
import type { Guide } from "@/types/miner";

/**
 * Every guide with a full custom page at src/app/guides/<slug>/page.tsx.
 * If production shows a plain white placeholder instead of the full guide,
 * these route folders were not included in the deploy zip / rebuild.
 */
export const DEDICATED_GUIDE_SLUGS = [
  "crypto-mining-for-beginners",
  "buy-asic-miners-in-india",
  "asic-miner-cooling-guide",
  "mining-room-ventilation",
  "mining-power-supply-guide",
  "asic-miner-maintenance",
  "asic-miner-profitability-guide",
  "common-asic-miner-errors",
  "mining-farm-cost-india",
  "import-asic-miners-india",
] as const;

export type DedicatedGuideSlug = (typeof DEDICATED_GUIDE_SLUGS)[number];

export function hasDedicatedGuidePage(slug: string): slug is DedicatedGuideSlug {
  return (DEDICATED_GUIDE_SLUGS as readonly string[]).includes(slug);
}

export function getGuideHref(slug: string): string {
  return `/guides/${slug}`;
}

/** Stable listing order: oldest first, newest last. */
export function getGuidesInDisplayOrder(): Guide[] {
  return [...guides].sort((a, b) => a.date.localeCompare(b.date) || a.slug.localeCompare(b.slug));
}

/** Newest guides first (e.g. “latest 3”). */
export function getLatestGuides(count = 3): Guide[] {
  return [...guides]
    .sort((a, b) => b.date.localeCompare(a.date) || b.slug.localeCompare(a.slug))
    .slice(0, count);
}
