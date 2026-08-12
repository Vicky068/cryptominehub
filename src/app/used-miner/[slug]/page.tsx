import { notFound } from "next/navigation";
import { MapPin, ShieldCheck, TimerReset } from "lucide-react";
import { CatalogImage } from "@/components/marketplace/catalog-image";
import { InquiryForm } from "@/components/ecommerce/inquiry-form";
import {
  ProductDetailSection,
  productHeroGridClass,
  productTwoColumnGridClass,
} from "@/components/ecommerce/product-detail-layout";
import { ProfitWidget } from "@/components/marketplace/profit-widget";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getUsedMinerByListingId } from "@/lib/server/marketplace-fetch";
import { pageMetadata, productJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { formatCurrency } from "@/lib/utils";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const miner = await getUsedMinerByListingId(slug);
  if (!miner) return pageMetadata("Used miner not found", "Used ASIC miner listing not found.");
  return pageMetadata(`Used ${miner.name}`, `Verified used ${miner.name} listing with condition, runtime, location, and seller inquiry.`, `/used-miner/${slug}`);
}

export default async function UsedMinerDetailPage({ params }: Props) {
  const { slug } = await params;
  const miner = await getUsedMinerByListingId(slug);
  if (!miner) notFound();

  return (
    <>
      <JsonLd data={productJsonLd(`Used ${miner.name}`, miner.description, miner.expectedPrice)} />
      <ProductDetailSection className="border-b border-amber-100 bg-gradient-to-b from-amber-50/70 to-white py-8 sm:py-10 lg:py-12">
        <div className={productHeroGridClass}>
          <div className="relative overflow-hidden rounded-2xl border border-amber-100 bg-white shadow-soft">
            <CatalogImage
              src={miner.image}
              alt={miner.name}
              className="aspect-[4/3]"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/42 via-transparent to-amber-50/10" />
            <div className="absolute bottom-5 left-5 rounded-xl bg-white/94 px-4 py-3 shadow-sm backdrop-blur">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-700">Verified used listing</p>
              <p className="mt-1 font-semibold text-ink-950">{miner.condition} · {miner.runtime}</p>
            </div>
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap gap-2">
              <Badge tone="amber">Used miner</Badge>
              {miner.verifiedSeller && (
                <Badge tone="green"><ShieldCheck className="mr-1 h-3 w-3" /> Verified seller</Badge>
              )}
              <Badge>{miner.condition}</Badge>
            </div>
            <h1 className="mt-5 text-3xl font-semibold tracking-tight text-ink-950 sm:text-4xl lg:text-5xl">Used {miner.name}</h1>
            <p className="mt-3 text-base leading-7 text-ink-600 sm:text-lg sm:leading-8">{miner.description || `Pre-owned ASIC miner listing from ${miner.seller}.`}</p>
            <div className="mt-6 grid gap-3 text-base text-ink-700">
              <span className="flex items-center gap-2"><TimerReset className="h-4 w-4 text-brand-600" /> Runtime: {miner.runtime}</span>
              <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-brand-600" /> {miner.location}</span>
              <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-profit-500" /> {miner.hashboardStatus}, {miner.psuStatus}</span>
            </div>
            <Card className="mt-7 border-amber-100 bg-white/92 p-5 backdrop-blur sm:p-6">
              <p className="text-sm text-ink-500">Expected price</p>
              <p className="text-3xl font-semibold text-ink-950 sm:text-4xl">{formatCurrency(miner.expectedPrice)}</p>
              <p className="mt-2 text-base text-ink-600">{miner.quantity} units available</p>
              <Button className="mt-5 w-full">Contact verified seller</Button>
            </Card>
          </div>
        </div>
      </ProductDetailSection>
      <ProductDetailSection title="Used listing verification">
        <div className={productTwoColumnGridClass}>
          <Card className="p-5">
            <h2 className="text-xl font-semibold text-ink-950">Condition report</h2>
            <div className="mt-5 grid gap-3 text-sm">
              {[
                ["Condition", miner.condition],
                ["Runtime status", miner.runtime],
                ["Hashboard status", miner.hashboardStatus],
                ["PSU status", miner.psuStatus],
                ["Seller", miner.seller],
                ["Country", miner.country],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between rounded-lg bg-slate-50 px-4 py-3">
                  <span className="text-ink-500">{label}</span>
                  <span className="font-semibold text-ink-950">{value}</span>
                </div>
              ))}
            </div>
          </Card>
          <ProfitWidget miner={miner} />
        </div>
      </ProductDetailSection>
      <ProductDetailSection className="soft-panel" title="Seller inquiry">
        <InquiryForm
          title={`Contact ${miner.seller}`}
          buttonLabel="Send seller inquiry"
          listingId={miner.id}
          contextTitle={`Used ${miner.name}`}
        />
      </ProductDetailSection>
    </>
  );
}
