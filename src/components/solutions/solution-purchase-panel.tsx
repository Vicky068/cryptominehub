"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShoppingCart, Wrench } from "lucide-react";
import { QuantityStepper } from "@/components/ecommerce/quantity-stepper";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import { CHECKOUT_PATH } from "@/lib/checkout-auth";
import { useCartStore } from "@/store/cart-store";

type Props = {
  productId: string;
  slug: string;
  name: string;
  brand: string;
  price: number | null;
};

export function SolutionPurchasePanel({ productId, slug, name, brand, price }: Props) {
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((s) => s.addItem);
  const router = useRouter();

  function addToCart() {
    if (price == null) return;
    addItem({ productId, slug, name, brand, price }, quantity);
  }

  function buyNow() {
    addToCart();
    if (price != null) router.push(CHECKOUT_PATH);
    else router.push("/contact");
  }

  return (
    <div className="mt-6 space-y-4">
      {price != null ? (
        <p className="text-3xl font-bold text-profit-600">{formatCurrency(price)}</p>
      ) : (
        <p className="text-lg font-semibold text-ink-700">Request a quote</p>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <QuantityStepper value={quantity} onChange={setQuantity} />
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <Button
          className="w-full bg-profit-600 hover:bg-profit-700"
          disabled={price == null}
          onClick={addToCart}
        >
          <ShoppingCart className="h-4 w-4" />
          Add To Cart
        </Button>
        <Button
          type="button"
          variant="secondary"
          className="w-full bg-ink-950 text-white hover:bg-ink-800"
          onClick={buyNow}
        >
          Buy Now
        </Button>
      </div>

      <div className="rounded-xl border border-amber-300 bg-amber-50/50 px-4 py-4">
        <p className="text-sm font-semibold text-ink-950">Not Fitting Your Setup?</p>
        <p className="mt-1 text-xs leading-relaxed text-ink-600">
          Tell us your space and layout requirements, and we will configure the optimal cooling or power setup for
          you.
        </p>
        <Button
          href="/contact"
          variant="secondary"
          className="mt-3 border-amber-400 bg-amber-400 text-ink-950 hover:bg-amber-500"
        >
          <Wrench className="h-4 w-4" />
          Customize My Setup
        </Button>
      </div>

      {price == null && (
        <Link href="/contact" className="block text-center text-sm font-semibold text-brand-600 hover:underline">
          Contact sales for pricing
        </Link>
      )}
    </div>
  );
}
