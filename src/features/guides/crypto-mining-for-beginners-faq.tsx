"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQ_ITEMS = [
  {
    question: "What is the best ASIC miner for beginners?",
    answer:
      "The best ASIC miner for beginners depends on your budget, electricity costs, and mining goals. Beginners should look for machines that offer a balance of high hashrate, good energy efficiency, reliable performance, and easy maintenance. Comparing different models before purchasing helps ensure you choose the right miner for your needs.",
  },
  {
    question: "Is Bitcoin mining profitable in India?",
    answer:
      "Yes, Bitcoin mining in India can be profitable when you use energy-efficient Bitcoin mining machines, manage electricity costs effectively, and maintain your equipment properly. Profitability also depends on Bitcoin prices, mining difficulty, and operational efficiency.",
  },
  {
    question: "What equipment is required for cryptocurrency mining?",
    answer:
      "A complete mining setup generally includes an ASIC miner, power supply unit (PSU), stable internet connection, cooling system, mining rack, cryptocurrency wallet, mining pool account, and electrical infrastructure. High-quality crypto mining hardware helps improve mining performance and reduce downtime.",
  },
  {
    question: "Can I mine Bitcoin from home?",
    answer:
      "Yes. Many beginners start with a single Bitcoin mining machine at home. However, before setting up your miner, make sure your electrical system, ventilation, and cooling arrangements are suitable for continuous operation.",
  },
  {
    question: "How much electricity does an ASIC miner consume?",
    answer:
      "Electricity consumption varies depending on the model. Most modern ASIC miners are designed to deliver higher hashrates with improved energy efficiency. Before purchasing a machine, review its power requirements and estimate monthly electricity costs based on your local tariff.",
  },
  {
    question: "What is the lifespan of an ASIC miner?",
    answer:
      "With proper maintenance, cleaning, and cooling, a quality ASIC miner can operate efficiently for several years. Regular servicing and timely replacement of worn components help maximize its lifespan.",
  },
  {
    question: "Where can I buy genuine ASIC miners in India?",
    answer:
      "Purchasing from a trusted supplier ensures you receive genuine mining equipment, technical support, and after-sales assistance. CryptoMineHub offers a wide selection of ASIC miners, Bitcoin miners, used ASIC miners, and crypto mining hardware for customers across India.",
  },
  {
    question: "What is the difference between an ASIC miner and a GPU miner?",
    answer:
      "An ASIC miner is designed specifically for mining a particular algorithm, making it significantly faster and more energy-efficient than a GPU for supported cryptocurrencies like Bitcoin. GPU miners are more flexible because they can mine multiple coins, but they generally offer lower performance for Bitcoin mining.",
  },
] as const;

export function CryptoMiningForBeginnersFaq() {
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
