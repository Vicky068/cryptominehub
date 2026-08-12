/**
 * Fixes merged Bitmain catalog names like:
 * "Bitmain Antminer Z15 (420kh)Antminer Z15(420kh)" → "Bitmain Antminer Z15 (420kh)"
 */
export function normalizeProductName(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return trimmed;

  const lower = trimmed.toLowerCase();
  const marker = "antminer";
  const first = lower.indexOf(marker);
  if (first === -1) return trimmed;

  const second = lower.indexOf(marker, first + marker.length);
  if (second === -1) return trimmed;

  return trimmed.slice(0, second).trim();
}

export function displayProductName(name: string, brand?: string | null): string {
  const normalized = normalizeProductName(name);
  const b = brand?.trim();
  if (!b) return normalized;
  if (normalized.toLowerCase().startsWith(b.toLowerCase())) return normalized;
  return `${b} ${normalized}`;
}
