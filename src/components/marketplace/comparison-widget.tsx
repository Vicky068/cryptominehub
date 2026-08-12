"use client";

import { BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useMinersPreview } from "@/hooks/use-miners";
import { formatMoneyDaily } from "@/lib/utils";
import { useComparisonStore } from "@/store/comparison-store";

export function ComparisonWidget() {
  const { data: miners = [], isLoading } = useMinersPreview(3);
  const { selected, toggle } = useComparisonStore();
  const selectedMiners = miners.filter((miner) => selected.includes(miner.slug));
  const preview = miners.slice(0, 3);

  return (
    <Card className="p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">Compare miners</p>
          <h3 className="mt-1 text-xl font-semibold text-ink-950">Side-by-side procurement view</h3>
        </div>
        <Button href="/asic-miner-profitability" variant="secondary"><BarChart3 className="h-4 w-4" /> Full table</Button>
      </div>
      {isLoading ? (
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-24 w-full" />
          ))}
        </div>
      ) : (
        <>
          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {preview.map((miner) => (
              <button key={miner.slug} onClick={() => toggle(miner.slug)} className="rounded-xl border border-line bg-slate-50 p-4 text-left transition hover:border-brand-200">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-ink-950">{miner.name}</span>
                  <span className="text-xs text-brand-600">{selected.includes(miner.slug) ? "Selected" : "Add"}</span>
                </div>
                <div className="mt-3 grid grid-cols-1 gap-2 text-xs text-ink-600 min-[360px]:grid-cols-3">
                  <span>{miner.hashrate}</span>
                  <span>{miner.power} W</span>
                  <span className="font-semibold text-profit-700">{formatMoneyDaily(miner.profitDay)}</span>
                </div>
              </button>
            ))}
          </div>
          <div className="mt-5 overflow-x-auto table-scroll">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="text-left text-ink-500">
                  {["Model", "Hashrate", "Power", "Profit/day", "ROI"].map((head) => (
                    <th key={head} className="border-b border-line px-4 py-3 font-medium">{head}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(selectedMiners.length ? selectedMiners : preview).map((miner) => (
                  <tr key={miner.slug} className="border-b border-line">
                    <td className="px-4 py-4 font-semibold text-ink-950">{miner.name}</td>
                    <td className="px-4 py-4">{miner.hashrate}</td>
                    <td className="px-4 py-4">{miner.power} W</td>
                    <td className="px-4 py-4 text-profit-700">{formatMoneyDaily(miner.profitDay)}</td>
                    <td className="px-4 py-4">{miner.roiMonths} mo</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </Card>
  );
}
