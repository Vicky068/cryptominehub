"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQ_ITEMS = [
  {
    question: "Do you repair all ASIC miner brands?",
    answer:
      "Yes. We repair Bitmain Antminer, WhatsMiner, Avalon Miner, Goldshell, Jasminer, iBeLink, and many other ASIC mining machines.",
  },
  {
    question: "Do you repair hash boards?",
    answer:
      "Yes. We provide professional ASIC Hash Board Repair, including chip-level diagnostics, component replacement, and performance testing.",
  },
  {
    question: "How long does an ASIC miner repair take?",
    answer:
      "Repair time depends on the miner model and the nature of the fault. After diagnosis, we provide an estimated turnaround time before beginning the repair.",
  },
  {
    question: "Do you use genuine replacement parts?",
    answer:
      "Yes. We use high-quality compatible replacement parts whenever available to ensure reliable and long-lasting repairs.",
  },
  {
    question: "Do you offer maintenance services?",
    answer:
      "Absolutely. Along with repairs, we provide preventive maintenance, firmware updates, cleaning, cooling optimization, and performance checks to keep your mining equipment running efficiently.",
  },
] as const;

export function RepairFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-sm">
      {FAQ_ITEMS.map((item, index) => {
        const open = openIndex === index;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(open ? null : index)}
              className="flex w-full items-start justify-between gap-4 px-5 py-5 text-left transition hover:bg-slate-50 sm:px-6"
              aria-expanded={open}
            >
              <span className="text-base font-semibold text-ink-950">{item.question}</span>
              <ChevronDown className={cn("mt-0.5 h-5 w-5 shrink-0 text-ink-400 transition", open && "rotate-180")} />
            </button>
            {open && <p className="px-5 pb-5 text-sm leading-7 text-ink-600 sm:px-6 sm:text-base">{item.answer}</p>}
          </div>
        );
      })}
    </div>
  );
}
