"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQ_ITEMS = [
  {
    question: "How quickly will I receive a response?",
    answer: "We aim to respond to all business inquiries within one business day.",
  },
  {
    question: "Do you provide support across India?",
    answer:
      "Yes. CryptoMineHub serves customers throughout India with mining hardware, repair services, technical consultation, and nationwide delivery.",
  },
  {
    question: "Can you help me choose the right ASIC miner?",
    answer:
      "Absolutely. Our experts can recommend the most suitable Bitcoin mining machine based on your budget, electricity costs, and mining objectives.",
  },
  {
    question: "Do you repair all ASIC miner brands?",
    answer:
      "We provide repair support for many popular ASIC miner brands, including Bitmain Antminer, MicroBT WhatsMiner, AvalonMiner, Goldshell, and other supported models.",
  },
  {
    question: "Can I request a quotation for bulk orders?",
    answer:
      "Yes. If you're planning a mining farm or require multiple ASIC miners, contact us for a customized quotation and consultation.",
  },
] as const;

export function ContactFaq() {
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
