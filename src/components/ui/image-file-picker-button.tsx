"use client";

import { Upload } from "lucide-react";
import { useId, useRef } from "react";
import { Button } from "@/components/ui/button";
import { IMAGE_FILE_ACCEPT, isAcceptedImageFile } from "@/lib/image-upload-utils";
import { cn } from "@/lib/utils";

type ImageFilePickerButtonProps = {
  onFilesSelected: (files: File[]) => void;
  multiple?: boolean;
  disabled?: boolean;
  loading?: boolean;
  label?: string;
  loadingLabel?: string;
  variant?: "button" | "tile";
  className?: string;
};

export function ImageFilePickerButton({
  onFilesSelected,
  multiple = false,
  disabled = false,
  loading = false,
  label = "Upload image",
  loadingLabel = "Uploading…",
  variant = "button",
  className,
}: ImageFilePickerButtonProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  function handleChange(fileList: FileList | null) {
    if (!fileList?.length) return;
    const accepted = Array.from(fileList).filter(isAcceptedImageFile);
    if (!accepted.length) return;
    onFilesSelected(accepted);
    if (inputRef.current) inputRef.current.value = "";
  }

  const isDisabled = disabled || loading;

  return (
    <>
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={IMAGE_FILE_ACCEPT}
        multiple={multiple}
        className="sr-only"
        disabled={isDisabled}
        onChange={(e) => handleChange(e.target.files)}
      />
      {variant === "tile" ? (
        <button
          type="button"
          disabled={isDisabled}
          onClick={() => inputRef.current?.click()}
          className={cn(
            "flex aspect-square flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-line bg-white text-ink-500 transition-colors hover:border-brand-400 hover:bg-brand-50/50 hover:text-brand-700 disabled:opacity-50",
            className,
          )}
        >
          <Upload className="h-6 w-6" />
          <span className="text-xs font-medium">{loading ? loadingLabel : label}</span>
        </button>
      ) : (
        <Button
          type="button"
          variant="secondary"
          disabled={isDisabled}
          onClick={() => inputRef.current?.click()}
          className={className}
        >
          <Upload className="mr-2 h-4 w-4" />
          {loading ? loadingLabel : label}
        </Button>
      )}
    </>
  );
}
