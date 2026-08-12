"use client";

import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart-store";
import type { Miner } from "@/types/miner";

export function AddToCartButton({
  miner,
  quantity = 1,
  className,
}: {
  miner: Miner;
  quantity?: number;
  className?: string;
}) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <Button
      className={className}
      onClick={() =>
        addItem(
          {
            productId: miner.id ?? miner.slug,
            slug: miner.slug,
            name: miner.name,
            brand: miner.brand,
            price: miner.price,
          },
          quantity,
        )
      }
    >
      <ShoppingCart className="h-4 w-4" />
      Add to cart
    </Button>
  );
}
