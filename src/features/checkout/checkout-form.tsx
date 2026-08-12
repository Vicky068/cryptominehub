"use client";

import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { AuthPromptCard } from "@/components/auth/auth-prompt-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { CHECKOUT_PATH } from "@/lib/checkout-auth";
import { useCartStore } from "@/store/cart-store";
import { formatCurrency } from "@/lib/utils";
import { isCuid } from "@/lib/slug";

export function CheckoutForm() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const { items, subtotal, clearCart } = useCartStore();

  const [line1, setLine1] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (status === "loading") {
    return <p className="text-sm text-ink-600">Loading…</p>;
  }

  if (!session?.user) {
    return (
      <AuthPromptCard
        title="Sign in to checkout"
        description="Create a buyer account or sign in to place your order. Your cart items are saved while you authenticate."
        callbackUrl={CHECKOUT_PATH}
        role="USER"
        signInLabel="Sign in"
        signUpLabel="Create buyer account"
      />
    );
  }

  if (!items.length) {
    return (
      <Card className="p-8 text-center">
        <p className="text-ink-600">Your cart is empty.</p>
        <Button href="/buy-asic-miners" className="mt-4">
          Browse catalog
        </Button>
      </Card>
    );
  }

  async function placeOrder(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          items: items.map((item) => ({
            quantity: item.quantity,
            slug: item.slug,
            ...(isCuid(item.productId) ? { productId: item.productId } : {}),
          })),
          customerNote: note || undefined,
          shippingAddress: line1
            ? {
                line1,
                city,
                postalCode,
                country,
              }
            : undefined,
        }),
      });

      const json = await res.json();
      if (!json.success) {
        setError(json.error?.message ?? "Checkout failed.");
        setSubmitting(false);
        return;
      }

      clearCart();
      router.push(json.data.url ?? `/orders/${json.data.orderId}`);
    } catch {
      setError("Checkout failed. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={placeOrder} className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <div className="grid gap-6">
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-ink-950">Shipping details</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Input label="Address line" className="sm:col-span-2" value={line1} onChange={(e) => setLine1(e.target.value)} />
            <Input label="City" value={city} onChange={(e) => setCity(e.target.value)} />
            <Input label="Postal code" value={postalCode} onChange={(e) => setPostalCode(e.target.value)} />
            <Input label="Country" value={country} onChange={(e) => setCountry(e.target.value)} />
          </div>
          <label className="mt-4 grid gap-2 text-sm font-medium text-ink-700">
            Order note (optional)
            <textarea
              className="min-h-[80px] rounded-lg border border-line px-3 py-2 text-sm outline-none focus:border-brand-500"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="GST number, delivery instructions…"
            />
          </label>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold text-ink-950">Items</h2>
          <ul className="mt-4 divide-y divide-line">
            {items.map((item) => (
              <li key={item.slug} className="flex justify-between gap-4 py-3 text-sm">
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span className="font-medium">{formatCurrency(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card className="h-fit p-6">
        <h2 className="text-lg font-semibold text-ink-950">Order total</h2>
        <p className="mt-4 text-3xl font-bold text-ink-950">{formatCurrency(subtotal())}</p>
        <p className="mt-2 text-xs leading-5 text-ink-500">
          After placing your order you will receive UPI and bank details to complete payment manually.
        </p>
        {error && (
          <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
        )}
        <Button type="submit" className="mt-6 w-full" disabled={submitting}>
          {submitting ? "Placing order…" : "Place order"}
        </Button>
        <Button variant="secondary" href="/buy-asic-miners" className="mt-3 w-full">
          Continue shopping
        </Button>
      </Card>
    </form>
  );
}
