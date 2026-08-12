"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQ_ITEMS = [
  {
    question: "Do you provide mining services across India?",
    answer:
      "Yes. CryptoMineHub provides mining solutions, hardware, consultation, and technical support to customers across India and is expanding its network throughout South Asia.",
  },
  {
    question: "Can you help me build a mining farm?",
    answer:
      "Yes. We offer complete mining farm planning, infrastructure design, hardware recommendations, and deployment support for projects of all sizes.",
  },
  {
    question: "Do you provide ASIC miner hosting?",
    answer:
      "Yes. Our hosting solutions offer secure infrastructure, reliable power, professional cooling, and continuous monitoring for ASIC miners.",
  },
  {
    question: "Can you repair damaged ASIC miners?",
    answer:
      "Yes. We provide professional repair services, including hash board repair, control board repair, PSU repair, diagnostics, and preventive maintenance for supported ASIC miner models.",
  },
  {
    question: "Do you offer ROI consultation before purchasing mining hardware?",
    answer:
      "Absolutely. Our ROI consultation helps you evaluate investment costs, operating expenses, equipment efficiency, and long-term profitability before making a purchase.",
  },
  {
    question: "Do you support enterprise mining projects?",
    answer:
      "Yes. We work with businesses and institutional investors to design and manage large-scale cryptocurrency mining operations with customized solutions.",
  },
] as const;

export function MiningServicesFaq() {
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
