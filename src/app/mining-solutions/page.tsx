import Link from "next/link";
import type { Metadata } from "next";
import { Droplets, Fan, Flame, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getMiningSolutionsCatalog } from "@/lib/mining-solutions-catalog";
import type { SolutionIcon } from "@/types/mining-solutions";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Mining Solutions | CryptoMineHub",
  description:
    "Hydro cooling, immersion cooling, air cooling, and power generation solutions for scalable mining farms.",
};

const ICONS: Record<SolutionIcon, typeof Droplets> = {
  hydro: Droplets,
  immersion: Flame,
  air: Fan,
  power: Lightbulb,
};

export default async function MiningSolutionsPage() {
  const { categories, cta } = await getMiningSolutionsCatalog();

  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-600">Mining Solutions</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-ink-950 sm:text-5xl">
            Cooling, racks, and power built for real mining fleets
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-600 sm:text-lg">
            Browse hydro, immersion, air, and power solutions by series — then open the exact model for your site.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={cta.href}>{cta.title}</Button>
            <Button href="/buy-asic-miners" variant="secondary">
              Shop miners
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {categories.map((category) => {
            const Icon = ICONS[category.icon];
            const productCount = category.series.reduce((n, s) => n + s.products.length, 0);
            return (
              <Link
                key={category.id}
                href={`/mining-solutions/${category.id}`}
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-brand-200 hover:shadow-md"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="mt-5 text-lg font-bold text-ink-950">{category.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{category.description}</p>
                <p className="mt-4 text-sm font-semibold text-brand-600">
                  {productCount} products · {category.series.length} series →
                </p>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 rounded-2xl border border-dashed border-brand-200 bg-brand-50/40 px-6 py-8 sm:px-8">
          <h2 className="text-xl font-bold text-ink-950">{cta.title}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-600">{cta.description}</p>
          <Button href={cta.href} className="mt-5">
            Talk to our team
          </Button>
        </div>
      </section>
    </div>
  );
}
