"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQ_ITEMS = [
  {
    question: "Can I sell my used ASIC miner in India?",
    answer:
      "Yes. CryptoMineHub purchases used ASIC miners from individuals, businesses, and mining farms across India.",
  },
  {
    question: "Which ASIC miner brands do you buy?",
    answer:
      "We buy Bitmain Antminer, WhatsMiner, AvalonMiner, Goldshell, Jasminer, iBeLink, and many other popular mining machines.",
  },
  {
    question: "Do you buy non-working ASIC miners?",
    answer:
      "Yes. We also evaluate non-working or repairable ASIC miners depending on the model and condition.",
  },
  {
    question: "How do you determine the selling price?",
    answer: "Our experts evaluate your machine based on:",
    bullets: ["Model", "Hashrate", "Age", "Working Condition", "Power Efficiency", "Current Market Demand"],
    footer: "This ensures a fair and transparent quotation.",
  },
  {
    question: "Can I sell multiple mining machines?",
    answer:
      "Absolutely. We purchase both individual mining machines and bulk mining farm equipment across India.",
  },
] as const;

export function SellMinerFaq() {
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
            {open && (
              <div className="px-5 pb-5 sm:px-6">
                <p className="text-sm leading-7 text-ink-600 sm:text-base">{item.answer}</p>
                {"bullets" in item && item.bullets && (
                  <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2 text-sm leading-6 text-ink-600 sm:text-base">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
                {"footer" in item && item.footer && (
                  <p className="mt-3 text-sm leading-7 text-ink-600 sm:text-base">{item.footer}</p>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
