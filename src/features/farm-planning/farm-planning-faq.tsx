"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQ_ITEMS = [
  {
    question: "Can you help plan a mining farm before I buy ASIC miners?",
    answer:
      "Yes. We recommend planning your electrical infrastructure, cooling, and layout before purchasing mining equipment.",
  },
  {
    question: "Do you provide consultation for commercial mining farms?",
    answer:
      "Yes. We assist with projects ranging from small home setups to large commercial mining facilities.",
  },
  {
    question: "Can you estimate the total mining farm cost?",
    answer:
      "Absolutely. We help estimate equipment, infrastructure, cooling, power, networking, and maintenance costs.",
  },
  {
    question: "Do you help with expansion planning?",
    answer:
      "Yes. We design mining farms with future scalability in mind, making it easier to add more ASIC miners as your business grows.",
  },
] as const;

export function FarmPlanningFaq() {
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
