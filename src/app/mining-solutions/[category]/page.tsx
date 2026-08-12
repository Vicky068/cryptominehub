import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import {
  getMiningSolutionsByCategory,
  SOLUTION_CATEGORY_META,
  solutionTypeFromCategoryId,
} from "@/lib/mining-solutions-catalog";
import { PRODUCT_PLACEHOLDER_IMAGE } from "@/lib/product-image";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ series?: string }>;
};

export async function generateStaticParams() {
  return Object.values(SOLUTION_CATEGORY_META).map((category) => ({ category: category.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category: categoryId } = await params;
  const type = solutionTypeFromCategoryId(categoryId);
  if (!type) return pageMetadata("Mining Solutions", "Mining solutions catalog.");
  const meta = SOLUTION_CATEGORY_META[type];
  return pageMetadata(meta.title, meta.description, `/mining-solutions/${meta.id}`);
}

export default async function MiningSolutionCategoryPage({ params, searchParams }: PageProps) {
  const { category: categoryId } = await params;
  const query = await searchParams;

  let category;
  try {
    category = await getMiningSolutionsByCategory(categoryId);
  } catch (error) {
    console.error("[mining-solutions]", categoryId, error);
    notFound();
  }

  if (!category) notFound();

  const activeSeries =
    category.series.find((item) => item.id === query.series) ?? category.series[0];

  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 bg-slate-50/80">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <nav className="flex flex-wrap items-center gap-2 text-sm text-ink-500">
            <Link href="/mining-solutions" className="hover:text-ink-950">
              Mining Solutions
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-medium text-ink-950">{category.title}</span>
          </nav>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink-950 sm:text-4xl">{category.title}</h1>
          <p className="mt-3 max-w-2xl text-base text-ink-600">{category.description}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[16rem_1fr]">
          <aside className="space-y-2">
            <p className="px-1 text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500">Series</p>
            {category.series.map((series) => {
              const active = series.id === activeSeries?.id;
              return (
                <Link
                  key={series.id}
                  href={`/mining-solutions/${category.id}?series=${series.id}`}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 transition ${
                    active ? "bg-profit-50 ring-1 ring-profit-500/20" : "hover:bg-slate-50"
                  }`}
                >
                  <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-white">
                    <Image
                      src={series.image || PRODUCT_PLACEHOLDER_IMAGE}
                      alt=""
                      fill
                      unoptimized={Boolean(series.image?.includes("/api/image-proxy"))}
                      className="object-cover"
                      sizes="40px"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-ink-400">
                      {series.brandLabel}
                    </span>
                    <span className={`block text-sm font-semibold ${active ? "text-profit-700" : "text-ink-950"}`}>
                      {series.title}
                    </span>
                  </span>
                </Link>
              );
            })}
          </aside>

          <div>
            {activeSeries ? (
              <>
                <div className="mb-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500">
                    {activeSeries.brandLabel}
                  </p>
                  <h2 className="mt-1 text-2xl font-bold text-ink-950">{activeSeries.title}</h2>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {activeSeries.products.map((product) => (
                    <Link
                      key={product.id}
                      href={product.href}
                      className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-3 transition hover:border-slate-300 hover:bg-slate-50"
                    >
                      <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-white">
                        <Image
                          src={product.image || PRODUCT_PLACEHOLDER_IMAGE}
                          alt=""
                          fill
                          unoptimized={Boolean(product.image?.includes("/api/image-proxy"))}
                          className="object-cover"
                          sizes="48px"
                        />
                      </span>
                      <span className="min-w-0 text-sm font-medium leading-snug text-ink-800">{product.name}</span>
                    </Link>
                  ))}
                </div>
              </>
            ) : (
              <p className="text-sm text-ink-500">No series in this category yet.</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
