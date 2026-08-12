import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { formatMoneyDaily } from "@/lib/utils";
import type { Miner } from "@/types/miner";

export function ProfitWidget({ miner }: { miner: Miner }) {
  const metrics = [
    ["Revenue/day", miner.revenueDay],
    ["Electricity/day", -miner.electricityDay],
    ["Net profit/day", miner.profitDay],
  ];

  return (
    <Card className="p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-ink-950">Profitability estimate</h3>
        <Badge tone="green">ROI {miner.roiMonths} mo</Badge>
      </div>
      <div className="mt-5 grid gap-3">
        {metrics.map(([label, value]) => (
          <div key={label} className="flex items-center justify-between rounded-lg bg-slate-50 px-4 py-3 text-sm">
            <span className="text-ink-600">{label}</span>
            <span className={Number(value) >= 0 ? "font-semibold text-profit-700" : "font-semibold text-ink-800"}>{formatMoneyDaily(Number(value))}</span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs leading-5 text-ink-500">Estimates are illustrative and should be recalculated using current network difficulty, pool fees, and your power rate.</p>
    </Card>
  );
}
