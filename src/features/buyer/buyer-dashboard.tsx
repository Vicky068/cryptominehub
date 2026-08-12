"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { useEffect, useMemo, useState } from "react";
import { AuthPromptCard } from "@/components/auth/auth-prompt-card";
import { DashboardPageHeader } from "@/components/dashboard/dashboard-page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BUYER_DASHBOARD_PATH } from "@/lib/dashboard-paths";
import type { OrderPayload } from "@/types/api";
import { formatCurrency } from "@/lib/utils";

const COMPLETED_STATUSES = new Set(["PAID", "PROCESSING", "SHIPPED", "DELIVERED"]);

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function statusTone(status: OrderPayload["status"]) {
  if (status === "PAID" || status === "DELIVERED") return "green" as const;
  if (status === "PENDING") return "amber" as const;
  if (status === "CANCELLED") return "gray" as const;
  return "blue" as const;
}

export function BuyerDashboard() {
  const { data: session, status } = useSession();
  const [orders, setOrders] = useState<OrderPayload[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (status !== "authenticated") {
      setLoading(false);
      return;
    }

    async function load() {
      try {
        const res = await fetch("/api/orders", { credentials: "include" });
        const json = await res.json();
        if (!json.success) {
          setError(json.error?.message ?? "Could not load orders.");
          return;
        }
        setOrders(json.data);
      } catch {
        setError("Could not load orders.");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [status]);

  const stats = useMemo(() => {
    const pending = orders.filter((order) => order.status === "PENDING").length;
    const completed = orders.filter((order) => COMPLETED_STATUSES.has(order.status)).length;
    const totalSpent = orders
      .filter((order) => COMPLETED_STATUSES.has(order.status))
      .reduce((sum, order) => sum + order.totalAmount, 0);

    return {
      total: orders.length,
      pending,
      completed,
      totalSpent,
    };
  }, [orders]);

  if (status === "loading" || loading) {
    return <p className="text-sm text-ink-600">Loading your dashboard…</p>;
  }

  if (!session?.user) {
    return (
      <AuthPromptCard
        title="Sign in to view your orders"
        description="Track order status, payment instructions, and purchase history from your buyer dashboard."
        callbackUrl={BUYER_DASHBOARD_PATH}
        role="USER"
        signInLabel="Sign in"
        signUpLabel="Create buyer account"
      />
    );
  }

  return (
    <>
      <DashboardPageHeader
        eyebrow="Buyer dashboard"
        title={`Welcome back${session.user.name ? `, ${session.user.name}` : ""}`}
        description="View your orders, payment status, and procurement history."
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {(
          [
            ["Total orders", stats.total],
            ["Pending payment", stats.pending],
            ["Completed", stats.completed],
            ["Total spent", formatCurrency(stats.totalSpent)],
          ] as const
        ).map(([label, value]) => (
          <Card key={label} className="p-5">
            <p className="text-sm text-ink-500">{label}</p>
            <p className="mt-2 text-2xl font-semibold text-ink-950">{value}</p>
          </Card>
        ))}
      </div>

      <div className="mb-6 flex flex-wrap gap-3">
        <Button href="/buy-asic-miners">Browse miners</Button>
        <Button href="/checkout" variant="secondary">
          Go to checkout
        </Button>
      </div>

      {error && <p className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

      <Card className="overflow-hidden">
        <div className="border-b border-line p-5">
          <h2 className="text-xl font-semibold text-ink-950">Your orders</h2>
          <p className="mt-1 text-sm text-ink-600">{orders.length} order{orders.length === 1 ? "" : "s"} on record</p>
        </div>
        <div className="overflow-x-auto table-scroll">
          <table className="w-full min-w-[760px] text-sm">
            <thead className="text-left text-ink-500">
              <tr>
                {["Order", "Items", "Total", "Status", "Date", "Action"].map((head) => (
                  <th key={head} className="border-b border-line px-5 py-4 font-medium">
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-line bg-white">
                  <td className="px-5 py-4">
                    <p className="font-mono text-xs text-ink-500">{order.id.slice(0, 8)}…</p>
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-medium text-ink-950">
                      {order.orderItems.length} item{order.orderItems.length === 1 ? "" : "s"}
                    </p>
                    <p className="mt-1 text-xs text-ink-500">
                      {order.orderItems.map((item) => item.product.name).join(", ")}
                    </p>
                  </td>
                  <td className="px-5 py-4 font-semibold text-ink-950">{formatCurrency(order.totalAmount)}</td>
                  <td className="px-5 py-4">
                    <Badge tone={statusTone(order.status)}>{order.status}</Badge>
                  </td>
                  <td className="px-5 py-4 text-ink-600">{formatDate(order.createdAt)}</td>
                  <td className="px-5 py-4">
                    <Button href={`/orders/${order.id}`} variant="secondary">
                      View
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!orders.length && (
          <div className="p-8 text-center text-sm text-ink-600">
            No orders yet.{" "}
            <Link href="/buy-asic-miners" className="font-semibold text-brand-600 hover:underline">
              Start shopping
            </Link>
          </div>
        )}
      </Card>

      <Card className="mt-6 p-5">
        <h3 className="text-sm font-semibold text-ink-950">Account details</h3>
        <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-ink-500">Name</dt>
            <dd className="font-medium text-ink-950">{session.user.name ?? "—"}</dd>
          </div>
          <div>
            <dt className="text-ink-500">Email</dt>
            <dd className="font-medium text-ink-950">{session.user.email}</dd>
          </div>
        </dl>
      </Card>
    </>
  );
}
