"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { useEffect, useMemo, useState } from "react";
import { AuthPromptCard } from "@/components/auth/auth-prompt-card";
import { DashboardPageHeader } from "@/components/dashboard/dashboard-page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SELLER_DASHBOARD_PATH } from "@/lib/dashboard-paths";
import type { ListingPayload } from "@/types/api";
import { formatCurrency } from "@/lib/utils";

const tabs = ["Active listings", "Pending verification", "Sold listings"] as const;
type Tab = (typeof tabs)[number];

function listingStatus(listing: ListingPayload) {
  if (listing.isSold) return "Sold";
  if (!listing.isApproved) return "Pending verification";
  return "Active";
}

export function SellerDashboard() {
  const { data: session, status } = useSession();
  const [activeTab, setActiveTab] = useState<Tab>("Active listings");
  const [listings, setListings] = useState<ListingPayload[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (status !== "authenticated") {
      setLoading(false);
      return;
    }

    async function load() {
      try {
        const res = await fetch("/api/listings?mine=true&limit=50", { credentials: "include" });
        const json = await res.json();
        if (!json.success) {
          setError(json.error?.message ?? "Could not load listings.");
          return;
        }
        setListings(json.data);
      } catch {
        setError("Could not load listings.");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [status]);

  const rows = useMemo(
    () =>
      listings.map((listing) => ({
        ...listing,
        status: listingStatus(listing),
      })),
    [listings],
  );

  const stats = useMemo(() => {
    const active = rows.filter((row) => row.status === "Active").length;
    const pending = rows.filter((row) => row.status === "Pending verification").length;
    const sold = rows.filter((row) => row.status === "Sold").length;
    const totalValue = rows
      .filter((row) => row.status === "Active")
      .reduce((sum, row) => sum + row.price, 0);

    return { total: rows.length, active, pending, sold, totalValue };
  }, [rows]);

  const visibleRows = rows.filter((row) => {
    if (activeTab === "Active listings") return row.status === "Active";
    if (activeTab === "Pending verification") return row.status === "Pending verification";
    return row.status === "Sold";
  });

  if (status === "loading" || loading) {
    return <p className="text-sm text-ink-600">Loading your seller dashboard…</p>;
  }

  if (!session?.user) {
    return (
      <AuthPromptCard
        title="Sign in to your seller hub"
        description="Manage used miner listings, track verification status, and publish to the marketplace."
        callbackUrl={SELLER_DASHBOARD_PATH}
        role="SELLER"
        signInLabel="Sign in"
        signUpLabel="Create seller account"
      />
    );
  }

  return (
    <>
      <DashboardPageHeader
        eyebrow="Seller dashboard"
        title={`Welcome back${session.user.name ? `, ${session.user.name}` : ""}`}
        description="Manage used miner listings, track verification, and monitor sales activity."
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {(
          [
            ["Total listings", stats.total],
            ["Active", stats.active],
            ["Pending", stats.pending],
            ["Sold", stats.sold],
            ["Active value", formatCurrency(stats.totalValue)],
          ] as const
        ).map(([label, value]) => (
          <Card key={label} className="p-5">
            <p className="text-sm text-ink-500">{label}</p>
            <p className="mt-2 text-2xl font-semibold text-ink-950">{value}</p>
          </Card>
        ))}
      </div>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <Button key={tab} variant={activeTab === tab ? "primary" : "secondary"} onClick={() => setActiveTab(tab)}>
              {tab}
            </Button>
          ))}
        </div>
        <Button href="/seller/list">New listing</Button>
      </div>

      {error && <p className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

      <Card className="overflow-hidden">
        <div className="border-b border-line p-5">
          <h2 className="text-xl font-semibold text-ink-950">{activeTab}</h2>
          <p className="mt-1 text-sm text-ink-600">{visibleRows.length} records in this view</p>
        </div>
        <div className="overflow-x-auto table-scroll">
          <table className="w-full min-w-[760px] text-sm">
            <thead className="bg-white text-left text-ink-500">
              <tr>
                {["Listing", "Status", "Price", "Location", "Action"].map((head) => (
                  <th key={head} className="border-b border-line px-5 py-4 font-medium">
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visibleRows.map((listing) => (
                <tr key={listing.id} className="border-b border-line bg-white">
                  <td className="px-5 py-4 font-semibold text-ink-950">{listing.title}</td>
                  <td className="px-5 py-4">
                    <Badge
                      tone={
                        listing.status === "Pending verification"
                          ? "amber"
                          : listing.status === "Sold"
                            ? "gray"
                            : "green"
                      }
                    >
                      {listing.status}
                    </Badge>
                  </td>
                  <td className="px-5 py-4">{formatCurrency(listing.price)}</td>
                  <td className="px-5 py-4">{listing.location ?? "—"}</td>
                  <td className="px-5 py-4">
                    {listing.isApproved && !listing.isSold ? (
                      <Button href={`/used-miner/${listing.id}`} variant="secondary">
                        View live
                      </Button>
                    ) : (
                      <span className="text-ink-400">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!visibleRows.length && (
          <div className="p-8 text-center text-sm text-ink-600">
            No listings here yet.{" "}
            <Link href="/seller/list" className="font-semibold text-brand-600 hover:underline">
              Create your first listing
            </Link>
          </div>
        )}
      </Card>

      <Card className="mt-6 p-5">
        <h3 className="text-sm font-semibold text-ink-950">Seller account</h3>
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
