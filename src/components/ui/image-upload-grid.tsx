"use client";

import { Plus, X } from "lucide-react";
import { useEffect, useId, useRef } from "react";
import { cn } from "@/lib/utils";
import { IMAGE_FILE_ACCEPT, isAcceptedImageFile } from "@/lib/image-upload-utils";

export type PendingImage = {
  id: string;
  file: File;
  preview: string;
};

type ImageUploadGridProps = {
  images: PendingImage[];
  onChange: (images: PendingImage[]) => void;
  max?: number;
  className?: string;
};

export function ImageUploadGrid({ images, onChange, max = 12, className }: ImageUploadGridProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      images.forEach((img) => URL.revokeObjectURL(img.preview));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- revoke on unmount only
  }, []);

  function addFiles(fileList: FileList | null) {
    if (!fileList?.length) return;

    const remaining = max - images.length;
    if (remaining <= 0) return;

    const accepted = Array.from(fileList)
      .filter(isAcceptedImageFile)
      .slice(0, remaining);

    const next = [
      ...images,
      ...accepted.map((file) => ({
        id: crypto.randomUUID(),
        file,
        preview: URL.createObjectURL(file),
      })),
    ];
    onChange(next);
  }

  function remove(id: string) {
    const target = images.find((img) => img.id === id);
    if (target) URL.revokeObjectURL(target.preview);
    onChange(images.filter((img) => img.id !== id));
  }

  const canAdd = images.length < max;

  return (
    <div className={cn("grid grid-cols-3 gap-3 sm:grid-cols-4", className)}>
      {images.map((img) => (
        <div
          key={img.id}
          className="group relative aspect-square overflow-hidden rounded-xl border border-line bg-slate-50"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img.preview} alt="" className="h-full w-full object-cover" />
          <button
            type="button"
            onClick={() => remove(img.id)}
            className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-ink-950/75 text-white opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100"
            aria-label="Remove photo"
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
            onChange={(e) => {
              addFiles(e.target.files);
              e.target.value = "";
            }}
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex aspect-square flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-line bg-white text-ink-500 transition-colors hover:border-brand-400 hover:bg-brand-50/50 hover:text-brand-700"
            aria-label="Add photos"
          >
            <Plus className="h-6 w-6" />
            <span className="text-xs font-medium">Add</span>
          </button>
        </>
      )}
    </div>
  );
}
