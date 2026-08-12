import { brands } from "@/lib/data";

export type ResolvedBrand = {
  label: string;
  brands: string[];
  usedHints: string[];
};

/** Map URL slugs to display label + DB brand values (catalog uses manufacturer names). */
export const BRAND_ALIASES: Record<string, ResolvedBrand> = {
  whatsminer: {
    label: "Whatsminer",
    brands: ["MicroBT", "Whatsminer"],
    usedHints: ["microbt", "whatsminer"],
  },
  microbt: {
    label: "MicroBT",
    brands: ["MicroBT", "Whatsminer"],
    usedHints: ["microbt", "whatsminer"],
  },
  "bitmain-antminer": {
    label: "Bitmain",
    brands: ["Bitmain"],
    usedHints: ["bitmain", "antminer"],
  },
  bitmain: {
    label: "Bitmain",
    brands: ["Bitmain"],
    usedHints: ["bitmain", "antminer"],
  },
  "canaan-avalon": {
    label: "Canaan Avalon",
    brands: ["Canaan Avalon", "Avalon", "Canaan"],
    usedHints: ["canaan", "avalon"],
  },
};

export function resolveBrand(slug: string): ResolvedBrand {
  const alias = BRAND_ALIASES[slug];
  if (alias) return alias;

  const fromList = brands.find((brand) => brand.toLowerCase().replaceAll(" ", "-") === slug);
  const label = fromList ?? slug.replaceAll("-", " ");
  return {
    label,
    brands: [label],
    usedHints: [label.toLowerCase().split(" ")[0]!],
  };
}
