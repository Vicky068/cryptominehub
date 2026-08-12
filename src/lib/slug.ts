export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/\+/g, "-plus")
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** CUIDs are 25 chars, start with 'c', no hyphens in typical slugs */
export function isCuid(value: string): boolean {
  return /^c[a-z0-9]{24}$/i.test(value);
}
