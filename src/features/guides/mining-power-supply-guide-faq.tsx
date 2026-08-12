"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQ_ITEMS = [
  {
    question: "What is the best power supply for an ASIC miner?",
    answer:
      "The best power supply for an ASIC miner is one that matches the manufacturer's voltage and wattage requirements while providing stable power delivery and high energy efficiency. Always use a PSU that is compatible with your miner model.",
  },
  {
    question: "Can I use any PSU with my ASIC miner?",
    answer:
      "No. Every ASIC miner has specific electrical requirements. Using an incompatible PSU may result in unstable performance, hardware damage, or reduced mining efficiency.",
  },
  {
    question: "How much electricity does an ASIC miner consume?",
    answer:
      "Power consumption depends on the miner's model, hashrate, and efficiency. Before purchasing any Bitcoin mining machine, review the manufacturer's specifications to estimate electricity usage and operational costs.",
  },
  {
    question: "Why is PSU efficiency important?",
    answer:
      "A high-efficiency PSU converts more electricity into usable power and wastes less energy as heat. This reduces electricity costs, improves cooling performance, and increases long-term mining profitability.",
  },
  {
    question: "How long does a mining power supply last?",
    answer:
      "The lifespan of a mining PSU depends on its quality, operating conditions, and maintenance. Regular cleaning, proper ventilation, and stable electrical input can significantly extend its service life.",
  },
  {
    question: "Should I use a UPS for cryptocurrency mining?",
    answer:
      "A UPS can protect mining equipment from sudden power outages and voltage fluctuations. While it may not power miners for extended periods, it helps prevent unexpected shutdowns and protects sensitive components.",
  },
  {
    question: "What are the signs of a failing mining PSU?",
    answer:
      "Common warning signs include frequent shutdowns, voltage instability, loud fan noise, burning smell, reduced mining performance, random restarts, and overheating. If these symptoms appear, have the PSU inspected or replaced to avoid damaging your ASIC miner.",
  },
] as const;

export function MiningPowerSupplyGuideFaq() {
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
