"use client";

import { useEffect, useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { AdminAccessGate } from "@/features/admin/admin-access-gate";
import { AdminPageHeader } from "@/features/admin/admin-page-header";
import type { ListingPayload } from "@/types/api";
import { formatCurrency } from "@/lib/utils";

type FilterTab = "all" | "pending" | "approved";

export function ListingsPanel() {
  const [listings, setListings] = useState<ListingPayload[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [moderating, setModerating] = useState<string | null>(null);
  const [tab, setTab] = useState<FilterTab>("all");

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/listings?limit=100", { credentials: "include" });
      const json = await res.json();
      if (!json.success) {
        setError(json.error?.message ?? "Admin access required.");
        return;
      }
      setListings(json.data);
    } catch {
      setError("Could not load listings.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function moderate(listingId: string, isApproved: boolean) {
    setModerating(listingId);
    try {
      const res = await fetch("/api/admin/listings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ listingId, isApproved }),
      });
      const json = await res.json();
      if (json.success) await load();
      else setError(json.error?.message ?? "Moderation failed.");
    } finally {
      setModerating(null);
    }
  }

  const pending = useMemo(
    () => listings.filter((l) => !l.isApproved && !l.isSold),
    [listings],
  );
  const approved = useMemo(
    () => listings.filter((l) => l.isApproved && !l.isSold),
    [listings],
  );

  const visible = useMemo(() => {
    if (tab === "pending") return pending;
    if (tab === "approved") return approved;
    return listings;
  }, [tab, listings, pending, approved]);

  if (loading) return <p className="text-sm text-ink-600">Loading listings…</p>;
  if (error && !listings.length) return <AdminAccessGate message={error} />;

  return (
    <>
      <AdminPageHeader
        title="Listings"
        description="Approve or reject seller-submitted used miner listings. Approved listings appear on the homepage and used marketplace."
      />
      {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

      <div className="mb-6 flex flex-wrap gap-2 max-lg:gap-1.5">
        {(
          [
            ["all", `All (${listings.length})`],
            ["pending", `Pending (${pending.length})`],
            ["approved", `Approved (${approved.length})`],
          ] as const
        ).map(([key, label]) => (
          <Button
            key={key}
            variant={tab === key ? "primary" : "secondary"}
            className="h-9 px-3 text-xs max-lg:h-8 max-lg:px-2.5"
            onClick={() => setTab(key)}
          >
            {label}
          </Button>
        ))}
      </div>

      <Card className="overflow-hidden">
        <div className="border-b border-line p-5 max-lg:p-4">
          <h2 className="text-lg font-semibold text-ink-950 max-lg:text-base">
            {tab === "pending" ? "Pending review" : tab === "approved" ? "Approved listings" : "All listings"}
          </h2>
          <p className="mt-1 text-sm text-ink-500">
            {visible.length} listing{visible.length === 1 ? "" : "s"}
            {tab === "all" && pending.length > 0 ? ` · ${pending.length} awaiting approval` : ""}
          </p>
        </div>
        <div className="overflow-x-auto table-scroll">
          <table className="w-full min-w-[800px] text-sm">
            <thead className="text-left text-ink-500">
              <tr>
                {["Listing", "Seller", "Price", "Status", "Actions"].map((h) => (
                  <th key={h} className="border-b border-line px-5 py-4 font-medium max-lg:px-3 max-lg:py-3">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visible.map((listing) => (
                <tr key={listing.id} className="border-b border-line">
                  <td className="px-5 py-4 font-semibold text-ink-950 max-lg:px-3 max-lg:py-3">
                    {listing.title}
                    <p className="mt-0.5 text-xs font-normal text-ink-500">{listing.product.name}</p>
                  </td>
                  <td className="px-5 py-4 max-lg:px-3 max-lg:py-3">
                    {listing.user.name ?? listing.user.company ?? "Seller"}
                  </td>
                  <td className="px-5 py-4 max-lg:px-3 max-lg:py-3">{formatCurrency(listing.price)}</td>
                  <td className="px-5 py-4 max-lg:px-3 max-lg:py-3">
                    {listing.isSold ? (
                      <Badge tone="gray">Sold</Badge>
                    ) : listing.isApproved ? (
                      <Badge tone="green">Approved</Badge>
                    ) : (
                      <Badge tone="amber">Pending</Badge>
                    )}
                  </td>
                  <td className="px-5 py-4 max-lg:px-3 max-lg:py-3">
                    {!listing.isSold && (
                      <div className="flex flex-wrap gap-2">
                        {!listing.isApproved && (
                          <Button
                            disabled={moderating === listing.id}
                            className="h-9 px-3 text-xs"
                            onClick={() => moderate(listing.id, true)}
                          >
                            Approve
                          </Button>
                        )}
                        {listing.isApproved && (
                          <Button
                            variant="secondary"
                            disabled={moderating === listing.id}
                            className="h-9 px-3 text-xs"
                            onClick={() => moderate(listing.id, false)}
                          >
                            Unapprove
                          </Button>
                        )}
                        {!listing.isApproved && (
                          <Button
                            variant="secondary"
                            disabled={moderating === listing.id}
                            className="h-9 px-3 text-xs"
                            onClick={() => moderate(listing.id, false)}
                          >
                            Reject
                          </Button>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!visible.length && (
          <p className="p-8 text-center text-sm text-ink-600 max-lg:p-6">
            {tab === "pending"
              ? "No listings pending review."
              : tab === "approved"
                ? "No approved listings yet. Sellers can submit from Sell your miner."
                : "No listings in the database yet."}
          </p>
        )}
      </Card>
    </>
  );
}
