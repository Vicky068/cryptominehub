"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Calculator, Cpu, DollarSign, RefreshCw, TrendingUp, Zap } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useMiners } from "@/hooks/use-miners";
import {
  MINING_CALCULATOR_COINS,
  getMiningCoin,
  type MiningCoinId,
} from "@/lib/mining/coins";
import { suggestUnitForAlgorithm, type HashrateUnit } from "@/lib/mining/hashrate";
import { displayProductName } from "@/lib/normalize-product-name";
import { formatUsdPrice } from "@/lib/crypto/format";
import { formatMoneyDaily } from "@/lib/utils";
import type { MiningCalculatorResult } from "@/types/mining-calculator";

const HASHRATE_UNITS: HashrateUnit[] = ["TH/s", "GH/s", "MH/s", "PH/s"];

function parseHashrateString(raw: string): { value: number; unit: HashrateUnit } | null {
  const match = raw.trim().match(/^([\d,.]+)\s*(TH\/s|GH\/s|MH\/s|KH\/s|PH\/s)/i);
  if (!match) return null;
  const value = Number(match[1].replace(/,/g, ""));
  const unitKey = match[2].toLowerCase();
  const unitMap: Record<string, HashrateUnit> = {
    "th/s": "TH/s",
    "gh/s": "GH/s",
    "mh/s": "MH/s",
    "kh/s": "KH/s",
    "ph/s": "PH/s",
  };
  const unit = unitMap[unitKey];
  if (!unit || !Number.isFinite(value)) return null;
  return { value, unit };
}

function algorithmToCoinId(algorithm: string): MiningCoinId {
  const a = algorithm.toLowerCase();
  if (a.includes("kheavy") || a.includes("kaspa")) return "kas";
  if (a.includes("scrypt")) return "ltc";
  if (a.includes("etchash") || a.includes("ethash")) return "etc";
  if (a.includes("sha")) return "btc";
  return "btc";
}

function buildQueryString(input: {
  coinId: MiningCoinId;
  hashrate: string;
  hashrateUnit: HashrateUnit;
  power: string;
  cost: string;
  poolFee: string;
}) {
  const params = new URLSearchParams({
    coin: input.coinId,
    hashrate: input.hashrate,
    hashrateUnit: input.hashrateUnit,
    powerW: input.power,
    electricity: input.cost,
    poolFee: input.poolFee,
  });
  return params.toString();
}

export function MiningCalculatorWidget() {
  const { data: miners = [] } = useMiners();
  const [coinId, setCoinId] = useState<MiningCoinId>("btc");
  const [hashrate, setHashrate] = useState("140");
  const [hashrateUnit, setHashrateUnit] = useState<HashrateUnit>("TH/s");
  const [power, setPower] = useState("3000");
  const [cost, setCost] = useState("0.08");
  const [poolFee, setPoolFee] = useState("1");
  const [presetSlug, setPresetSlug] = useState("");

  const coin = getMiningCoin(coinId)!;

  const applyCoinDefaults = useCallback((id: MiningCoinId) => {
    const cfg = getMiningCoin(id);
    if (!cfg) return;
    setHashrate(String(cfg.defaultHashrate));
    setHashrateUnit(cfg.defaultHashrateUnit);
    setPower(String(cfg.defaultPowerW));
  }, []);

  useEffect(() => {
    if (!presetSlug) return;
    const miner = miners.find((m) => m.slug === presetSlug);
    if (!miner) return;

    setCoinId(algorithmToCoinId(miner.algorithm));
    const parsed = parseHashrateString(miner.hashrate);
    if (parsed) {
      setHashrate(String(parsed.value));
      setHashrateUnit(parsed.unit);
    } else {
      setHashrateUnit(suggestUnitForAlgorithm(miner.algorithm));
    }
    if (miner.power > 0) setPower(String(miner.power));
  }, [presetSlug, miners]);

  const queryKey = useMemo(
    () => ["mining-calc", coinId, hashrate, hashrateUnit, power, cost, poolFee],
    [coinId, hashrate, hashrateUnit, power, cost, poolFee],
  );

  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey,
    queryFn: async () => {
      const qs = buildQueryString({ coinId, hashrate, hashrateUnit, power, cost, poolFee });
      const res = await fetch(`/api/mining/calculate?${qs}`);
      const json = await res.json();
      if (!json.success) throw new Error(json.error?.message ?? "Calculation failed");
      return json.data as MiningCalculatorResult;
    },
    enabled: Number(hashrate) > 0 && Number(power) > 0,
    staleTime: 60_000,
  });

  return (
    <div className="grid gap-6 sm:gap-8 lg:grid-cols-[1fr_1.5fr]">
      <Card className="p-5 sm:p-6 lg:p-8">
        <h3 className="mb-6 flex items-center gap-2 text-lg font-semibold text-ink-950">
          <Calculator className="h-5 w-5 text-brand-600" />
          Hardware parameters
        </h3>
        <div className="space-y-6">
          {miners.length > 0 && (
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-ink-500">Load from catalog</label>
              <select
                aria-label="Miner preset"
                className="mt-2 h-11 w-full rounded-lg border border-line bg-white px-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-50"
                value={presetSlug}
                onChange={(e) => setPresetSlug(e.target.value)}
              >
                <option value="">Custom hardware</option>
                {miners.map((m) => (
                  <option key={m.slug} value={m.slug}>
                    {displayProductName(m.name, m.brand)}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-ink-500">Coin / algorithm</label>
            <select
              aria-label="Coin"
              className="mt-2 h-11 w-full rounded-lg border border-line bg-white px-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-50"
              value={coinId}
              onChange={(e) => {
                const id = e.target.value as MiningCoinId;
                setCoinId(id);
                setPresetSlug("");
                applyCoinDefaults(id);
              }}
            >
              {MINING_CALCULATOR_COINS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs text-ink-500">{coin.algorithm}</p>
          </div>

          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-ink-500">Hashrate</label>
            <div className="mt-2 flex flex-col gap-2 sm:flex-row">
              <div className="flex flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:border-brand-500">
                <Cpu className="h-5 w-5 shrink-0 text-ink-400" />
                <input
                  type="number"
                  min="0"
                  step="any"
                  className="w-full bg-transparent font-semibold text-ink-950 outline-none"
                  value={hashrate}
                  onChange={(e) => {
                    setPresetSlug("");
                    setHashrate(e.target.value);
                  }}
                />
              </div>
              <select
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm font-semibold text-ink-950 outline-none focus:border-brand-500 sm:w-auto"
                value={hashrateUnit}
                onChange={(e) => {
                  setPresetSlug("");
                  setHashrateUnit(e.target.value as HashrateUnit);
                }}
              >
                {HASHRATE_UNITS.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-ink-500">Power (W)</label>
            <div className="mt-2 flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:border-brand-500">
              <Zap className="h-5 w-5 text-ink-400" />
              <input
                type="number"
                min="0"
                className="w-full bg-transparent font-semibold text-ink-950 outline-none"
                value={power}
                onChange={(e) => setPower(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-ink-500">Electricity ($/kWh)</label>
            <div className="mt-2 flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:border-brand-500">
              <DollarSign className="h-5 w-5 text-ink-400" />
              <input
                type="number"
                min="0"
                step="0.01"
                className="w-full bg-transparent font-semibold text-ink-950 outline-none"
                value={cost}
                onChange={(e) => setCost(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-ink-500">Pool fee (%)</label>
            <input
              type="number"
              min="0"
              max="25"
              step="0.1"
              className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-semibold text-ink-950 outline-none focus:border-brand-500"
              value={poolFee}
              onChange={(e) => setPoolFee(e.target.value)}
            />
          </div>

          <Button
            type="button"
            className="w-full gap-2"
            onClick={() => refetch()}
            disabled={isFetching}
          >
            <RefreshCw className={`h-4 w-4 ${isFetching ? "animate-spin" : ""}`} />
            {isFetching ? "Updating…" : "Recalculate"}
          </Button>
        </div>
      </Card>

      <div className="space-y-6">
        {error && (
          <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {(error as Error).message}
          </p>
        )}

        {isLoading && !data && (
          <p className="text-sm text-ink-500">Fetching network difficulty and coin price…</p>
        )}

        {data && (
          <>
            <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-3 sm:gap-4">
              <StatCard label="Daily revenue" value={formatMoneyDaily(data.dailyRevenue)} color="text-profit-600" />
              <StatCard label="Daily cost" value={`-${formatMoneyDaily(data.dailyCost)}`} color="text-red-600" />
              <StatCard
                label="Daily profit"
                value={formatMoneyDaily(data.dailyProfit)}
                color={data.dailyProfit >= 0 ? "text-profit-600" : "text-red-600"}
                active
              />
            </div>

            <p className="text-xs text-ink-500">
              Est. {data.coinAmountPerDay.toFixed(6)} {data.meta.symbol}/day at{" "}
              {formatUsdPrice(data.meta.coinPriceUsd)} · Network data via {data.meta.source}
            </p>

            <Card className="overflow-hidden">
              <div className="bg-ink-950 p-4 text-white sm:p-6">
                <h3 className="text-base font-semibold sm:text-lg">Estimated returns</h3>
                <p className="mt-1 text-xs text-ink-400 sm:text-sm">Based on current network emission and market price.</p>
              </div>
              <div className="divide-y divide-slate-100 lg:hidden">
                {data.periods.map((row) => (
                  <div key={row.period} className="grid grid-cols-2 gap-2 p-4 text-sm sm:p-5">
                    <p className="col-span-2 font-semibold text-ink-950">{row.period}</p>
                    <div>
                      <p className="text-xs text-ink-500">Revenue</p>
                      <p className="font-medium text-ink-950">{formatMoneyDaily(row.revenue)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-ink-500">Cost</p>
                      <p className="font-medium text-red-600">-{formatMoneyDaily(row.cost)}</p>
                    </div>
                    <div className="col-span-2 border-t border-slate-100 pt-2">
                      <p className="text-xs text-ink-500">Profit</p>
                      <p className={`text-lg font-bold ${row.profit >= 0 ? "text-profit-700" : "text-red-700"}`}>
                        {formatMoneyDaily(row.profit)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="hidden overflow-x-auto lg:block">
                <table className="w-full min-w-[480px] text-left">
                  <thead className="border-b border-slate-200 bg-slate-50">
                    <tr>
                      <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-ink-500">Period</th>
                      <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-ink-500">Revenue</th>
                      <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-ink-500">Cost</th>
                      <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-ink-500">Profit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {data.periods.map((row) => (
                      <tr key={row.period} className="transition hover:bg-slate-50">
                        <td className="px-6 py-4 font-semibold text-ink-950">{row.period}</td>
                        <td className="px-6 py-4 text-right text-ink-950">{formatMoneyDaily(row.revenue)}</td>
                        <td className="px-6 py-4 text-right text-red-600">-{formatMoneyDaily(row.cost)}</td>
                        <td
                          className={`px-6 py-4 text-right font-bold ${row.profit >= 0 ? "text-profit-700" : "text-red-700"}`}
                        >
                          {formatMoneyDaily(row.profit)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </>
        )}

        <div className="rounded-2xl border border-amber-100 bg-amber-50/50 p-4 sm:p-6">
          <p className="text-sm leading-6 text-amber-900">
            <strong>Note:</strong> Estimates use live network hashrate and emission (Blockchair, blockchain.info,
            Kaspa API, WhatToMine). They exclude hardware degradation, downtime, and transaction fees. Coin prices
            move constantly — recalculate before procurement decisions.
          </p>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  color,
  active,
}: {
  label: string;
  value: string;
  color: string;
  active?: boolean;
}) {
  return (
    <Card className={active ? "border-brand-200 bg-brand-50/50 p-4 shadow-sm sm:p-5" : "p-4 sm:p-5"}>
      <p className="text-xs font-bold uppercase tracking-wider text-ink-500">{label}</p>
      <p className={`mt-1.5 flex items-center gap-2 text-xl font-bold sm:mt-2 sm:text-2xl ${color}`}>
        {active && <TrendingUp className="h-5 w-5" />}
        {value}
      </p>
    </Card>
  );
}
