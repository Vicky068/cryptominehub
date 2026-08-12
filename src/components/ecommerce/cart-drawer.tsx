"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag, Trash2, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { QuantityStepper } from "@/components/ecommerce/quantity-stepper";
import { formatCurrency } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";

export function CartDrawer() {
  const router = useRouter();
  const { items, isOpen, closeCart, removeItem, updateQuantity, subtotal } = useCartStore();

  function goToCheckout() {
    if (!items.length) return;
    closeCart();
    router.push("/checkout");
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.button
            aria-label="Close cart overlay"
            className="fixed inset-0 z-50 bg-ink-950/24 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />
          <motion.aside
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-soft"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
          >
            <div className="flex items-center justify-between border-b border-slate-200 p-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-600">Procurement cart</p>
                <h2 className="mt-1 text-xl font-semibold text-ink-950">Review order</h2>
              </div>
              <button
                type="button"
                className="rounded-lg p-2 text-ink-500 hover:bg-slate-100 hover:text-ink-950"
                onClick={closeCart}
                aria-label="Close cart"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {items.length === 0 ? (
                <div className="grid h-full place-items-center text-center">
                  <div>
                    <ShoppingBag className="mx-auto h-10 w-10 text-ink-500" />
                    <h3 className="mt-4 text-lg font-semibold text-ink-950">Your cart is empty</h3>
                    <p className="mt-2 text-sm text-ink-600">Add miners or parts to continue.</p>
                    <Button href="/buy-asic-miners" className="mt-5" onClick={closeCart}>
                      Browse catalog
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="grid gap-4">
                  {items.map((item) => (
                    <div key={item.slug} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-sm font-semibold text-ink-950">{item.name}</p>
                          <p className="mt-1 text-xs text-ink-500">
                            {item.brand} · {formatCurrency(item.price)} each
                          </p>
                        </div>
                        <button
                          type="button"
                          className="rounded-lg p-2 text-ink-500 hover:bg-white hover:text-red-600"
                          onClick={() => removeItem(item.slug)}
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-4 flex items-center justify-between">
                        <QuantityStepper
                          value={item.quantity}
                          onChange={(quantity) => updateQuantity(item.slug, quantity)}
                        />
                        <p className="font-semibold text-ink-950">{formatCurrency(item.price * item.quantity)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-slate-200 p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-ink-600">Estimated subtotal</span>
                <span className="text-2xl font-semibold text-ink-950">{formatCurrency(subtotal())}</span>
              </div>
              <p className="mt-2 text-xs leading-5 text-ink-500">
                Pay via UPI or bank transfer after placing your order.
              </p>
              <Button className="mt-5 w-full" disabled={!items.length} onClick={goToCheckout}>
                Buy now
              </Button>
              <Button variant="secondary" href="/buy-asic-miners" className="mt-3 w-full" onClick={closeCart}>
                Continue shopping
              </Button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
