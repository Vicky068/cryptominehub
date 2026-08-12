"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import {
  PRODUCT_PLACEHOLDER_IMAGE,
  resolveProductImageUrl,
  shouldSkipImageOptimization,
} from "@/lib/product-image";

type Props = {
  src?: string | null;
  images?: unknown;
  alt: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
};

/** Product/listing image with proxy support and fallback placeholder. */
export function CatalogImage({
  src,
  images,
  alt,
  className,
  imageClassName,
  sizes = "(max-width: 768px) 100vw, 33vw",
  priority,
}: Props) {
  const resolved = resolveProductImageUrl(src, images);
  const [imageSrc, setImageSrc] = useState(resolved);

  useEffect(() => {
    setImageSrc(resolved);
  }, [resolved]);

  return (
    <div className={cn("relative overflow-hidden bg-slate-100", className)}>
      <Image
        src={imageSrc}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        unoptimized={shouldSkipImageOptimization(imageSrc)}
        className={cn("object-cover", imageClassName)}
        onError={() => setImageSrc(PRODUCT_PLACEHOLDER_IMAGE)}
      />
    </div>
  );
}
