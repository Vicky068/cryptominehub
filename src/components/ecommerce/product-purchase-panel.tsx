"use client";

import { Heart, PackageCheck, ShoppingBag, Truck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AddToCartButton } from "@/components/ecommerce/add-to-cart-button";
import { QuantityStepper } from "@/components/ecommerce/quantity-stepper";
import { Button } from "@/components/ui/button";
import { CHECKOUT_PATH } from "@/lib/checkout-auth";
import { formatCurrency, formatMoneyDaily } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import type { Miner } from "@/types/miner";

export function ProductPurchasePanel({ miner }: { miner: Miner }) {
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);
  const router = useRouter();

  function buyNow() {
    addItem(
      {
        productId: miner.id ?? miner.slug,
        slug: miner.slug,
        name: miner.name,
        brand: miner.brand,
        price: miner.price,
      },
      quantity,
    );
    router.push(CHECKOUT_PATH);
  }

  return (
    <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft backdrop-blur sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-ink-500">Unit price</p>
          <p className="text-3xl font-semibold text-ink-950 sm:text-4xl">{formatCurrency(miner.price)}</p>
          <p className="mt-1 text-sm font-semibold text-profit-700 sm:text-base">{formatMoneyDaily(miner.profitDay)} estimated net/day</p>
        </div>
        <button className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-slate-200 bg-white text-ink-500 hover:text-brand-600" aria-label="Save to wishlist">
          <Heart className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <QuantityStepper value={quantity} onChange={setQuantity} />
        <AddToCartButton miner={miner} quantity={quantity} className="w-full sm:flex-1" />
      </div>

      <Button type="button" className="mt-3 w-full" onClick={buyNow}>
        <ShoppingBag className="h-4 w-4" />
        Buy now
      </Button>

      <div className="mt-5 grid gap-3 border-t border-slate-200 pt-5 text-sm text-ink-600 sm:text-base">
        <span className="flex items-center gap-2"><PackageCheck className="h-4 w-4 text-profit-500" /> Supplier availability confirmation before payment</span>
        <span className="flex items-center gap-2"><Truck className="h-4 w-4 text-brand-600" /> Freight quote and destination paperwork supported</span>
      </div>
    </div>
  );
}
