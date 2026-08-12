"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQ_ITEMS = [
  {
    question: "How often should I clean my ASIC miner?",
    answer:
      "Inspect your ASIC miner weekly and perform a thorough cleaning at least once a month. If your mining environment is dusty, clean the miner more frequently to maintain proper airflow and cooling.",
  },
  {
    question: "What is the ideal temperature for an ASIC miner?",
    answer:
      "Most ASIC miners perform best within the operating temperature range specified by the manufacturer. Monitoring chip temperatures and maintaining proper ventilation helps prevent overheating and ensures stable performance.",
  },
  {
    question: "Can dust reduce mining performance?",
    answer:
      "Yes. Dust restricts airflow, increases temperatures, forces cooling fans to work harder, and can reduce hashrate over time. Regular cleaning is essential for maintaining mining efficiency.",
  },
  {
    question: "Should I update my ASIC miner firmware?",
    answer:
      "Yes, but only install firmware from the official manufacturer or a trusted source. Firmware updates often improve stability, security, and performance.",
  },
  {
    question: "When should I replace cooling fans?",
    answer:
      "Replace cooling fans if they become noisy, vibrate excessively, fail to maintain proper airflow, or stop working. Faulty fans can quickly lead to overheating and hardware damage.",
  },
  {
    question: "Is professional ASIC miner servicing worth it?",
    answer:
      "Yes. Professional servicing includes advanced diagnostics, hash board testing, PSU inspection, firmware optimization, and preventive maintenance that can extend the life of your mining equipment.",
  },
] as const;

export function AsicMinerMaintenanceFaq() {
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
