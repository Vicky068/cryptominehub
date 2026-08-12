"use client";

import { Heart, PackageCheck, Truck } from "lucide-react";
import { useState } from "react";
import { AddToCartButton } from "@/components/ecommerce/add-to-cart-button";
import { QuantityStepper } from "@/components/ecommerce/quantity-stepper";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import type { Miner } from "@/types/miner";

export function PartPurchasePanel({ product }: { product: Miner }) {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-ink-500">Price</p>
          <p className="text-3xl font-semibold text-ink-950 sm:text-4xl">
            {product.price > 0 ? formatCurrency(product.price) : "Request quote"}
          </p>
          <p className="mt-1 text-sm text-ink-600 sm:text-base">{product.availability}</p>
        </div>
        <button
          type="button"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-slate-200 text-ink-500 hover:text-brand-600"
          aria-label="Save to wishlist"
        >
          <Heart className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <QuantityStepper value={quantity} onChange={setQuantity} />
        <AddToCartButton miner={product} quantity={quantity} className="w-full sm:flex-1" />
      </div>

      <Button variant="secondary" className="mt-3 w-full" href="/contact">
        Request bulk pricing
      </Button>

      <div className="mt-5 grid gap-3 border-t border-slate-200 pt-5 text-sm text-ink-600 sm:text-base">
        <span className="flex items-center gap-2">
          <PackageCheck className="h-4 w-4 text-profit-500" />
          Genuine replacement parts from catalog suppliers
        </span>
        <span className="flex items-center gap-2">
          <Truck className="h-4 w-4 text-brand-600" />
          Shipping lead time confirmed at checkout
        </span>
      </div>
    </div>
  );
}
