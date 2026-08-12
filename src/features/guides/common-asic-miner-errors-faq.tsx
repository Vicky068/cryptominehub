"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQ_ITEMS = [
  {
    question: "Why is my ASIC miner not hashing?",
    answer:
      "An ASIC miner may stop hashing due to incorrect mining pool settings, firmware issues, network problems, overheating, power supply faults, or a damaged hash board. Start by checking your internet connection, reviewing the miner logs, and verifying that all hardware components are detected correctly.",
  },
  {
    question: "Why does my ASIC miner keep restarting?",
    answer:
      "Frequent restarts are commonly caused by power supply instability, high operating temperatures, faulty hash boards, firmware corruption, or control board problems. Inspect your PSU, monitor temperatures, and review system logs to identify the root cause.",
  },
  {
    question: "What causes hash board errors?",
    answer:
      "Hash board errors can occur because of overheating, faulty ASIC chips, loose cables, voltage fluctuations, dust buildup, or physical damage. Professional diagnostics are recommended if the issue persists after basic troubleshooting.",
  },
  {
    question: "Can overheating damage an ASIC miner?",
    answer:
      "Yes. Continuous overheating can permanently damage ASIC chips, cooling fans, power supplies, and hash boards. Proper ventilation, routine cleaning, and temperature monitoring are essential for maintaining reliable mining performance.",
  },
  {
    question: "How often should I inspect my ASIC miner?",
    answer:
      "A quick inspection should be performed every day by checking hashrate, temperature, fan speed, hardware errors, and mining pool connection. A complete cleaning and maintenance inspection should be carried out at least once every month.",
  },
  {
    question: "When should I repair my ASIC miner?",
    answer:
      "Consider professional ASIC miner repair if you experience missing hash boards, continuous hardware errors, burnt power connectors, fan failure, control board faults, PSU failure, firmware corruption, or significant hashrate loss. Timely repairs often prevent more expensive hardware damage.",
  },
] as const;

export function CommonAsicMinerErrorsFaq() {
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
