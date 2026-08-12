"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQ_ITEMS = [
  {
    question: "Is ASIC mining still profitable in India?",
    answer:
      "Yes, ASIC mining in India can still be profitable if you choose an energy-efficient miner, manage electricity costs, maintain proper cooling, and continuously monitor mining profitability. Using a Bitcoin mining calculator before purchasing hardware can help estimate your potential returns.",
  },
  {
    question: "How do I calculate ASIC miner profitability?",
    answer:
      "You can calculate ASIC miner profitability by considering hashrate, power consumption, electricity cost, Bitcoin price, mining difficulty, mining pool fees, and hardware efficiency. Using an ASIC miner profit calculator or Bitcoin mining calculator provides a reliable estimate of your daily, monthly, and annual mining income.",
  },
  {
    question: "Which ASIC miner offers the best profitability?",
    answer:
      "The best ASIC miner depends on your budget, electricity rate, and mining goals. Compare energy efficiency (J/TH), power consumption, purchase price, cooling performance, long-term ROI, and maintenance requirements rather than focusing only on hashrate.",
  },
  {
    question: "What affects Bitcoin mining profitability the most?",
    answer:
      "Bitcoin mining profitability is influenced by Bitcoin market price, mining difficulty, electricity costs, ASIC miner efficiency, mining pool fees, hardware uptime, and cooling and maintenance. Optimizing these factors helps improve long-term mining returns.",
  },
  {
    question: "How can I improve my mining ROI?",
    answer:
      "To improve your ASIC miner ROI, invest in energy-efficient miners, reduce electricity costs, maintain proper ventilation, perform regular ASIC miner maintenance, replace faulty components promptly, monitor mining performance regularly, and upgrade outdated hardware when necessary.",
  },
  {
    question: "Is buying a used ASIC miner profitable?",
    answer:
      "A used ASIC miner can be a cost-effective option if it has been properly maintained and tested. Before purchasing, inspect the hashrate, power consumption, operating hours, and overall condition to ensure reliable performance.",
  },
] as const;

export function AsicMinerProfitabilityGuideFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {FAQ_ITEMS.map((item, index) => {
        const open = openIndex === index;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(open ? null : index)}
              className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left transition hover:bg-slate-50 sm:px-6 sm:py-5"
              aria-expanded={open}
            >
              <span className="flex items-start gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-50 text-xs font-bold text-brand-600">
                  {index + 1}
                </span>
                <span className="text-sm font-semibold text-ink-950 sm:text-base">{item.question}</span>
              </span>
              <ChevronDown className={cn("mt-1 h-5 w-5 shrink-0 text-ink-400 transition", open && "rotate-180")} />
            </button>
            {open && (
              <div className="border-t border-slate-100 bg-slate-50/60 px-5 py-4 sm:px-6">
                <p className="pl-9 text-sm leading-7 text-ink-600 sm:text-base">{item.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
