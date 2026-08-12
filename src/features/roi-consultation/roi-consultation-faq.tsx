"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQ_ITEMS = [
  {
    question: "Can you guarantee mining profits?",
    answer:
      "No. Cryptocurrency prices, mining difficulty, network conditions, and electricity costs change over time. Our consultation provides professional estimates based on current conditions and your setup, but actual returns may vary.",
  },
  {
    question: "Do you compare different ASIC miner models?",
    answer:
      "Yes. We compare leading ASIC miners based on hashrate, power efficiency, purchase cost, operating expenses, maintenance requirements, and expected ROI.",
  },
  {
    question: "Is ROI consultation useful for beginners?",
    answer:
      "Absolutely. Our consultation helps new miners understand the investment process, avoid common mistakes, and choose the right mining hardware.",
  },
  {
    question: "Can you help me build a commercial mining farm?",
    answer:
      "Yes. We provide complete mining farm planning, infrastructure consultation, equipment recommendations, and ROI analysis for both small and large-scale projects.",
  },
  {
    question: "Do you provide post-purchase support?",
    answer:
      "Yes. We offer technical assistance, mining hardware recommendations, ASIC miner repair services, and guidance for expanding your mining operation.",
  },
] as const;

export function RoiConsultationFaq() {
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
            {open && <p className="px-5 pb-5 text-base leading-7 text-ink-600 sm:px-6">{item.answer}</p>}
          </div>
        );
      })}
    </div>
  );
}
