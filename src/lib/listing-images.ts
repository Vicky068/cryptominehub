import { saveUploadedImages } from "@/lib/save-uploaded-images";

export async function saveListingImages(files: File[]): Promise<string[]> {
  return saveUploadedImages(files, { subdir: "listings", maxCount: 12, required: true });
}
