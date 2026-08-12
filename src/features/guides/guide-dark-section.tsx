import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

type GuideDarkSectionProps = {
  children?: React.ReactNode;
  className?: string;
  eyebrow?: string;
  title?: string;
  description?: React.ReactNode;
};

export function GuideDarkSection({
  children,
  className,
  eyebrow,
  title,
  description,
}: GuideDarkSectionProps) {
  return (
    <section
      className={cn(
        "border-y border-slate-800 bg-ink-950 px-4 py-14 text-white sm:px-6 sm:py-16 lg:px-8 lg:py-20",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-7xl min-w-0">
        {(eyebrow || title || description) && (
          <div className="mb-8 max-w-3xl sm:mb-10 lg:mb-12">
            {eyebrow ? (
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-brand-400">{eyebrow}</p>
            ) : null}
            {title ? (
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.08]">
                {title}
              </h2>
            ) : null}
            {description ? <div className="mt-3 text-base leading-7 text-white/75">{description}</div> : null}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export function GuideDarkBulletGrid({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-sm leading-6 text-white/75 sm:text-base">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export const guideDarkSecondaryButtonClass =
  "border-white/20 bg-white/10 text-white hover:bg-white/20";
