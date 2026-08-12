const ALLOWED_MIMES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);

const EXT_TO_MIME: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
};

/** Resolve image MIME from browser type or file extension (mobile often sends empty type). */
export function resolveImageMime(file: File): string | null {
  const type = file.type.trim().toLowerCase();
  if (type && ALLOWED_MIMES.has(type)) return type;
  if (type && type !== "application/octet-stream") return null;

  const ext = file.name.split(".").pop()?.toLowerCase();
  if (!ext) return null;
  return EXT_TO_MIME[ext] ?? null;
}

export function isAcceptedImageFile(file: File): boolean {
  return resolveImageMime(file) !== null;
}

export function extensionForImageMime(mime: string): string {
  if (mime === "image/png") return "png";
  if (mime === "image/webp") return "webp";
  if (mime === "image/gif") return "gif";
  return "jpg";
}

export const IMAGE_FILE_ACCEPT = "image/jpeg,image/png,image/webp,image/gif,.jpg,.jpeg,.png,.webp,.gif";
