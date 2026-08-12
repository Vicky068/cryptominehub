import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { MiningSolution } from "@prisma/client";
import { ChevronLeft, ChevronRight, Wrench } from "lucide-react";
import { CatalogImage } from "@/components/marketplace/catalog-image";
import { SolutionPurchasePanel } from "@/components/solutions/solution-purchase-panel";
import {
  ProductDetailSection,
  productHeroGridClass,
  productTwoColumnGridClass,
} from "@/components/ecommerce/product-detail-layout";
import {
  categoryIdFromSolutionType,
  formatSolutionPrice,
  getMiningSolutionBySlug,
  getRelatedMiningSolutions,
  SOLUTION_CATEGORY_META,
} from "@/lib/mining-solutions-catalog";
import { miningSolutionService } from "@/application/mining-solutions/mining-solution.service";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  try {
    const rows = await miningSolutionService.getActiveSlugs();
    return rows.map((row) => ({ slug: row.slug }));
  } catch (error) {
    console.error("[mining-solutions] generateStaticParams failed:", error);
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const solution = await getMiningSolutionBySlug(slug);
  if (!solution) return pageMetadata("Solution not found", "Mining solution not found.");
  return pageMetadata(
    solution.name,
    solution.shortDescription || solution.description || `${solution.name} mining solution.`,
    `/mining-solutions/product/${slug}`,
  );
}

export default async function MiningSolutionProductPage({ params }: Props) {
  const { slug } = await params;

  let solution;
  try {
    solution = await getMiningSolutionBySlug(slug);
  } catch (error) {
    console.error("[mining-solutions/product]", slug, error);
    notFound();
  }

  if (!solution) notFound();

  let related: MiningSolution[] = [];
  try {
    related = await getRelatedMiningSolutions(solution, 4);
  } catch (error) {
    console.error("[mining-solutions/product] related failed:", slug, error);
  }

  const meta = SOLUTION_CATEGORY_META[solution.solutionType];
  const categoryId = categoryIdFromSolutionType(solution.solutionType);
  const price = formatSolutionPrice(solution.price);
  const specs =
    solution.specs && typeof solution.specs === "object" && !Array.isArray(solution.specs)
      ? (solution.specs as Record<string, string>)
      : {};

  const siblings = related.length
    ? related
    : [];

  return (
    <div className="bg-white">
      <ProductDetailSection className="pt-6 pb-4">
        <nav className="flex flex-wrap items-center gap-1.5 text-sm text-ink-500">
          <Link href="/" className="hover:text-ink-950">
            Home
          </Link>
          <span>/</span>
          <Link href={`/mining-solutions/${categoryId}`} className="hover:text-ink-950">
            {meta.title}
          </Link>
          {solution.series && (
            <>
              <span>/</span>
              <span className="text-ink-700">{solution.series}</span>
            </>
          )}
          {solution.scale && (
            <>
              <span>/</span>
              <span className="text-ink-700">{solution.scale}</span>
            </>
          )}
          <span>/</span>
          <span className="font-medium text-ink-950">{solution.sku || solution.model || solution.name}</span>
        </nav>
      </ProductDetailSection>

      <ProductDetailSection className="pt-0">
        <div className={productHeroGridClass}>
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <CatalogImage
                src={solution.image}
                images={solution.images}
                alt={solution.name}
                className="absolute inset-0"
                imageClassName="object-contain p-6"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute left-4 top-4 rounded-md bg-white/95 px-2.5 py-1 text-xs font-bold tracking-wide text-ink-950 shadow-sm">
                {solution.brand}
              </div>
            </div>
            {siblings.length > 0 && (
              <div className="mt-3 flex items-center justify-end gap-2 text-ink-400">
                <Link
                  href={`/mining-solutions/product/${siblings[0]!.slug}`}
                  className="rounded-lg border border-slate-200 p-2 hover:bg-slate-50 hover:text-ink-950"
                  aria-label="Previous solution"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Link>
                <Link
                  href={`/mining-solutions/${categoryId}`}
                  className="rounded-lg border border-slate-200 p-2 hover:bg-slate-50 hover:text-ink-950"
                  aria-label="Back to catalog"
                >
                  <Wrench className="h-4 w-4" />
                </Link>
                <Link
                  href={`/mining-solutions/product/${siblings[Math.min(1, siblings.length - 1)]!.slug}`}
                  className="rounded-lg border border-slate-200 p-2 hover:bg-slate-50 hover:text-ink-950"
                  aria-label="Next solution"
                >
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </div>

          <div className="min-w-0">
            <h1 className="text-3xl font-bold tracking-tight text-ink-950 sm:text-4xl lg:text-5xl">{solution.name}</h1>
            {solution.sku && (
              <p className="mt-2 text-sm font-medium text-ink-500">
                SKU: <span className="text-ink-800">{solution.sku}</span>
              </p>
            )}
            <p className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-ink-700">
              <Wrench className="h-4 w-4 text-brand-600" />
              {solution.warranty?.trim() || "1 Year Warranty"}
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-600">
              {solution.shortDescription || solution.description?.slice(0, 220)}
            </p>

            <SolutionPurchasePanel
              productId={solution.productId || solution.id}
              slug={solution.slug}
              name={solution.name}
              brand={solution.brand}
              price={price}
            />
          </div>
        </div>
      </ProductDetailSection>

      {(Object.keys(specs).length > 0 || solution.description) && (
        <ProductDetailSection title="Specifications">
          <div className={productTwoColumnGridClass}>
            {Object.keys(specs).length > 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <h2 className="text-lg font-semibold text-ink-950">Technical specifications</h2>
                <div className="mt-4 divide-y divide-slate-100">
                  {Object.entries(specs).map(([label, value]) => (
                    <div key={label} className="grid grid-cols-2 gap-4 py-3 text-sm">
                      <span className="text-ink-500">{label}</span>
                      <span className="font-medium text-ink-950">{String(value)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {solution.description && (
              <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5">
                <h2 className="text-lg font-semibold text-ink-950">Overview</h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink-600 whitespace-pre-line">
                  {solution.description}
                </div>
              </div>
            )}
          </div>
        </ProductDetailSection>
      )}

      {related.length > 0 && (
        <ProductDetailSection title="Related solutions">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/mining-solutions/product/${item.slug}`}
                className="rounded-2xl border border-slate-200 bg-white p-3 transition hover:border-slate-300 hover:shadow-sm"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-50">
                  <CatalogImage
                    src={item.image}
                    images={item.images}
                    alt={item.name}
                    className="absolute inset-0"
                    imageClassName="object-contain p-3"
                    sizes="25vw"
                  />
                </div>
                <p className="mt-3 line-clamp-2 text-sm font-semibold text-ink-950">{item.name}</p>
                {item.sku && <p className="mt-1 text-xs text-ink-500">{item.sku}</p>}
              </Link>
            ))}
          </div>
        </ProductDetailSection>
      )}
    </div>
  );
}
