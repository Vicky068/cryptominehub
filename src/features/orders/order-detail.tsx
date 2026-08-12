"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PaymentInstructions } from "@/components/ecommerce/payment-instructions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { OrderPayload, PaymentSettingsPayload } from "@/types/api";
import { formatCurrency } from "@/lib/utils";

export function OrderDetail({ orderId }: { orderId: string }) {
  const [order, setOrder] = useState<OrderPayload | null>(null);
  const [paymentSettings, setPaymentSettings] = useState<PaymentSettingsPayload | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`/api/orders/${orderId}`, { credentials: "include" });
        const json = await res.json();
        if (!json.success) {
          setError(json.error?.message ?? "Order not found.");
          return;
        }
        setOrder(json.data.order);
        setPaymentSettings(json.data.paymentSettings);
      } catch {
        setError("Could not load order.");
      }
    }
    load();
  }, [orderId]);

  if (error) {
    return (
      <Card className="p-8 text-center">
        <p className="text-red-600">{error}</p>
        <Button href="/buy-asic-miners" className="mt-4">
          Back to shop
        </Button>
      </Card>
    );
  }

  if (!order || !paymentSettings) {
    return <p className="text-sm text-ink-600">Loading order…</p>;
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
      <div className="grid gap-6">
        <Card className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-brand-600">Order placed</p>
              <h2 className="mt-1 font-mono text-lg font-semibold text-ink-950">{order.id}</h2>
            </div>
            <Badge tone={order.status === "PAID" ? "green" : order.status === "PENDING" ? "amber" : "gray"}>
              {order.status}
            </Badge>
          </div>
          <p className="mt-4 text-sm text-ink-600">
            {order.status === "PENDING"
              ? "Complete payment using the instructions on the right. We will confirm once your transfer is verified."
              : "Thank you — your payment status has been updated."}
          </p>
          <ul className="mt-6 divide-y divide-line">
            {order.orderItems.map((item) => (
              <li key={item.id} className="flex justify-between gap-4 py-3 text-sm">
                <span>
                  {item.product.name} × {item.quantity}
                </span>
                <span className="font-medium">{formatCurrency(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-right text-xl font-bold text-ink-950">
            Total: {formatCurrency(order.totalAmount)}
          </p>
        </Card>
      </div>

      <Card className="h-fit p-6">
        <h2 className="text-lg font-semibold text-ink-950">Payment instructions</h2>
        <div className="mt-4">
          <PaymentInstructions
            settings={paymentSettings}
            orderId={order.id}
            amountLabel={formatCurrency(order.totalAmount)}
          />
        </div>
        <Button variant="secondary" href="/buyer" className="mt-6 w-full">
          View all orders
        </Button>
        <Button variant="secondary" href="/buy-asic-miners" className="mt-3 w-full">
          Continue shopping
        </Button>
        <p className="mt-4 text-center text-xs text-ink-500">
          Questions?{" "}
          <Link href="/contact" className="font-medium text-brand-600 hover:underline">
            Contact support
          </Link>
        </p>
      </Card>
    </div>
  );
}
