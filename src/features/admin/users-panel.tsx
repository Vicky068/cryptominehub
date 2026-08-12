"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { AdminAccessGate } from "@/features/admin/admin-access-gate";
import { AdminPageHeader } from "@/features/admin/admin-page-header";
import type { UserPayload } from "@/types/api";

const tabs = [
  { id: "USER" as const, label: "Buyers" },
  { id: "SELLER" as const, label: "Sellers" },
];

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function UsersPanel() {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]["id"]>("USER");
  const [users, setUsers] = useState<UserPayload[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load(role: (typeof tabs)[number]["id"]) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/users?role=${role}&limit=100`, { credentials: "include" });
      const json = await res.json();
      if (!json.success) {
        setError(json.error?.message ?? "Admin access required.");
        return;
      }
      setUsers(json.data);
    } catch {
      setError("Could not load users.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load(activeTab);
  }, [activeTab]);

  if (error) return <AdminAccessGate message={error} />;

  const isBuyerTab = activeTab === "USER";

  return (
    <>
      <AdminPageHeader
        title="Buyers & sellers"
        description="View registered buyer and seller accounts with contact details and activity."
      />

      <div className="mb-6 flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <Button
            key={tab.id}
            variant={activeTab === tab.id ? "primary" : "secondary"}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </Button>
        ))}
      </div>

      {loading ? (
        <p className="text-sm text-ink-600">Loading {isBuyerTab ? "buyers" : "sellers"}…</p>
      ) : (
        <Card className="overflow-hidden">
          <div className="border-b border-line p-5">
            <h2 className="text-xl font-semibold text-ink-950">{isBuyerTab ? "Buyer accounts" : "Seller accounts"}</h2>
            <p className="mt-1 text-sm text-ink-600">{users.length} registered {isBuyerTab ? "buyers" : "sellers"}</p>
          </div>
          <div className="overflow-x-auto table-scroll">
            <table className="w-full min-w-[960px] text-sm">
              <thead className="text-left text-ink-500">
                <tr>
                  {(isBuyerTab
                    ? ["Name", "Email", "Phone", "Company", "Orders", "Joined"]
                    : ["Name", "Email", "Phone", "Company", "Listings", "Joined"]
                  ).map((head) => (
                    <th key={head} className="border-b border-line px-5 py-4 font-medium">
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-b border-line">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-ink-950">{user.name ?? "—"}</p>
                      <Badge tone={isBuyerTab ? "blue" : "green"}>
                        {isBuyerTab ? "Buyer" : "Seller"}
                      </Badge>
                    </td>
                    <td className="px-5 py-4">
                      <a href={`mailto:${user.email}`} className="text-brand-600 hover:underline">
                        {user.email}
                      </a>
                    </td>
                    <td className="px-5 py-4">{user.phone ?? "—"}</td>
                    <td className="px-5 py-4">{user.company ?? "—"}</td>
                    <td className="px-5 py-4 font-medium text-ink-950">
                      {isBuyerTab ? user.orderCount : user.listingCount}
                    </td>
                    <td className="px-5 py-4 text-ink-600">{formatDate(user.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {!users.length && (
            <div className="p-8 text-center text-sm text-ink-600">
              No {isBuyerTab ? "buyer" : "seller"} accounts yet.
            </div>
          )}
        </Card>
      )}
    </>
  );
}
