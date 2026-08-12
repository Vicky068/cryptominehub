"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export function QuantityStepper({
  value,
  onChange,
  className,
}: {
  value: number;
  onChange: (value: number) => void;
  className?: string;
}) {
  return (
    <div className={cn("inline-flex h-11 items-center rounded-lg border border-slate-200 bg-white shadow-sm", className)}>
      <button type="button" className="grid h-11 w-11 place-items-center text-ink-600 hover:text-ink-950" onClick={() => onChange(Math.max(1, value - 1))} aria-label="Decrease quantity">
        <Minus className="h-4 w-4" />
      </button>
      <span className="min-w-10 text-center text-sm font-semibold text-ink-950">{value}</span>
      <button type="button" className="grid h-11 w-11 place-items-center text-ink-600 hover:text-ink-950" onClick={() => onChange(value + 1)} aria-label="Increase quantity">
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
