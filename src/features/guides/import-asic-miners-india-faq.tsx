"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQ_ITEMS = [
  {
    question: "Can I import ASIC miners into India?",
    answer:
      "Yes, ASIC miners can generally be imported into India, provided you comply with applicable customs procedures, documentation requirements, and tax regulations. Since import rules may change, it's advisable to check the latest government guidelines or consult a customs professional before placing an order.",
  },
  {
    question: "Do imported ASIC miners include a warranty?",
    answer:
      "Warranty terms vary by manufacturer and supplier. Before purchasing, confirm warranty duration, coverage details, repair process, replacement policy, and service center availability. Understanding warranty terms before import can help avoid future issues.",
  },
  {
    question: "How long does it take to import an ASIC miner?",
    answer:
      "Delivery time depends on manufacturer availability, shipping method (air or sea), customs clearance, local courier processing, and your destination within India. Air freight is generally faster, while sea freight is often preferred for bulk commercial orders.",
  },
  {
    question: "Should I buy directly from overseas or from an Indian supplier?",
    answer:
      "Direct import offers access to newly launched miners and a wider product selection, while buying from an Indian supplier provides faster delivery, local support, easier warranty assistance, and a simplified purchasing process. The right option depends on your budget, delivery timeline, and support requirements.",
  },
  {
    question: "What should I check after receiving an imported ASIC miner?",
    answer:
      "Before using the miner, inspect the package for damage, verify accessories, check power compatibility, configure mining pool settings, update firmware if necessary, test hashrate and temperatures, and monitor operation for several hours. A proper inspection helps ensure the miner is functioning correctly before continuous operation.",
  },
  {
    question: "What is the best ASIC miner to import?",
    answer:
      "The ideal ASIC miner depends on your budget, electricity costs, target cryptocurrency, hashrate requirements, energy efficiency, and expected return on investment. Comparing specifications rather than choosing solely based on price leads to better long-term results.",
  },
  {
    question: "Why is after-sales support important?",
    answer:
      "Professional support can help with installation guidance, firmware updates, performance optimization, hardware troubleshooting, spare parts, repairs, and mining farm expansion. Reliable after-sales service reduces downtime and helps protect your investment.",
  },
] as const;

export function ImportAsicMinersIndiaFaq() {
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
