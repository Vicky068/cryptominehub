"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQ_ITEMS = [
  {
    question: "Why do ASIC miners get so hot?",
    answer:
      "ASIC miners operate continuously at full computational capacity, producing significant heat that must be removed through effective cooling systems. Without adequate airflow, miners can overheat, throttle performance, or shut down.",
  },
  {
    question: "How can I reduce ASIC miner noise?",
    answer:
      "Noise can often be reduced by improving ventilation, using inline duct fans, installing soundproof enclosures, replacing worn fans, and placing miners in dedicated rooms with acoustic treatment.",
  },
  {
    question: "Can I run an ASIC miner at home?",
    answer:
      "Yes, but you should consider heat output, ventilation, power requirements, and noise before setting up a home mining system.",
  },
  {
    question: "Does better cooling improve mining performance?",
    answer:
      "Maintaining appropriate temperatures helps prevent thermal throttling and supports consistent hashrate performance, contributing to reliable long-term operation.",
  },
] as const;

export function CoolingNoiseFaq() {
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
