import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";
import { AppError, ErrorCodes } from "@/lib/errors";
import { extensionForImageMime, resolveImageMime } from "@/lib/image-upload-utils";

export type SaveUploadedImagesOptions = {
  subdir: "listings" | "products" | "payment";
  maxCount?: number;
  maxBytes?: number;
  required?: boolean;
};

export async function saveUploadedImages(
  files: File[],
  options: SaveUploadedImagesOptions,
): Promise<string[]> {
  const maxCount = options.maxCount ?? 12;
  const maxBytes = options.maxBytes ?? 8 * 1024 * 1024;

  if (options.required && files.length === 0) {
    throw new AppError(ErrorCodes.VALIDATION, "At least one image is required", 422);
  }
  if (files.length > maxCount) {
    throw new AppError(ErrorCodes.VALIDATION, `Maximum ${maxCount} images allowed`, 422);
  }

  const dir = path.join(process.cwd(), "public", "uploads", options.subdir);
  await mkdir(dir, { recursive: true });

  const urls: string[] = [];

  for (const file of files) {
    const mime = resolveImageMime(file);
    if (!mime) {
      throw new AppError(ErrorCodes.VALIDATION, "Images must be JPEG, PNG, WebP, or GIF", 422);
    }
    if (file.size > maxBytes) {
      throw new AppError(ErrorCodes.VALIDATION, `Each image must be ${Math.round(maxBytes / 1024 / 1024)}MB or smaller`, 422);
    }

    const ext = extensionForImageMime(mime);
    const filename = `${randomUUID()}.${ext}`;
    const buffer = Buffer.from(await file.arrayBuffer());
    try {
      await writeFile(path.join(dir, filename), buffer);
    } catch (err) {
      const code = err && typeof err === "object" && "code" in err ? String(err.code) : "";
      if (code === "EACCES" || code === "EPERM") {
        throw new AppError(
          ErrorCodes.INTERNAL,
          "Server cannot write uploads. Ensure public/uploads/ is writable on the server.",
          500,
        );
      }
      throw err;
    }
    urls.push(`/uploads/${options.subdir}/${filename}`);
  }

  return urls;
}
