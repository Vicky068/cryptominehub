"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Droplets, Fan, Flame, Lightbulb } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { PRODUCT_PLACEHOLDER_IMAGE } from "@/lib/product-image";
import { miningSolutionsCatalog as fallbackCatalog } from "@/lib/mining-solutions-data";
import { MobileNavRow } from "@/components/layout/mobile-nav";
import { useMiningSolutionsCatalog } from "@/hooks/use-mining-solutions-catalog";
import type {
  SolutionCategory,
  SolutionIcon,
  SolutionSeries,
} from "@/types/mining-solutions";

const ICONS: Record<SolutionIcon, typeof Droplets> = {
  hydro: Droplets,
  immersion: Flame,
  air: Fan,
  power: Lightbulb,
};

function CategoryIcon({ icon, className }: { icon: SolutionIcon; className?: string }) {
  const Icon = ICONS[icon];
  return <Icon className={className} />;
}

export function MiningSolutionsMegaMenu({ onNavigate }: { onNavigate?: () => void }) {
  const { data: catalog = fallbackCatalog } = useMiningSolutionsCatalog();
  const [categoryId, setCategoryId] = useState(catalog.categories[0]?.id ?? "");
  const [seriesId, setSeriesId] = useState(catalog.categories[0]?.series[0]?.id ?? "");

  useEffect(() => {
    if (!catalog.categories.length) return;
    const stillValid = catalog.categories.some((c) => c.id === categoryId);
    if (!stillValid) {
      setCategoryId(catalog.categories[0]!.id);
      setSeriesId(catalog.categories[0]!.series[0]?.id ?? "");
    }
  }, [catalog, categoryId]);

  const category: SolutionCategory | undefined =
    catalog.categories.find((item) => item.id === categoryId) ?? catalog.categories[0];

  const series: SolutionSeries | undefined = category
    ? (category.series.find((item) => item.id === seriesId) ?? category.series[0])
    : undefined;

  function selectCategory(nextId: string) {
    setCategoryId(nextId);
    const next = catalog.categories.find((item) => item.id === nextId);
    setSeriesId(next?.series[0]?.id ?? "");
  }

  if (!category || !series) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.15 }}
      className="w-[min(calc(100vw-2rem),68rem)] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl"
    >
      <div className="grid min-h-[26rem] lg:grid-cols-[16.5rem_1fr_1.15fr]">
        <aside className="flex flex-col border-b border-slate-200 bg-slate-50/90 lg:border-b-0 lg:border-r">
          <div className="flex-1 p-3">
            {catalog.categories.map((item) => {
              const active = item.id === category.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => selectCategory(item.id)}
                  onFocus={() => selectCategory(item.id)}
                  onClick={() => selectCategory(item.id)}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-xl px-3 py-3 text-left transition",
                    active ? "bg-brand-50 shadow-sm ring-1 ring-brand-100" : "hover:bg-white",
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg",
                      active ? "bg-brand-600 text-white" : "bg-white text-brand-600 ring-1 ring-slate-200",
                    )}
                  >
                    <CategoryIcon icon={item.icon} className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className={cn("block text-sm font-semibold", active ? "text-brand-700" : "text-ink-950")}>
                      {item.title}
                    </span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-ink-500">{item.description}</span>
                  </span>
                </button>
              );
            })}
          </div>
          <Link
            href={catalog.cta.href}
            onClick={onNavigate}
            className="m-3 rounded-xl border border-dashed border-brand-200 bg-white px-4 py-4 transition hover:border-brand-400 hover:bg-brand-50/40"
          >
            <p className="text-sm font-semibold text-ink-950">{catalog.cta.title}</p>
            <p className="mt-1 text-xs leading-relaxed text-ink-500">{catalog.cta.description}</p>
          </Link>
        </aside>

        <div className="border-b border-slate-200 p-4 lg:border-b-0 lg:border-r">
          <div className="max-h-[26rem] space-y-5 overflow-y-auto pr-1">
            {groupByBrand(category.series).map(([brand, items]) => (
              <div key={brand}>
                <p className="mb-2 px-1 text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500">{brand}</p>
                <div className="space-y-1">
                  {items.map((item) => {
                    const active = item.id === series.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setSeriesId(item.id)}
                        onFocus={() => setSeriesId(item.id)}
                        onClick={() => setSeriesId(item.id)}
                        className={cn(
                          "flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition",
                          active ? "bg-profit-50 ring-1 ring-profit-500/20" : "hover:bg-slate-50",
                        )}
                      >
                        <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-white">
                          <Image
                            src={item.image || PRODUCT_PLACEHOLDER_IMAGE}
                            alt=""
                            fill
                            unoptimized={Boolean(item.image?.includes("/api/image-proxy"))}
                            className="object-cover"
                            sizes="44px"
                          />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className={cn("block text-sm font-semibold", active ? "text-profit-700" : "text-ink-950")}>
                            {item.title}
                          </span>
                        </span>
                        <ChevronRight className={cn("h-4 w-4 shrink-0", active ? "text-profit-700" : "text-ink-400")} />
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4">
          <div className="mb-3 flex items-center justify-between gap-3 px-1">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500">{series.title}</p>
            <Link href={series.href} onClick={onNavigate} className="text-xs font-semibold text-brand-600 hover:underline">
              View all
            </Link>
          </div>
          <div className="max-h-[22rem] space-y-1 overflow-y-auto pr-1">
            {series.products.map((product) => (
              <Link
                key={product.id}
                href={product.href}
                onClick={onNavigate}
                className="flex items-center gap-3 rounded-xl px-2.5 py-2 transition hover:bg-slate-50"
              >
                <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-white">
                  <Image
                    src={product.image || PRODUCT_PLACEHOLDER_IMAGE}
                    alt=""
                    fill
                    unoptimized={Boolean(product.image?.includes("/api/image-proxy"))}
                    className="object-cover"
                    sizes="40px"
                  />
                </span>
                <span className="min-w-0 text-sm font-medium leading-snug text-ink-800">{product.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function groupByBrand(series: SolutionSeries[]): Array<[string, SolutionSeries[]]> {
  const map = new Map<string, SolutionSeries[]>();
  for (const item of series) {
    const list = map.get(item.brandLabel) ?? [];
    list.push(item);
    map.set(item.brandLabel, list);
  }
  return Array.from(map.entries());
}

export function MiningSolutionsMobileNav({ onNavigate }: { onNavigate: () => void }) {
  const { data: catalog = fallbackCatalog } = useMiningSolutionsCatalog();

  return (
    <div className="space-y-0.5 bg-slate-50/90 pb-2">
      {catalog.categories.map((category) => (
        <MobileNavRow key={category.id} href={`/mining-solutions/${category.id}`} onNavigate={onNavigate}>
          {category.title}
        </MobileNavRow>
      ))}
      <MobileNavRow href="/mining-solutions" onNavigate={onNavigate} className="font-semibold text-brand-600">
        All solutions
      </MobileNavRow>
    </div>
  );
}
