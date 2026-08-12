"use client";

import { BarChart3, Calculator, Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MarketplaceGridSkeleton } from "@/components/marketplace/marketplace-loading";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { useMiners } from "@/hooks/use-miners";
import { formatMoneyDaily } from "@/lib/utils";
import { useComparisonStore } from "@/store/comparison-store";

export function ProfitabilityCalculator() {
  const { data: miners = [], isLoading } = useMiners();
  const { toggle, selected } = useComparisonStore();
  const [query, setQuery] = useState("");
  const [algorithm, setAlgorithm] = useState("All algorithms");
  const [electricityRate, setElectricityRate] = useState(0.1);
  const [sort, setSort] = useState("Net profit");

  const algorithms = useMemo(
    () => ["All algorithms", ...Array.from(new Set(miners.map((miner) => miner.algorithm)))],
    [miners],
  );

  const rows = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return miners
      .map((miner) => {
        const electricityDay = (miner.power / 1000) * 24 * electricityRate;
        const profitDay = miner.revenueDay - electricityDay;
        const roiMonths = profitDay > 0 ? miner.price / profitDay / 30 : Infinity;

        return {
          ...miner,
          calculatedElectricityDay: electricityDay,
          calculatedProfitDay: profitDay,
          calculatedRoiMonths: roiMonths,
        };
      })
      .filter((miner) => {
        const matchesQuery = [miner.name, miner.brand, miner.algorithm].some((value) =>
          value.toLowerCase().includes(normalizedQuery),
        );
        return matchesQuery && (algorithm === "All algorithms" || miner.algorithm === algorithm);
      })
      .sort((a, b) => {
        if (sort === "Revenue") return b.revenueDay - a.revenueDay;
        if (sort === "Power") return a.power - b.power;
        if (sort === "ROI") return a.calculatedRoiMonths - b.calculatedRoiMonths;
        return b.calculatedProfitDay - a.calculatedProfitDay;
      });
  }, [algorithm, electricityRate, miners, query, sort]);

  const bestProfit = rows.reduce(
    (best, miner) => (miner.calculatedProfitDay > best.calculatedProfitDay ? miner : best),
    rows[0] ?? null,
  );
  const lowestPower = rows.reduce((best, miner) => (miner.power < best.power ? miner : best), rows[0] ?? null);
  const fastestRoi = rows.reduce(
    (best, miner) => (miner.calculatedRoiMonths < best.calculatedRoiMonths ? miner : best),
    rows[0] ?? null,
  );

  return (
    <div id="profitability-calculator" className="scroll-mt-24">
      <Card className="overflow-hidden border-slate-200 shadow-2xl">
        <div className="border-b border-slate-100 bg-slate-50/80 px-5 py-5 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Mining profit calculator</p>
          <h3 className="mt-2 text-xl font-semibold text-ink-950 sm:text-2xl">ASIC Miner Profitability Calculator</h3>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-ink-600 sm:text-base">
            Estimate Bitcoin mining profit, compare ASIC miner returns, and adjust electricity cost to model real operating
            conditions. Figures are projections and change with market prices and network difficulty.
          </p>
        </div>

        <div className="grid gap-4 border-b border-slate-100 p-5 sm:p-6 lg:grid-cols-[1fr_1fr_1fr_1fr_auto]">
          <Input placeholder="Search miners" aria-label="Search miners" value={query} onChange={(event) => setQuery(event.target.value)} />
          <Select aria-label="Algorithm" options={algorithms} value={algorithm} onChange={(event) => setAlgorithm(event.target.value)} />
          <Select aria-label="Sort" options={["Net profit", "Revenue", "ROI", "Power"]} value={sort} onChange={(event) => setSort(event.target.value)} />
          <Input
            placeholder="Electricity cost / kWh"
            aria-label="Electricity cost"
            type="number"
            min="0"
            step="0.01"
            value={electricityRate}
            onChange={(event) => setElectricityRate(Number(event.target.value))}
          />
          <Button
            onClick={() => {
              setQuery("");
              setAlgorithm("All algorithms");
              setSort("Net profit");
              setElectricityRate(0.1);
            }}
          >
            <Calculator className="h-4 w-4" />
            Reset
          </Button>
        </div>

        {isLoading ? (
          <div className="p-5 sm:p-6">
            <MarketplaceGridSkeleton count={3} />
          </div>
        ) : (
          <>
            <div className="grid gap-4 p-5 sm:grid-cols-3 sm:p-6">
              {[
                ["Best net profit", bestProfit?.name ?? "No miner", bestProfit ? `${formatMoneyDaily(bestProfit.calculatedProfitDay)}/day` : "-"],
                ["Lowest power", lowestPower?.name ?? "No miner", lowestPower ? `${lowestPower.power} W` : "-"],
                ["Fastest ROI", fastestRoi?.name ?? "No miner", fastestRoi && Number.isFinite(fastestRoi.calculatedRoiMonths) ? `${fastestRoi.calculatedRoiMonths.toFixed(1)} mo` : "-"],
              ].map(([label, title, value]) => (
                <Card key={label} className="border-slate-100 bg-slate-50/60 p-5">
                  <p className="text-sm font-semibold text-brand-600">{label}</p>
                  <h4 className="mt-3 text-lg font-semibold text-ink-950">{title}</h4>
                  <p className="mt-2 text-2xl font-semibold text-profit-700">{value}</p>
                </Card>
              ))}
            </div>

            <div className="border-t border-slate-100">
              <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-6">
                <h4 className="text-lg font-semibold text-ink-950">Bitcoin mining profit comparison table</h4>
                <Badge tone="blue">
                  <BarChart3 className="mr-1 h-3 w-3" />
                  Live estimate layout
                </Badge>
              </div>
              <div className="overflow-x-auto table-scroll">
                <table className="w-full min-w-[980px] text-sm">
                  <thead className="bg-slate-50 text-left text-ink-500">
                    <tr>
                      {["Miner", "Algorithm", "Hashrate", "Power", "Efficiency", "Revenue/day", "Electricity/day", "Net profit/day", "ROI", "Availability", "Compare"].map((head) => (
                        <th key={head} className="border-b border-line px-4 py-3 font-medium">
                          {head}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((miner) => (
                      <tr key={miner.slug} className="border-b border-line bg-white">
                        <td className="px-4 py-4 font-semibold text-ink-950">{miner.name}</td>
                        <td className="px-4 py-4">{miner.algorithm}</td>
                        <td className="px-4 py-4">{miner.hashrate}</td>
                        <td className="px-4 py-4">{miner.power} W</td>
                        <td className="px-4 py-4">{miner.efficiency}</td>
                        <td className="px-4 py-4">{formatMoneyDaily(miner.revenueDay)}</td>
                        <td className="px-4 py-4">{formatMoneyDaily(miner.calculatedElectricityDay)}</td>
                        <td className={`px-4 py-4 font-semibold ${miner.calculatedProfitDay >= 0 ? "text-profit-700" : "text-red-600"}`}>
                          {formatMoneyDaily(miner.calculatedProfitDay)}
                        </td>
                        <td className="px-4 py-4">
                          {Number.isFinite(miner.calculatedRoiMonths) ? `${miner.calculatedRoiMonths.toFixed(1)} mo` : "N/A"}
                        </td>
                        <td className="px-4 py-4">
                          <Badge tone={miner.availability === "In stock" ? "green" : "amber"}>{miner.availability}</Badge>
                        </td>
                        <td className="px-4 py-4">
                          <Button variant={selected.includes(miner.slug) ? "primary" : "secondary"} onClick={() => toggle(miner.slug)}>
                            <Plus className="h-4 w-4" />
                            Compare
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {!rows.length && (
                <div className="p-5 sm:p-6">
                  <EmptyState title="No profitability rows match" description="Try clearing search or choosing a different algorithm." />
                </div>
              )}
            </div>
          </>
        )}
      </Card>
    </div>
  );
}
