"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { AdminPageHeader } from "@/features/admin/admin-page-header";
import type { InquiryPayload } from "@/types/inquiry";

const STATUSES = ["PENDING", "CONTACTED", "CLOSED"] as const;
const TYPES = ["CONTACT", "PRODUCT", "LISTING"] as const;

export function InquiriesPanel() {
  const [inquiries, setInquiries] = useState<InquiryPayload[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);
  const [typeFilter, setTypeFilter] = useState<(typeof TYPES)[number] | "">("");

  async function load() {
    setLoading(true);
    try {
      const params = new URLSearchParams({ limit: "50" });
      if (typeFilter) params.set("type", typeFilter);
      const res = await fetch(`/api/admin/inquiries?${params}`, { credentials: "include" });
      const json = await res.json();
      if (json.success) setInquiries(json.data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [typeFilter]);

  async function setStatus(inquiryId: string, status: (typeof STATUSES)[number]) {
    setUpdating(inquiryId);
    try {
      const res = await fetch("/api/admin/inquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ inquiryId, status }),
      });
      const json = await res.json();
      if (json.success) await load();
    } finally {
      setUpdating(null);
    }
  }

  if (loading) return <p className="text-sm text-ink-600">Loading inquiries…</p>;

  return (
    <>
      <AdminPageHeader
        title="Inquiries"
        description="Contact form submissions and product / used-listing procurement leads."
      />
      <div className="mb-6 flex flex-wrap gap-2">
        <Button
          variant={typeFilter === "" ? "primary" : "secondary"}
          className="h-9 px-3 text-xs"
          onClick={() => setTypeFilter("")}
        >
          All
        </Button>
        {TYPES.map((type) => (
          <Button
            key={type}
            variant={typeFilter === type ? "primary" : "secondary"}
            className="h-9 px-3 text-xs"
            onClick={() => setTypeFilter(type)}
          >
            {type}
          </Button>
        ))}
      </div>
      <Card className="overflow-hidden">
        <div className="overflow-x-auto table-scroll">
          <table className="w-full min-w-[960px] text-sm">
            <thead className="text-left text-ink-500">
              <tr>
                {["Lead", "Contact", "Details", "Status", "Actions"].map((h) => (
                  <th key={h} className="border-b border-line px-5 py-4 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {inquiries.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-ink-500">
                    No inquiries yet.
                  </td>
                </tr>
              ) : (
                inquiries.map((row) => (
                  <tr key={row.id} className="border-b border-line">
                    <td className="px-5 py-4">
                      <Badge
                        tone={
                          row.type === "CONTACT" ? "blue" : row.type === "LISTING" ? "amber" : "green"
                        }
                      >
                        {row.type}
                      </Badge>
                      {row.contextTitle && (
                        <p className="mt-1 font-medium text-ink-950">{row.contextTitle}</p>
                      )}
                      {row.subject && <p className="mt-1 text-ink-600">{row.subject}</p>}
                      <p className="font-mono text-xs text-ink-500">{row.id.slice(0, 10)}…</p>
                      <p className="text-xs text-ink-400">
                        {new Date(row.createdAt).toLocaleString()}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-medium text-ink-950">{row.name}</p>
                      <p className="text-ink-600">{row.email}</p>
                      {row.phone && <p className="text-xs text-ink-500">{row.phone}</p>}
                    </td>
                    <td className="px-5 py-4 max-w-xs">
                      {row.quantity != null && (
                        <p className="text-ink-950">
                          Qty <span className="font-semibold">{row.quantity}</span>
                          {row.destination && (
                            <span className="text-ink-600"> → {row.destination}</span>
                          )}
                        </p>
                      )}
                      {row.message && (
                        <p className="mt-1 line-clamp-3 text-xs text-ink-600">{row.message}</p>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <Badge
                        tone={
                          row.status === "CLOSED"
                            ? "gray"
                            : row.status === "CONTACTED"
                              ? "blue"
                              : "amber"
                        }
                      >
                        {row.status}
                      </Badge>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex flex-wrap gap-2">
                        {STATUSES.filter((s) => s !== row.status).map((status) => (
                          <Button
                            key={status}
                            variant="secondary"
                            className="h-9 px-3 text-xs"
                            disabled={updating === row.id}
                            onClick={() => setStatus(row.id, status)}
                          >
                            {status}
                          </Button>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}
