"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQ_ITEMS = [
  {
    question: "How much does it cost to set up a mining farm in India?",
    answer:
      "The mining farm setup cost in India depends on several factors, including the number of ASIC miners, electrical infrastructure, cooling systems, mining racks, internet setup, and maintenance requirements. A small mining farm requires a lower investment, while commercial mining farms involve larger infrastructure and operating costs.",
  },
  {
    question: "Is cryptocurrency mining legal in India?",
    answer:
      "At the time of writing, cryptocurrency mining is not illegal in India. However, miners should stay informed about the latest government regulations, tax policies, and compliance requirements related to cryptocurrency activities.",
  },
  {
    question: "Is a mining farm profitable in India?",
    answer:
      "Yes, a mining farm can be profitable if you choose energy-efficient ASIC miners, control electricity costs, install proper cooling and ventilation, perform regular maintenance, and monitor mining profitability regularly. Profitability depends on Bitcoin prices, mining difficulty, operating expenses, and hardware efficiency.",
  },
  {
    question: "How many ASIC miners do I need to start?",
    answer:
      "There is no fixed number. Many beginners start with 2–5 ASIC miners, medium-sized farms often operate 10–30 ASIC miners, and commercial mining farms may use 50 or more. The right size depends on your investment budget, available power capacity, and expansion plans.",
  },
  {
    question: "What is the biggest operating expense in a mining farm?",
    answer:
      "Electricity is usually the largest recurring cost for any cryptocurrency mining operation. Choosing efficient ASIC miners and optimizing power usage can significantly improve long-term profitability.",
  },
  {
    question: "How can I reduce mining farm costs?",
    answer:
      "You can lower operating costs by using energy-efficient ASIC miners, installing proper ventilation, performing preventive maintenance, using reliable power supplies, monitoring electricity consumption, and planning infrastructure before expansion.",
  },
  {
    question: "Why is cooling important in a mining farm?",
    answer:
      "ASIC miners produce continuous heat while operating. An effective cooling system prevents overheating, maintains stable hashrate, extends hardware lifespan, reduces repair costs, and improves mining efficiency. Cooling should always be considered when planning your mining farm.",
  },
] as const;

export function MiningFarmCostIndiaFaq() {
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
