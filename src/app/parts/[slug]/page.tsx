import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Package, ShieldCheck, Tag, Truck } from "lucide-react";
import { PartPurchasePanel } from "@/components/ecommerce/part-purchase-panel";
import {
  ProductDetailSection,
  productHeroGridClass,
  productTwoColumnGridClass,
} from "@/components/ecommerce/product-detail-layout";
import { InquiryForm } from "@/components/ecommerce/inquiry-form";
import { JsonLd } from "@/components/seo/json-ld";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { AdminPartPageEditor } from "@/features/admin/admin-part-page-editor";
import { PartsCatalogGrid } from "@/features/parts/parts-catalog-grid";
import { mapProductToMiner } from "@/lib/mappers/frontend-miner-mapper";
import { isPartOrAccessory } from "@/lib/product-path";
import { fetchProductBySlug, fetchRelatedParts } from "@/lib/server/marketplace-fetch";
import { pageMetadata, productJsonLd } from "@/lib/seo";

export const dynamic = "force-dynamic";

import { resolveProductImageUrl } from "@/lib/product-image";

type Props = { params: Promise<{ slug: string }> };

function categoryLabel(category: string) {
  return category.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function stockLabel(status: string) {
  switch (status) {
    case "PREORDER":
      return "Pre-order";
    case "OUT_OF_STOCK":
      return "Out of stock";
    default:
      return "In stock";
  }
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = await fetchProductBySlug(slug);
  if (!product) return pageMetadata("Part not found", "Accessory not found in catalog.");
  return pageMetadata(
    product.name,
    product.shortDescription ?? `${product.name} — ${product.brand} replacement part.`,
    `/parts/${slug}`,
  );
}

export default async function PartDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = await fetchProductBySlug(slug);
  if (!product) notFound();

  if (product.productType === "SOLUTION") {
    redirect(`/mining-solutions/product/${product.slug}`);
  }

  if (!isPartOrAccessory(product.productType)) {
    redirect(`/miner/${product.slug}`);
  }

  const part = mapProductToMiner(product);
  const imageSrc = resolveProductImageUrl(product.image, product.images);
  const price = product.discountedPrice ?? product.price ?? 0;

  const related = await fetchRelatedParts(product.category, product.slug, 4);

  const specs: Record<string, string> = {
    Brand: product.brand,
    Category: categoryLabel(product.category),
    Type: product.productType,
    Availability: stockLabel(product.stockStatus),
    SKU: product.externalProductId ?? product.id.slice(0, 8).toUpperCase(),
  };

  return (
    <>
      <JsonLd data={productJsonLd(product.name, product.description ?? product.shortDescription ?? "", price)} />
      <ProductDetailSection className="bg-gradient-to-b from-slate-50 to-white py-8 sm:py-10 lg:py-12">
        <AdminPartPageEditor productId={product.id} productName={product.name} />
        <div className="mb-4">
          <Link href="/mining-hardware-india" className="text-sm font-medium text-brand-600 hover:underline">
            ← Parts &amp; accessories
          </Link>
        </div>
        <div className={productHeroGridClass}>
          <div className="relative aspect-square overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft">
            <Image src={imageSrc} alt={product.name} fill className="object-contain p-8" priority />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap gap-2">
              <Badge tone="blue">{categoryLabel(product.category)}</Badge>
              <Badge tone={product.stockStatus === "IN_STOCK" ? "green" : "amber"}>
                {stockLabel(product.stockStatus)}
              </Badge>
            </div>
            <h1 className="mt-5 text-3xl font-semibold tracking-tight text-ink-950 sm:text-4xl lg:text-5xl">{product.name}</h1>
            <p className="mt-3 text-base leading-7 text-ink-600 sm:text-lg sm:leading-8">
              {product.description ?? product.shortDescription ?? "Replacement part for ASIC mining operations."}
            </p>
            <PartPurchasePanel product={part} />
          </div>
        </div>
      </ProductDetailSection>

      <ProductDetailSection title="Product details">
        <div className={productTwoColumnGridClass}>
          <Card className="p-5">
            <h2 className="text-xl font-semibold text-ink-950">Specifications</h2>
            <div className="mt-5 divide-y divide-line">
              {Object.entries(specs).map(([label, value]) => (
                <div key={label} className="grid grid-cols-2 gap-4 py-4 text-sm">
                  <span className="text-ink-500">{label}</span>
                  <span className="font-medium text-ink-950">{value}</span>
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-5">
            <h2 className="text-xl font-semibold text-ink-950">Procurement notes</h2>
            <ul className="mt-5 space-y-4 text-sm text-ink-600">
              <li className="flex gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                Sourced from verified suppliers in the CryptoMineHub catalog.
              </li>
              <li className="flex gap-3">
                <Truck className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                Lead times vary by SKU — pre-order items ship when stock is available.
              </li>
              <li className="flex gap-3">
                <Package className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                Bulk farm orders: contact procurement for volume pricing.
              </li>
              <li className="flex gap-3">
                <Tag className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                Compatible with {product.brand} hardware lines where applicable.
              </li>
            </ul>
          </Card>
        </div>
      </ProductDetailSection>

      <ProductDetailSection title="Request a quote">
        <InquiryForm title={`Ask about ${product.name}`} productId={product.id} contextTitle={product.name} />
      </ProductDetailSection>

      {related.length > 0 && (
        <ProductDetailSection className="soft-panel" title="Related parts">
          <PartsCatalogGrid products={related} />
        </ProductDetailSection>
      )}
    </>
  );
}
