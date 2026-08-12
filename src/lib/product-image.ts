/** Default catalog image when a product has no photo. */
import { asStringArray } from "@/lib/json-arrays";
import { IMAGE_PATHS, remapImageUrl } from "@/lib/image-paths";

export const PRODUCT_PLACEHOLDER_IMAGE = IMAGE_PATHS.site.placeholder;

/** Hosts that block hotlinking / Next.js image optimization — load via our proxy. */
const PROXY_HOSTS = new Set([
  "apextomining.com",
  "www.apextomining.com",
]);

function needsImageProxy(url: string): boolean {
  try {
    const host = new URL(url).hostname.toLowerCase();
    return PROXY_HOSTS.has(host);
  } catch {
    return false;
  }
}

/** Convert remote product URLs into displayable same-origin URLs when needed. */
export function toDisplayImageUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return PRODUCT_PLACEHOLDER_IMAGE;
  if (trimmed.startsWith("/") || trimmed.startsWith("data:")) {
    return remapImageUrl(trimmed);
  }
  if (!needsImageProxy(trimmed)) return trimmed;
  return `/api/image-proxy?url=${encodeURIComponent(trimmed)}`;
}

/** True when Next/Image should skip the built-in optimizer (proxied / local API). */
export function shouldSkipImageOptimization(url: string): boolean {
  return url.startsWith("/api/image-proxy");
}

/** First valid product/listing image URL, or the shared placeholder. */
export function resolveProductImageUrl(
  image?: string | null,
  images?: unknown,
): string {
  const primary = image?.trim();
  if (primary) return toDisplayImageUrl(primary);

  for (const url of asStringArray(images)) {
    const trimmed = url.trim();
    if (trimmed) return toDisplayImageUrl(trimmed);
  }

  return PRODUCT_PLACEHOLDER_IMAGE;
}
