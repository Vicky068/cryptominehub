"use client";

import { Filter, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

export function FilterBar({ used = false }: { used?: boolean }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white/92 p-4 shadow-soft backdrop-blur">
      <div className="grid gap-3 lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto]">
        <div className="relative">
          <Search className="absolute left-3 top-3 h-5 w-5 text-ink-500" />
          <Input aria-label="Search miners" placeholder="Search model, brand, algorithm" className="pl-10" />
        </div>
        <Select aria-label="Brand" options={["All brands", "Bitmain", "IceRiver", "Whatsminer", "Goldshell", "Jasminer", "Avalon"]} />
        <Select aria-label="Algorithm" options={["All algorithms", "SHA-256", "kHeavyHash", "Scrypt", "EtHash", "Blake3"]} />
        <Select aria-label={used ? "Condition" : "Sort"} options={used ? ["All conditions", "Excellent", "Good", "Refurbished"] : ["Sort by profit", "Lowest price", "Highest hashrate", "Fastest ROI"]} />
        <Button variant="secondary"><Filter className="h-4 w-4" /> Filters</Button>
      </div>
    </div>
  );
}
