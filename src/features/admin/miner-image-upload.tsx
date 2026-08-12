"use client";

import { Plus, Star, X } from "lucide-react";
import { useId, useRef, useState } from "react";
import { PaymentQrImage } from "@/components/ui/payment-qr-image";
import { IMAGE_FILE_ACCEPT, isAcceptedImageFile } from "@/lib/image-upload-utils";
import { cn } from "@/lib/utils";

type MinerImageUploadProps = {
  images: string[];
  onChange: (images: string[]) => void;
  primaryIndex?: number;
  onPrimaryIndexChange?: (index: number) => void;
  max?: number;
  className?: string;
};

export function MinerImageUpload({
  images,
  onChange,
  primaryIndex = 0,
  onPrimaryIndexChange,
  max = 8,
  className,
}: MinerImageUploadProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  async function uploadFiles(fileList: FileList | null) {
    if (!fileList?.length) return;

    const remaining = max - images.length;
    if (remaining <= 0) return;

    const files = Array.from(fileList).filter(isAcceptedImageFile).slice(0, remaining);
    if (!files.length) {
      setUploadError("Use JPEG, PNG, WebP, or GIF images.");
      return;
    }
    setUploading(true);
    setUploadError(null);

    try {
      const formData = new FormData();
      files.forEach((file) => formData.append("images", file));

      const res = await fetch("/api/admin/miners/upload", {
        method: "POST",
        credentials: "include",
        body: formData,
      });
      const json = await res.json();
      if (!json.success) {
        setUploadError(json.error?.message ?? "Upload failed.");
        return;
      }
      onChange([...images, ...(json.data.urls as string[])]);
    } catch {
      setUploadError("Upload failed. Try again.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  function removeAt(index: number) {
    const next = images.filter((_, i) => i !== index);
    onChange(next);
    if (onPrimaryIndexChange) {
      if (index === primaryIndex) onPrimaryIndexChange(0);
      else if (index < primaryIndex) onPrimaryIndexChange(Math.max(0, primaryIndex - 1));
    }
  }

  const canAdd = images.length < max;

  return (
    <div className={cn("space-y-3", className)}>
      <p className="text-sm font-medium text-ink-700">Product images</p>
      <p className="text-xs text-ink-500">
        Upload up to {max} images. Star marks the main image on catalog cards.
      </p>

      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {images.map((src, index) => (
          <div
            key={`${src}-${index}`}
            className={cn(
              "group relative aspect-square overflow-hidden rounded-xl border bg-slate-50 p-1",
              index === primaryIndex ? "border-brand-500 ring-2 ring-brand-100" : "border-line",
            )}
          >
            <PaymentQrImage src={src} alt="" className="h-full w-full object-cover" size={120} />
            <div className="absolute left-1.5 top-1.5 flex gap-1">
              {onPrimaryIndexChange && (
                <button
                  type="button"
                  onClick={() => onPrimaryIndexChange(index)}
                  className={cn(
                    "flex h-7 w-7 items-center justify-center rounded-full",
                    index === primaryIndex ? "bg-brand-600 text-white" : "bg-ink-950/60 text-white hover:bg-ink-950/80",
                  )}
                  aria-label={index === primaryIndex ? "Main image" : "Set as main image"}
                >
                  <Star className="h-3.5 w-3.5" fill={index === primaryIndex ? "currentColor" : "none"} />
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={() => removeAt(index)}
              className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-ink-950/75 text-white opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100"
              aria-label="Remove image"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}

        {canAdd && (
          <>
            <input
              ref={inputRef}
              id={inputId}
              type="file"
              accept={IMAGE_FILE_ACCEPT}
              multiple
              className="sr-only"
              disabled={uploading}
              onChange={(e) => void uploadFiles(e.target.files)}
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
              className="flex aspect-square flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-line bg-white text-ink-500 transition-colors hover:border-brand-400 hover:bg-brand-50/50 hover:text-brand-700 disabled:opacity-50"
            >
              <Plus className="h-6 w-6" />
              <span className="text-xs font-medium">{uploading ? "Uploading…" : "Add"}</span>
            </button>
          </>
        )}
      </div>

      {uploadError && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{uploadError}</p>
      )}
    </div>
  );
}
