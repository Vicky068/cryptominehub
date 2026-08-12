"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQ_ITEMS = [
  {
    question: "Why do ASIC miners get so hot?",
    answer:
      "ASIC miners perform trillions of calculations every second. This high computational workload generates significant heat, making an effective ASIC miner cooling system essential for stable operation.",
  },
  {
    question: "What is the best cooling method for ASIC miners?",
    answer:
      "For most home miners and small businesses, air cooling combined with proper ventilation is the most practical solution. Large commercial mining farms may benefit from advanced methods such as immersion cooling or dedicated climate-controlled environments.",
  },
  {
    question: "Can overheating damage an ASIC miner?",
    answer:
      "Yes. Continuous overheating can damage critical components such as hash boards, control boards, cooling fans, and power supplies. It may also reduce hashrate and shorten the lifespan of your Bitcoin mining machine.",
  },
  {
    question: "How often should I clean my ASIC miner?",
    answer:
      "Inspect your miner regularly and clean it whenever dust begins to accumulate. In dusty environments, more frequent cleaning helps maintain proper airflow and cooling efficiency.",
  },
  {
    question: "Does cooling improve mining profitability?",
    answer:
      "Yes. Efficient cooling helps maintain stable hashrates, reduces the risk of thermal throttling, minimizes downtime, and extends hardware lifespan—all of which contribute to better long-term mining profitability.",
  },
  {
    question: "Can I use an air conditioner for ASIC miner cooling?",
    answer:
      "Yes. Air conditioning can help lower room temperatures, especially in hot climates. However, it's important to balance the additional electricity cost with the potential improvement in mining performance.",
  },
  {
    question: "What are the signs that my ASIC miner needs repair?",
    answer:
      "You should consider professional ASIC miner repair if you notice frequent shutdowns, persistent overheating, significant hashrate drops, hardware error messages, faulty or noisy cooling fans, or power supply issues. Prompt repairs can prevent further damage and restore mining performance.",
  },
] as const;

export function AsicMinerCoolingGuideFaq() {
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
