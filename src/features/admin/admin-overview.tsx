"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { AdminAccessGate } from "@/features/admin/admin-access-gate";
import { AdminPageHeader } from "@/features/admin/admin-page-header";
import type { AdminStats } from "@/types/api";
import { formatCurrency } from "@/lib/utils";

export function AdminOverview() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/admin/stats", { credentials: "include" });
        const json = await res.json();
        if (!json.success) {
          setError(json.error?.message ?? "Admin access required.");
          return;
        }
        setStats(json.data);
      } catch {
        setError("Could not load admin data.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) return <p className="text-sm text-ink-600">Loading…</p>;
  if (error) return <AdminAccessGate message={error} />;
  if (!stats) return null;

  const quickLinks = [
    { href: "/buy-asic-miners", label: "Browse catalog", detail: `${stats.products} products` },
    { href: "/admin/listings", label: "Review listings", detail: `${stats.pendingListings} pending` },
    { href: "/admin/orders", label: "Manage orders", detail: `${stats.orders} total` },
    { href: "/admin/users", label: "Buyers & sellers", detail: `${stats.buyers} buyers · ${stats.sellers} sellers` },
    { href: "/admin/payment", label: "Payment settings", detail: "UPI, QR, bank" },
  ] as const;

  return (
    <>
      <AdminPageHeader
        title="Overview"
        description="Platform metrics and shortcuts to listings, orders, and payment configuration."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {(
          [
            ["Products", stats.products],
            ["Active products", stats.activeProducts],
            ["Used listings", stats.listings],
            ["Pending approval", stats.pendingListings],
            ["Users", stats.users],
            ["Buyers", stats.buyers],
            ["Sellers", stats.sellers],
            ["Orders", stats.orders],
            ["Revenue (paid)", formatCurrency(stats.revenue)],
          ] as const
        ).map(([label, value]) => (
          <Card key={label} className="p-5">
            <p className="text-sm text-ink-500">{label}</p>
            <p className="mt-2 text-3xl font-semibold text-ink-950">{value}</p>
          </Card>
        ))}
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {quickLinks.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-xl border border-line bg-white p-5 transition-shadow hover:shadow-md"
          >
            <p className="font-semibold text-ink-950">{item.label}</p>
            <p className="mt-1 text-sm text-ink-500">{item.detail}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
