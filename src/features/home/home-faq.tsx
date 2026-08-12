"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQ_ITEMS = [
  {
    question: "Which is the best ASIC Miner in India?",
    answer:
      "The ideal ASIC miner depends on your budget, electricity cost, and mining goals. Our experts can recommend the most suitable option based on your requirements.",
  },
  {
    question: "Do you sell used ASIC miners?",
    answer:
      "Yes. We offer professionally tested and verified used ASIC miners with dependable performance.",
  },
  {
    question: "Can I buy Bitcoin miners online in India?",
    answer: "Absolutely. CryptoMineHub supplies genuine Bitcoin miners with secure nationwide delivery.",
  },
  {
    question: "Do you provide technical support?",
    answer: "Yes. We offer setup guidance, troubleshooting assistance, and after-sales support for our customers.",
  },
  {
    question: "Do you repair ASIC miners?",
    answer:
      "Yes. Our team provides professional repair and maintenance services for ASIC miners, helping you keep your mining equipment operating efficiently.",
  },
] as const;

export function HomeFaq() {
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
