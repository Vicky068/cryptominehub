"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQ_ITEMS = [
  {
    question: "Why is mining room ventilation important?",
    answer:
      "Mining room ventilation removes hot air and supplies fresh, cool air to your ASIC miners. This helps maintain stable temperatures, improves cooling efficiency, and reduces the risk of overheating.",
  },
  {
    question: "What is the best ventilation system for ASIC miners?",
    answer:
      "For most home mining setups, a combination of air cooling, intake vents, and exhaust fans provides excellent results. Larger mining farms may require industrial ventilation systems or climate-controlled environments.",
  },
  {
    question: "Can poor ventilation reduce mining profits?",
    answer:
      "Yes. Poor ventilation can increase operating temperatures, reduce hashrates, increase electricity consumption, and shorten the lifespan of your mining equipment. All of these factors can negatively affect mining profitability.",
  },
  {
    question: "How can I reduce heat in my mining room?",
    answer:
      "You can improve cooling by increasing fresh air intake, installing exhaust fans, cleaning dust regularly, leaving adequate space between miners, using insulated air ducts, and monitoring room temperature.",
  },
  {
    question: "Does ventilation reduce ASIC miner noise?",
    answer:
      "Ventilation itself doesn't eliminate noise, but proper airflow prevents cooling fans from operating at maximum speed continuously. Combining efficient ventilation with acoustic insulation can help reduce overall noise levels.",
  },
  {
    question: "How often should I clean my mining room?",
    answer:
      "Inspect your mining room weekly and clean dust from miners, ventilation ducts, and cooling fans regularly. In dusty environments, more frequent cleaning may be necessary to maintain proper airflow.",
  },
  {
    question: "When should I upgrade my ventilation system?",
    answer:
      "Consider upgrading your ventilation if you notice frequent overheating warnings, higher room temperatures, reduced hashrates, additional mining machines, poor airflow, or increasing electricity consumption.",
  },
] as const;

export function MiningRoomVentilationFaq() {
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
