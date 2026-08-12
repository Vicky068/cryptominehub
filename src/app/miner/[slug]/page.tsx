import { cache } from "react";
import { notFound, redirect } from "next/navigation";
import { CheckCircle2, Cpu, Fan, Volume2 } from "lucide-react";
import { ComparisonWidget } from "@/components/marketplace/comparison-widget";
import { CatalogImage } from "@/components/marketplace/catalog-image";
import { InquiryForm } from "@/components/ecommerce/inquiry-form";
import { ProductPurchasePanel } from "@/components/ecommerce/product-purchase-panel";
import {
  ProductDetailSection,
  productHeroGridClass,
  productSpecGridClass,
  productTwoColumnGridClass,
} from "@/components/ecommerce/product-detail-layout";
import { ProductCard } from "@/components/marketplace/product-card";
import { ProfitWidget } from "@/components/marketplace/profit-widget";
import { JsonLd } from "@/components/seo/json-ld";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { AdminProductPageEditor } from "@/features/admin/admin-product-page-editor";
import { mapProductDetailToMiner } from "@/lib/mappers/frontend-miner-mapper";
import { isPartOrAccessory } from "@/lib/product-path";
import { fetchProductBySlug, getMiners } from "@/lib/server/marketplace-fetch";
import { pageMetadata, productJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

const getCachedProductBySlug = cache(async (slug: string) => fetchProductBySlug(slug));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = await getCachedProductBySlug(slug);
  if (!product) return pageMetadata("Miner not found", "ASIC miner listing not found.");
  return pageMetadata(
    product.name,
    `${product.name} specifications, profitability, ROI estimate, and supplier inquiry.`,
    `/miner/${slug}`,
  );
}

export default async function MinerDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = await getCachedProductBySlug(slug);
  if (!product) notFound();

  if (isPartOrAccessory(product.productType)) {
    redirect(`/parts/${product.slug}`);
  }

  if (product.productType === "SOLUTION") {
    redirect(`/mining-solutions/product/${product.slug}`);
  }

  const miner = mapProductDetailToMiner(product);

  const similar = (
    await getMiners({
      algorithm: miner.algorithm !== "N/A" ? miner.algorithm : undefined,
      limit: 4,
    })
  )
    .filter((item) => item.slug !== miner.slug)
    .slice(0, 3);

  return (
    <>
      <JsonLd data={productJsonLd(miner.name, miner.description, miner.price)} />
      <ProductDetailSection className="industrial-surface py-8 sm:py-10 lg:py-12">
        {miner.id && <AdminProductPageEditor productId={miner.id} productName={miner.name} />}
        <div className={productHeroGridClass}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white bg-white shadow-soft">
            <CatalogImage src={miner.image} alt={miner.name} className="absolute inset-0" priority sizes="(max-width: 1024px) 100vw, 50vw" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/38 via-transparent to-white/10" />
            <div className="absolute bottom-5 left-5 rounded-xl bg-white/94 px-4 py-3 shadow-sm backdrop-blur">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-600">New ASIC miner</p>
              <p className="mt-1 font-semibold text-ink-950">
                {miner.brand} · {miner.algorithm}
              </p>
            </div>
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap gap-2">
              <Badge tone="blue">New miner</Badge>
              <Badge tone="green">{miner.availability}</Badge>
            </div>
            <h1 className="mt-5 text-3xl font-semibold tracking-tight text-ink-950 sm:text-4xl lg:text-5xl">{miner.name}</h1>
            <p className="mt-3 text-base leading-7 text-ink-600 sm:text-lg sm:leading-8">{miner.description}</p>
            <div className={cn("mt-7", productSpecGridClass)}>
              <Spec icon={<Cpu />} label="Hashrate" value={miner.hashrate} />
              <Spec icon={<Fan />} label="Cooling" value={miner.cooling} />
              <Spec icon={<Volume2 />} label="Noise" value={miner.noise} />
              <Spec icon={<CheckCircle2 />} label="ROI estimate" value={`${miner.roiMonths} months`} />
            </div>
            <ProductPurchasePanel miner={miner} />
          </div>
        </div>
      </ProductDetailSection>

      <ProductDetailSection title="Specifications and profitability">
        <div className={productTwoColumnGridClass}>
          <Card className="p-5">
            <h2 className="text-xl font-semibold text-ink-950">Technical specifications</h2>
            <div className="mt-5 divide-y divide-line">
              {Object.entries(miner.specs).map(([label, value]) => (
                <div key={label} className="grid grid-cols-2 gap-4 py-4 text-sm">
                  <span className="text-ink-500">{label}</span>
                  <span className="font-medium text-ink-950">{value}</span>
                </div>
              ))}
            </div>
          </Card>
          <ProfitWidget miner={miner} />
        </div>
      </ProductDetailSection>

      <ProductDetailSection className="soft-panel" title="Miner comparison widget">
        <ComparisonWidget />
      </ProductDetailSection>

      <ProductDetailSection title="Inquiry form">
        <InquiryForm title={`Ask about ${miner.name}`} productId={miner.id} contextTitle={miner.name} />
      </ProductDetailSection>

      {similar.length > 0 && (
        <ProductDetailSection className="soft-panel" title="Similar miners">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {similar.map((item) => (
              <ProductCard key={item.slug} miner={item} />
            ))}
          </div>
        </ProductDetailSection>
      )}
    </>
  );
}

function Spec({ icon, label, value }: { icon: React.ReactElement; label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white/90 p-4 shadow-sm">
      <div className="flex items-center gap-2 text-sm text-ink-500 sm:text-base">
        {icon}
        {label}
      </div>
      <p className="mt-2 text-base font-semibold text-ink-950 sm:text-lg">{value}</p>
    </div>
  );
}
