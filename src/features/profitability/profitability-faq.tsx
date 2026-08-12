"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQ_ITEMS = [
  {
    question: "Is ASIC mining profitable in India?",
    answer:
      "ASIC mining can be profitable if your electricity costs, hardware efficiency, cryptocurrency prices, and mining difficulty allow revenue to exceed operating expenses. Profitability changes over time as these variables change.",
  },
  {
    question: "What affects Bitcoin mining machine profit?",
    answer:
      "The biggest factors are electricity cost, hashrate, network difficulty, Bitcoin price, pool fees, and miner efficiency.",
  },
  {
    question: "Can I use a crypto miner machine at home?",
    answer:
      "Yes, but you should consider electricity availability, heat, ventilation, and noise before installing a miner at home.",
  },
  {
    question: "Which ASIC miner offers the best ROI?",
    answer:
      "The best ROI depends on the purchase price, efficiency, electricity rate, and market conditions. There is no single miner that is always the most profitable.",
  },
] as const;

export function ProfitabilityFaq() {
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
