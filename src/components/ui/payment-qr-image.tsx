import Image from "next/image";

/** Renders payment QR from UploadThing CDN or local `/uploads/...` paths. */
export function PaymentQrImage({
  src,
  alt,
  className,
  size = 144,
}: {
  src: string;
  alt: string;
  className?: string;
  size?: number;
}) {
  const isLocal = src.startsWith("/");

  if (isLocal) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        className={className ?? "h-full w-full object-contain"}
        style={className?.includes("h-full") ? undefined : { width: size, height: size }}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={size}
      height={size}
      className={className ?? "h-full w-full object-contain"}
      unoptimized
    />
  );
}
