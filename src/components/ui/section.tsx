import { cn } from "@/lib/utils";

export function Section({
  children,
  className,
  containerClassName,
  eyebrow,
  title,
  description,
}: {
  children?: React.ReactNode;
  className?: string;
  containerClassName?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  return (
    <section className={cn("px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20", className)}>
      <div className={cn("mx-auto w-full max-w-7xl min-w-0", containerClassName)}>
        {(eyebrow || title || description) && (
          <div className="mb-8 sm:mb-10 lg:mb-12">
            {eyebrow && <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-brand-600">{eyebrow}</p>}
            {title && (
              <h2 className="text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl lg:text-4xl lg:leading-[1.08]">
                {title}
              </h2>
            )}
            {description && <p className="mt-3 text-base leading-7 text-ink-600 sm:text-lg">{description}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
