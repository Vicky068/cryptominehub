"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { AdminPageHeader } from "@/features/admin/admin-page-header";
import type { AdminOrderPayload } from "@/types/api";
import { formatCurrency } from "@/lib/utils";

const STATUSES = ["PENDING", "PAID", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"] as const;

export function OrdersPanel() {
  const [orders, setOrders] = useState<AdminOrderPayload[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/orders?limit=50", { credentials: "include" });
      const json = await res.json();
      if (json.success) setOrders(json.data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function setStatus(orderId: string, status: (typeof STATUSES)[number]) {
    setUpdating(orderId);
    try {
      const res = await fetch("/api/admin/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ orderId, status }),
      });
      const json = await res.json();
      if (json.success) await load();
    } finally {
      setUpdating(null);
    }
  }

  if (loading) return <p className="text-sm text-ink-600">Loading orders…</p>;

  return (
    <>
      <AdminPageHeader
        title="Orders"
        description="Mark bank and UPI transfers as paid after verification."
      />
      <Card className="overflow-hidden">
      <div className="overflow-x-auto table-scroll">
        <table className="w-full min-w-[900px] text-sm">
          <thead className="text-left text-ink-500">
            <tr>
              {["Order", "Buyer", "Total", "Status", "Actions"].map((h) => (
                <th key={h} className="border-b border-line px-5 py-4 font-medium">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b border-line">
                <td className="px-5 py-4">
                  <p className="font-mono text-xs text-ink-500">{order.id.slice(0, 8)}…</p>
                  <p className="font-medium text-ink-950">
                    {order.orderItems.length} item{order.orderItems.length === 1 ? "" : "s"}
                  </p>
                </td>
                <td className="px-5 py-4">{order.user.email}</td>
                <td className="px-5 py-4">{formatCurrency(order.totalAmount)}</td>
                <td className="px-5 py-4">
                  <Badge tone={order.status === "PAID" ? "green" : order.status === "PENDING" ? "amber" : "gray"}>
                    {order.status}
                  </Badge>
                </td>
                <td className="px-5 py-4">
                  <div className="flex flex-wrap gap-1">
                    {order.status === "PENDING" && (
                      <Button
                        disabled={updating === order.id}
                        onClick={() => setStatus(order.id, "PAID")}
                      >
                        Mark paid
                      </Button>
                    )}
                    {order.status === "PAID" && (
                      <Button
                        variant="secondary"
                        disabled={updating === order.id}
                        onClick={() => setStatus(order.id, "PROCESSING")}
                      >
                        Processing
                      </Button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!orders.length && <p className="p-8 text-center text-sm text-ink-600">No orders yet.</p>}
      </Card>
    </>
  );
}
