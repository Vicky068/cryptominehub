"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { AdminPageHeader } from "@/features/admin/admin-page-header";
import type { CryptoTradeRequestPayload } from "@/types/crypto";

const STATUSES = ["PENDING", "CONTACTED", "CLOSED"] as const;

export function CryptoTradesPanel() {
  const [trades, setTrades] = useState<CryptoTradeRequestPayload[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/crypto-trades?limit=50", { credentials: "include" });
      const json = await res.json();
      if (json.success) setTrades(json.data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function setStatus(requestId: string, status: (typeof STATUSES)[number]) {
    setUpdating(requestId);
    try {
      const res = await fetch("/api/admin/crypto-trades", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ requestId, status }),
      });
      const json = await res.json();
      if (json.success) await load();
    } finally {
      setUpdating(null);
    }
  }

  if (loading) return <p className="text-sm text-ink-600">Loading crypto trade requests…</p>;

  return (
    <>
      <AdminPageHeader
        title="Crypto trades"
        description="OTC buy/sell leads from /crypto/buy-sell. Contact users and mark status when handled."
      />
      <Card className="overflow-hidden">
        <div className="overflow-x-auto table-scroll">
          <table className="w-full min-w-[1100px] text-sm">
            <thead className="text-left text-ink-500">
              <tr>
                {["Request", "Contact", "KYC / bank", "Amount", "Status", "Actions"].map((h) => (
                  <th key={h} className="border-b border-line px-5 py-4 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {trades.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-ink-500">
                    No trade requests yet.
                  </td>
                </tr>
              ) : (
                trades.map((trade) => (
                  <tr key={trade.id} className="border-b border-line">
                    <td className="px-5 py-4">
                      <Badge tone={trade.mode === "BUY" ? "green" : "amber"}>{trade.mode}</Badge>
                      <p className="mt-1 font-medium text-ink-950">{trade.assetSymbol}</p>
                      <p className="font-mono text-xs text-ink-500">{trade.id.slice(0, 10)}…</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-medium text-ink-950">{trade.name}</p>
                      <p className="text-ink-600">{trade.email}</p>
                      {trade.phone && <p className="text-xs text-ink-500">{trade.phone}</p>}
                    </td>
                    <td className="px-5 py-4 text-xs text-ink-600">
                      {trade.govtIdType && trade.govtIdNumber ? (
                        <>
                          <p>
                            <span className="font-medium text-ink-800">{trade.govtIdType}</span> ·{" "}
                            {trade.govtIdNumber}
                          </p>
                          <p className="mt-1 font-medium text-ink-950">{trade.bankAccountHolder ?? "—"}</p>
                          <p>{trade.bankName ?? "—"}</p>
                          <p className="font-mono">{trade.bankAccountNumber ?? "—"}</p>
                          {trade.bankIfsc && <p className="text-ink-500">IFSC {trade.bankIfsc}</p>}
                        </>
                      ) : (
                        <p className="text-ink-500">Not collected (legacy request)</p>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-medium text-ink-950">
                        {trade.fiatCurrency} {trade.fiatAmount.toLocaleString()}
                      </p>
                      {trade.cryptoAmount != null && (
                        <p className="text-xs text-ink-500">
                          ≈ {trade.cryptoAmount.toFixed(6)} {trade.assetSymbol}
                        </p>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <Badge
                        tone={
                          trade.status === "CLOSED"
                            ? "gray"
                            : trade.status === "CONTACTED"
                              ? "blue"
                              : "amber"
                        }
                      >
                        {trade.status}
                      </Badge>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex flex-wrap gap-2">
                        {STATUSES.filter((s) => s !== trade.status).map((status) => (
                          <Button
                            key={status}
                            variant="secondary"
                            className="h-9 px-3 text-xs"
                            disabled={updating === trade.id}
                            onClick={() => setStatus(trade.id, status)}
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
