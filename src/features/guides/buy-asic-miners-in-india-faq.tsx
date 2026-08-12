"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQ_ITEMS = [
  {
    question: "What is the best ASIC miner for beginners?",
    answer:
      "The best ASIC miner for beginners depends on your budget, electricity cost, and mining goals. Beginners should prioritize energy efficiency, reliable performance, and ease of maintenance rather than simply choosing the highest hashrate.",
  },
  {
    question: "Where can I buy ASIC miners in India?",
    answer:
      "You should always purchase from a trusted supplier that offers genuine mining equipment, warranty support, and technical assistance. CryptoMineHub supplies ASIC miners, Bitcoin mining machines, and crypto mining hardware across India with expert consultation and after-sales support.",
  },
  {
    question: "Which Bitcoin mining machine is best?",
    answer:
      "The ideal Bitcoin mining machine depends on factors such as hashrate, power efficiency, operating costs, and your expected return on investment. Comparing specifications and long-term operating expenses is more important than comparing prices alone.",
  },
  {
    question: "Are ASIC miners profitable?",
    answer:
      "Yes, modern ASIC miners can be profitable when paired with efficient electricity usage, proper maintenance, and suitable market conditions. Profitability depends on several factors, including mining difficulty, cryptocurrency prices, machine efficiency, and operational costs.",
  },
  {
    question: "Can I mine Bitcoin at home?",
    answer:
      "Yes. Many individuals begin mining with a single Bitcoin miner at home. Before installing your machine, ensure that you have sufficient electrical capacity, adequate ventilation, and proper cooling to support continuous operation.",
  },
  {
    question: "How long does an ASIC miner last?",
    answer:
      "A well-maintained ASIC miner can operate efficiently for several years. Regular cleaning, proper cooling, firmware updates, and timely repairs help maximize the lifespan and performance of your mining equipment.",
  },
  {
    question: "Should I buy a new or used ASIC miner?",
    answer:
      "Both options have their advantages. A new ASIC miner typically offers the latest technology, improved energy efficiency, and manufacturer warranty, making it ideal for long-term mining operations. A used ASIC miner can be a cost-effective choice for beginners or miners working with a limited budget, provided it has been properly tested and maintained.",
  },
  {
    question: "Why is cooling important for ASIC miners?",
    answer:
      "ASIC miners generate a significant amount of heat during continuous operation. Proper cooling helps maintain stable performance, prevents overheating, extends hardware lifespan, and improves overall mining efficiency.",
  },
] as const;

export function BuyAsicMinersInIndiaFaq() {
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
