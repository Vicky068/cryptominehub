"use client";

import { AccessoryCard } from "@/components/marketplace/accessory-card";
import type { ProductListItem } from "@/types/api";

export function PartsCatalogGrid({ products }: { products: ProductListItem[] }) {
  if (products.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-6 py-16 text-center text-ink-600">
        No parts or accessories are listed in the catalog yet. Check back soon or contact procurement for bulk sourcing.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <AccessoryCard key={product.id} product={product} />
      ))}
    </div>
  );
}
