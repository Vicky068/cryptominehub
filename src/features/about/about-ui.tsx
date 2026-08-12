import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

export const ABOUT_IMAGES = {
  hero: "/images/site/hero.png",
  miningFarm: "https://images.unsplash.com/photo-1640340434855-6084b1f4901c?q=80&w=1400&auto=format&fit=crop",
  bitcoin: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1400&auto=format&fit=crop",
  repair: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=1400&auto=format&fit=crop",
  hardware: "https://images.unsplash.com/photo-1555617981-dac3880eac6e?q=80&w=1400&auto=format&fit=crop",
  team: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1400&auto=format&fit=crop",
  india: "/images/site/regions-hero.webp",
  office: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1400&auto=format&fit=crop",
  crypto: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=1400&auto=format&fit=crop",
} as const;

export function Divider() {
  return (
    <div className="my-14 flex items-center gap-4" aria-hidden>
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">●</span>
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
    </div>
  );
}

export function H2({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={cn("text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl lg:text-4xl", className)}>
      {children}
    </h2>
  );
}

export function H3({ children }: { children: React.ReactNode }) {
  return <h3 className="text-xl font-semibold text-ink-950 sm:text-2xl">{children}</h3>;
}

export function P({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("mt-4 text-base leading-7 text-ink-600 sm:text-[1.05rem] sm:leading-8", className)}>{children}</p>;
}

export function BulletList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("mt-5 grid gap-2.5 sm:grid-cols-2", className)}>
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/80 px-4 py-3 text-sm leading-6 text-ink-700 sm:text-base"
        >
          <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand-500" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function AboutImage({
  src,
  alt,
  className,
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={cn("relative overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-card sm:rounded-3xl", className)}>
      <Image src={src} alt={alt} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" priority={priority} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/30 via-transparent to-transparent" />
    </div>
  );
}

export function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-white/20 bg-white/10 px-4 py-4 text-center backdrop-blur-sm sm:px-5 sm:py-5 sm:text-left">
      <p className="text-2xl font-bold text-white sm:text-3xl">{value}</p>
      <p className="mt-1 text-xs font-medium leading-snug text-white/75 sm:text-sm">{label}</p>
    </div>
  );
}

export function FeatureCard({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="group h-full p-6 transition hover:-translate-y-0.5 hover:shadow-lg sm:p-7">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
        <Icon className="h-6 w-6" />
      </span>
      <h3 className="mt-5 text-lg font-semibold text-ink-950">{title}</h3>
      <div className="mt-3 text-sm leading-7 text-ink-600 sm:text-base">{children}</div>
    </Card>
  );
}

export function ContentSplit({
  title,
  image,
  imageAlt,
  reverse = false,
  eyebrow,
  children,
}: {
  title: string;
  image: string;
  imageAlt: string;
  reverse?: boolean;
  eyebrow?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("grid items-center gap-8 lg:grid-cols-2 lg:gap-14", reverse && "lg:[&>*:first-child]:order-2")}>
      <AboutImage src={image} alt={imageAlt} className="aspect-[4/3] w-full lg:aspect-[5/4]" />
      <div>
        {eyebrow && <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">{eyebrow}</p>}
        <H2 className={eyebrow ? "mt-2" : undefined}>{title}</H2>
        <div className="mt-2">{children}</div>
      </div>
    </div>
  );
}

export function ServiceCard({
  title,
  image,
  imageAlt,
  href,
  children,
}: {
  title: string;
  image: string;
  imageAlt: string;
  href?: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/9]">
        <Image src={image} alt={imageAlt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-ink-950/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
          <h3 className="text-lg font-semibold text-white sm:text-xl">{title}</h3>
        </div>
      </div>
      <div className="flex flex-1 flex-col space-y-4 p-5 sm:p-6">{children}</div>
      {href && (
        <div className="mt-auto border-t border-slate-100 px-5 py-4 sm:px-6">
          <Link href={href} className="text-sm font-semibold text-brand-600 hover:underline">
            Explore {title} →
          </Link>
        </div>
      )}
    </Card>
  );
}

export function BrandPill({ name }: { name: string }) {
  return (
    <div className="flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-5 text-center shadow-sm transition hover:border-brand-200 hover:bg-brand-50/40">
      <span className="text-base font-semibold text-ink-800">{name}</span>
    </div>
  );
}

export function InfoTable({
  headers,
  rows,
}: {
  headers: [string, string];
  rows: Array<[string, React.ReactNode]>;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[28rem] text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              <th className="px-5 py-4 font-semibold text-ink-950">{headers[0]}</th>
              <th className="px-5 py-4 font-semibold text-ink-950">{headers[1]}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-ink-700">
            {rows.map(([left, right]) => (
              <tr key={String(left)} className="transition hover:bg-slate-50/60">
                <td className="px-5 py-4 font-medium text-ink-800">{left}</td>
                <td className="px-5 py-4">{right}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
