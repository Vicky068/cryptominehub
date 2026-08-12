"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Package, Wrench } from "lucide-react";
import { AddToCartButton } from "@/components/ecommerce/add-to-cart-button";
import { CatalogImage } from "@/components/marketplace/catalog-image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { mapProductToMiner } from "@/lib/mappers/frontend-miner-mapper";
import { formatCurrency } from "@/lib/utils";
import type { ProductListItem } from "@/types/api";

function categoryLabel(category: string) {
  return category.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function stockTone(status: ProductListItem["stockStatus"]) {
  switch (status) {
    case "IN_STOCK":
      return "green" as const;
    case "PREORDER":
      return "amber" as const;
    default:
      return "gray" as const;
  }
}

function stockLabel(status: ProductListItem["stockStatus"]) {
  switch (status) {
    case "IN_STOCK":
      return "In stock";
    case "PREORDER":
      return "Pre-order";
    default:
      return "Out of stock";
  }
}

export function AccessoryCard({ product }: { product: ProductListItem }) {
  const href = `/parts/${encodeURIComponent(product.slug)}`;
  const price = product.discountedPrice ?? product.price;
  const priceLabel = price != null && price > 0 ? formatCurrency(price) : "Request quote";
  const cartItem = mapProductToMiner(product);

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
    >
      <Card className="group flex h-full flex-col overflow-hidden border-amber-100/80 bg-gradient-to-b from-amber-50/40 to-white transition duration-300 hover:-translate-y-0.5 hover:border-amber-200 hover:shadow-lg">
        <Link href={href} className="relative block aspect-[5/4] bg-white">
          <CatalogImage
            src={product.image}
            images={product.images}
            alt={product.name}
            className="absolute inset-0"
            imageClassName="object-contain p-5 transition duration-300 group-hover:scale-[1.02]"
            sizes="(max-width: 768px) 50vw, 25vw"
          />
          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            <Badge tone="amber">{categoryLabel(product.category)}</Badge>
            <Badge tone={stockTone(product.stockStatus)}>{stockLabel(product.stockStatus)}</Badge>
          </div>
        </Link>

        <div className="flex flex-1 flex-col p-4">
          <div className="flex items-start gap-2">
            <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-amber-100 text-amber-700">
              <Wrench className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">{product.brand}</p>
              <Link href={href} className="mt-0.5 line-clamp-2 text-base font-semibold leading-snug text-ink-950 hover:text-amber-700">
                {product.name}
              </Link>
            </div>
          </div>

          <p className="mt-2 line-clamp-2 flex-1 text-sm text-ink-500">
            {product.shortDescription ?? `Replacement ${product.productType.toLowerCase()} for mining operations.`}
          </p>

          <div className="mt-3 flex items-center gap-2 text-xs text-ink-500">
            <Package className="h-3.5 w-3.5 text-amber-600" />
            <span>{product.productType === "PART" ? "OEM part" : "Accessory"}</span>
            {product.stock > 0 && <span>· Qty {product.stock}</span>}
          </div>

          <div className="mt-4 flex items-center justify-between gap-2 border-t border-amber-100/80 pt-3">
            <p className="text-sm font-semibold text-ink-950">{priceLabel}</p>
            <div className="flex items-center gap-1.5">
              <AddToCartButton miner={cartItem} className="h-9 px-3 text-xs" />
              <Button href={href} variant="secondary" className="h-9 w-9 px-0" aria-label={`View ${product.name}`}>
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </motion.article>
  );
}
