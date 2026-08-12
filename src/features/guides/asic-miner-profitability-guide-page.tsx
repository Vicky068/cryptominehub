import Image from "next/image";
import Link from "next/link";
import {
  Calculator,
  CheckCircle2,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { AsicMinerProfitabilityGuideFaq } from "@/features/guides/asic-miner-profitability-guide-faq";
import { GuideBackLink } from "@/features/guides/guide-back-link";
import { cn } from "@/lib/utils";

function BulletGrid({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cn("mt-4 grid gap-2 sm:grid-cols-2", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-base leading-6 text-ink-600">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function BenefitGrid({ items }: { items: readonly string[] }) {
  return (
    <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <div key={item} className="flex items-start gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-ink-700">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
          <span>{item}</span>
        </div>
      ))}
    </div>
  );
}

function CardCheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-4 space-y-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-base leading-6 text-ink-600">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

const WHY_PROFITABILITY = [
  "Compare different ASIC miners",
  "Estimate monthly earnings",
  "Calculate electricity expenses",
  "Understand return on investment (ROI)",
  "Choose the right mining hardware",
  "Reduce financial risk",
  "Plan future mining expansion",
] as const;

const PROFITABILITY_FACTORS = [
  {
    title: "Hashrate",
    description:
      "Hashrate measures how many calculations your ASIC miner performs every second. Higher hashrate generally means higher mining potential, but it should always be evaluated alongside power consumption.",
  },
  {
    title: "Power Consumption",
    description:
      "Electricity is usually the largest operating expense. An energy-efficient Bitcoin mining machine can often generate greater profits than a faster miner with significantly higher electricity usage.",
  },
  {
    title: "Electricity Cost",
    description:
      "Electricity pricing varies by location and has a direct impact on mining profitability. Before purchasing an ASIC miner in India, estimate your local electricity cost and include it in your calculations.",
  },
  {
    title: "Bitcoin Price",
    description:
      "The market price of Bitcoin directly influences mining revenue. Because cryptocurrency prices fluctuate, profitability should always be viewed as an estimate rather than a guarantee.",
  },
  {
    title: "Mining Difficulty",
    description:
      "Mining difficulty adjusts regularly to maintain the Bitcoin network. As more miners join, competition increases and individual rewards may decrease—making efficient hardware essential.",
  },
  {
    title: "Mining Pool Fees",
    description:
      "Most miners join mining pools to receive more consistent payouts. Pool fees slightly reduce overall mining income and should be included when comparing profitability.",
  },
  {
    title: "Hardware Efficiency",
    description:
      "Modern ASIC miners are significantly more energy-efficient than older models. Machines with better efficiency consume less electricity, generate less heat, and produce higher long-term profits.",
  },
] as const;

const ESTIMATION_MISTAKES = [
  "Ignoring electricity costs",
  "Overlooking cooling expenses",
  "Not including maintenance costs",
  "Forgetting mining pool fees",
  "Assuming Bitcoin prices will only increase",
  "Buying outdated mining hardware",
  "Ignoring PSU efficiency",
] as const;

const EFFICIENT_MINER_BENEFITS = [
  "Higher hashrates",
  "Better energy efficiency",
  "Lower operating costs",
  "Improved cooling",
  "Longer service life",
  "Better reliability",
] as const;

const CMH_SERVICES = [
  "New ASIC Miners",
  "Used ASIC Miners",
  "Bitcoin Mining Machines",
  "Crypto Mining Hardware",
  "Mining Accessories",
  "ASIC Miner Repair Services",
  "Technical Consultation",
  "Pan-India Delivery",
] as const;

const OPERATING_COSTS = [
  "Electricity consumption",
  "Mining pool fees",
  "Cooling costs",
  "Internet expenses",
  "Maintenance and repairs",
  "Hardware depreciation",
] as const;

const CALCULATOR_INPUTS = [
  "ASIC Miner Model",
  "Hashrate",
  "Power Consumption",
  "Electricity Rate",
  "Mining Pool Fee",
  "Bitcoin Price",
] as const;

const CALCULATOR_OUTPUTS = [
  "Daily Profit",
  "Weekly Profit",
  "Monthly Profit",
  "Annual Profit",
  "Estimated ROI",
] as const;

const ROI_FACTORS = [
  "ASIC Miner Price",
  "Shipping Costs",
  "Electricity Expenses",
  "Maintenance Costs",
  "Mining Revenue",
  "Hardware Uptime",
  "Bitcoin Price",
  "Mining Difficulty",
] as const;

const COMPARE_FEATURES = [
  { feature: "Hashrate", why: "Determines mining performance" },
  { feature: "Power Consumption", why: "Affects electricity costs" },
  { feature: "Efficiency (J/TH)", why: "Indicates energy efficiency" },
  { feature: "Purchase Price", why: "Impacts ROI" },
  { feature: "Cooling System", why: "Influences long-term stability" },
  { feature: "Noise Level", why: "Important for home mining" },
  { feature: "Warranty & Support", why: "Adds long-term value" },
] as const;

const HOME_MINING = [
  "Beginners",
  "One or two ASIC miners",
  "Lower initial investment",
  "Learning cryptocurrency mining",
] as const;

const HOME_CHALLENGES = [
  "Higher electricity rates",
  "Noise management",
  "Cooling requirements",
  "Limited expansion",
] as const;

const COMMERCIAL_BENEFITS = [
  "Multiple ASIC miners",
  "Better economies of scale",
  "Professional cooling systems",
  "Dedicated electrical infrastructure",
  "Higher production capacity",
] as const;

const IMPROVE_PROFITABILITY = [
  "Choose energy-efficient ASIC miners",
  "Monitor electricity usage regularly",
  "Maintain proper cooling",
  "Clean miners frequently",
  "Join a reliable mining pool",
  "Update firmware when available",
  "Use quality power supplies",
  "Replace failing components promptly",
  "Track profitability regularly",
  "Upgrade outdated mining hardware when necessary",
] as const;

const PROFITABLE_FEATURES = [
  "High Hashrate",
  "Low Power Consumption",
  "Advanced Cooling System",
  "Stable Firmware",
  "Reliable PSU Compatibility",
  "Easy Maintenance",
  "Durable Build Quality",
  "Good Availability of Replacement Parts",
] as const;

const REDUCE_ELECTRICITY = [
  "Choose energy-efficient ASIC miners",
  "Use high-efficiency power supplies",
  "Improve mining room ventilation",
  "Maintain clean cooling fans",
  "Keep miners free from dust",
  "Monitor room temperature",
  "Avoid unnecessary downtime",
  "Replace ageing equipment with newer, more efficient models",
] as const;

const COOLING_TIPS = [
  "Install proper exhaust systems",
  "Ensure unrestricted airflow",
  "Maintain recommended operating temperatures",
  "Clean heat sinks regularly",
  "Replace faulty cooling fans promptly",
  "Keep adequate spacing between miners",
] as const;

const MONITOR_METRICS = [
  "Daily Hashrate",
  "Pool Rewards",
  "Power Consumption",
  "Chip Temperature",
  "Fan Speed",
  "Hardware Errors",
  "Downtime",
  "Electricity Costs",
  "Net Mining Income",
] as const;

const PROFIT_MISTAKES = [
  { title: "Buying Based Only on Price", description: "Cheaper miners may have lower efficiency and higher operating costs. Always compare long-term ROI instead of purchase price alone." },
  { title: "Ignoring Electricity Costs", description: "Electricity is often the largest operating expense. Failing to calculate energy costs can lead to unrealistic profitability expectations." },
  { title: "Poor Cooling Management", description: "Overheating reduces hashrate, increases electricity consumption, and shortens hardware lifespan. Maintain proper cooling throughout the year." },
  { title: "Delaying Maintenance", description: "Ignoring minor issues often leads to expensive repairs. Routine ASIC miner maintenance helps maximize uptime and profitability." },
  { title: "Using Low-Quality Power Supplies", description: "An unreliable PSU can cause unstable mining performance and hardware damage. Always use a compatible, high-quality ASIC miner power supply." },
  { title: "Ignoring Firmware Updates", description: "Updated firmware can improve miner stability, efficiency, and security. Only install firmware from trusted sources." },
  { title: "Not Tracking ROI", description: "Mining profitability changes regularly. Review your ROI calculations periodically to decide whether upgrading or expanding makes financial sense." },
] as const;

const LONG_TERM_STRATEGY = [
  "Investing in efficient ASIC miners",
  "Monitoring profitability monthly",
  "Reducing electricity costs",
  "Performing regular maintenance",
  "Upgrading outdated hardware",
  "Expanding gradually",
  "Reinvesting profits into efficient mining equipment",
] as const;

const BUY_CHECKLIST = [
  "Compare multiple ASIC miner models",
  "Estimate electricity costs",
  "Use a mining profitability calculator",
  "Review mining pool fees",
  "Plan your cooling system",
  "Ensure reliable internet connectivity",
  "Choose a high-quality PSU",
  "Check warranty and after-sales support",
  "Plan for future maintenance",
  "Buy from a trusted supplier",
] as const;

const WHY_CHOOSE = [
  "Choosing the right ASIC miner",
  "Profitability comparisons",
  "ROI planning",
  "Mining hardware recommendations",
  "Power supply selection",
  "Cooling solutions",
  "Mining farm consultation",
  "Hardware upgrades",
  "Repair services",
  "Technical support",
] as const;

const CMH_PRODUCTS = [
  "New ASIC Miners",
  "Used ASIC Miners",
  "Bitcoin Mining Machines",
  "Crypto Mining Hardware",
  "Mining Accessories",
  "Power Supplies",
  "Cooling Solutions",
  "ASIC Miner Repair Services",
  "Hash Board Repair",
  "Control Board Repair",
  "Technical Consultation",
  "Pan-India Delivery",
] as const;

export function AsicMinerProfitabilityGuidePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-ink-950">
        <div className="absolute inset-0">
          <Image
            src="/images/site/hero.png"
            alt="ASIC miner profitability guide showing Bitcoin mining machine, profit calculator, mining ROI analysis, and cryptocurrency mining hardware setup"
            fill
            className="object-cover opacity-25"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/95 to-ink-950/75" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <GuideBackLink />
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-300">Profitability guide</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                ASIC Miner Profitability Guide: How to Calculate Mining Profits Before Buying an ASIC Miner
              </h1>
              <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
                Learn how to calculate ASIC miner profitability, estimate Bitcoin mining income, understand electricity costs, and choose the
                most profitable mining hardware for long-term returns.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/asic-miner-profitability">Use profit calculator</Button>
                <Button href="/buy-asic-miners" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
                  Browse ASIC miners
                </Button>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
              <Image
                src="/images/site/hero.png"
                alt="ASIC miner profitability guide showing Bitcoin mining machine, profit calculator, mining ROI analysis, and cryptocurrency mining hardware setup"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="mx-auto max-w-4xl space-y-5 text-base leading-7 text-ink-600 sm:text-lg sm:leading-8">
          <p>
            Buying an ASIC miner is one of the biggest investments in cryptocurrency mining, but purchasing the most expensive machine
            doesn&apos;t always guarantee the highest returns. Understanding ASIC miner profitability before investing helps you estimate your
            earning potential, compare different mining machines, and avoid costly mistakes.
          </p>
          <p>
            Mining profits depend on several factors, including your miner&apos;s hashrate, electricity costs, Bitcoin price, mining difficulty,
            pool fees, and equipment efficiency. Even two miners with similar specifications can generate different profits depending on
            operating conditions.
          </p>
          <p>
            At CryptoMineHub, powered by Rana Global Traders, we have over three years of experience in cryptocurrency mining and have been
            actively involved in the buying, selling, and repair of ASIC miners since February 2025. In this guide, we&apos;ll explain the key
            factors that influence mining profits and help you choose the right mining hardware for your goals.
          </p>
        </div>
      </Section>

      {/* What is profitability */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Fundamentals</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">What Is ASIC Miner Profitability?</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          ASIC miner profitability refers to the amount of income a mining machine generates after deducting operating expenses such as
          electricity, mining pool fees, cooling costs, and maintenance.
        </p>
        <Card className="mt-8 p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
              <Calculator className="h-5 w-5" />
            </span>
            <h3 className="text-lg font-semibold text-ink-950">The Basic Formula</h3>
          </div>
          <p className="mt-4 text-center text-xl font-semibold text-brand-700 sm:text-2xl">Mining Revenue − Operating Costs = Mining Profit</p>
          <p className="mt-4 text-sm leading-6 text-ink-600 sm:text-base">
            While the formula is straightforward, accurately estimating profitability requires analyzing several variables that can change over
            time. Understanding these factors allows miners to make better purchasing decisions and maximize their long-term return on
            investment (ROI).
          </p>
        </Card>
      </Section>

      {/* Why profitability matters */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Why it matters</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Why Profitability Matters Before Buying an ASIC Miner</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          Many first-time miners focus only on hashrate or purchase price. However, a miner with a slightly lower hashrate but much better
          power efficiency may produce higher profits over time. Evaluating profitability before you invest helps you:
        </p>
        <BenefitGrid items={WHY_PROFITABILITY} />
      </Section>

      {/* Factors */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Key variables</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Factors That Affect ASIC Miner Profitability</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          Mining profitability changes continuously because cryptocurrency mining is highly dynamic. The most important factors include:
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROFITABILITY_FACTORS.map((factor) => (
            <Card key={factor.title} className="p-5 sm:p-6">
              <h3 className="text-base font-semibold text-ink-950 sm:text-lg">{factor.title}</h3>
              <p className="mt-3 text-sm leading-6 text-ink-600">{factor.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* ROI + mistakes + efficient miners */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">ROI</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Understanding Return on Investment (ROI)</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          ROI measures how long it takes for mining profits to recover the initial investment in your equipment. Your ROI depends on ASIC
          miner price, electricity costs, mining revenue, operating expenses, hardware uptime, and market conditions. Lower operating
          costs and higher mining efficiency generally lead to a shorter ROI period.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <Card className="h-full p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-ink-950 sm:text-2xl">Common Mistakes When Estimating Mining Profitability</h3>
            <p className="mt-3 text-base leading-6 text-ink-600">
              Many beginners overestimate mining income by ignoring important expenses. Avoid these common mistakes:
            </p>
            <CardCheckList items={ESTIMATION_MISTAKES} />
          </Card>
          <Card className="h-full p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-ink-950 sm:text-2xl">Why Efficient ASIC Miners Generate Better Returns</h3>
            <p className="mt-3 text-base leading-6 text-ink-600">
              Mining profitability isn&apos;t just about earning more Bitcoin—it&apos;s about maximizing efficiency. Modern ASIC miners provide:
            </p>
            <CardCheckList items={EFFICIENT_MINER_BENEFITS} />
          </Card>
        </div>
      </Section>

      {/* CMH services */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Expert support</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
          CryptoMineHub Helps You Choose Profitable Mining Hardware
        </h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          At CryptoMineHub, we help customers across India compare ASIC miners, evaluate mining profitability, and select equipment that
          matches their investment goals. Our team can help you choose mining equipment based on hashrate, power efficiency, electricity
          costs, and long-term ROI rather than simply focusing on purchase price.
        </p>
        <Card className="mt-8 p-6 sm:p-8">
          <BulletGrid items={CMH_SERVICES} className="lg:grid-cols-4" />
        </Card>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/buy-asic-miners">Browse ASIC miners</Button>
          <Button href="/contact-us" variant="secondary">
            Get consultation
          </Button>
        </div>
      </Section>

      {/* How to calculate */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Calculation</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">How Is ASIC Miner Profitability Calculated?</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          Calculating ASIC miner profitability involves comparing your expected mining revenue with your operating expenses. Your operating
          costs typically include:
        </p>
        <BenefitGrid items={OPERATING_COSTS} />
        <p className="mt-6 max-w-4xl text-base leading-7 text-ink-600">
          By estimating these costs accurately, you can make informed decisions before purchasing an{" "}
          <Link href="/buy-asic-miners" className="font-semibold text-brand-600 hover:text-brand-700">
            ASIC miner in India
          </Link>
          .
        </p>
      </Section>

      {/* Profit calculator */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Tools</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Using an ASIC Miner Profit Calculator</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          One of the easiest ways to estimate mining returns is by using an ASIC miner profit calculator or Bitcoin mining calculator.
        </p>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Calculator Inputs</h3>
            <CardCheckList items={CALCULATOR_INPUTS} />
          </Card>
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Estimated Outputs</h3>
            <CardCheckList items={CALCULATOR_OUTPUTS} />
          </Card>
        </div>
        <p className="mt-6 max-w-4xl text-base leading-7 text-ink-600">
          Although these figures are estimates, they provide a useful starting point for comparing mining hardware.
        </p>
        <div className="mt-6">
          <Button href="/asic-miner-profitability">Open profitability calculator</Button>
        </div>
      </Section>

      {/* Daily/monthly/annual */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Timeframes</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Estimating Daily, Monthly &amp; Annual Mining Profit</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          Before purchasing any Bitcoin mining machine, estimate profitability over different time periods. Looking at all three timeframes
          gives a more complete understanding of your mining business.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <Card className="p-5 sm:p-6">
            <h3 className="text-base font-semibold text-ink-950 sm:text-lg">Daily Profit</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">Useful for monitoring operational performance and electricity costs.</p>
          </Card>
          <Card className="p-5 sm:p-6">
            <h3 className="text-base font-semibold text-ink-950 sm:text-lg">Monthly Profit</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">Helps calculate cash flow, maintenance budgets, and operating expenses.</p>
          </Card>
          <Card className="p-5 sm:p-6">
            <h3 className="text-base font-semibold text-ink-950 sm:text-lg">Annual Profit</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">Provides a clearer picture of long-term profitability and return on investment.</p>
          </Card>
        </div>
      </Section>

      {/* ROI factors */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">ROI planning</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Understanding Mining ROI (Return on Investment)</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          ROI measures how long it takes for your mining profits to recover the initial investment in your equipment. Factors affecting ROI
          include:
        </p>
        <Card className="mt-6 p-6 sm:p-8">
          <BulletGrid items={ROI_FACTORS} className="lg:grid-cols-4" />
        </Card>
        <p className="mt-6 text-base leading-7 text-ink-600">
          Efficient miners with lower operating costs generally achieve a faster ROI.
        </p>
      </Section>

      {/* Comparison table */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Comparison</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">How to Compare Different ASIC Miners</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          Instead of choosing a miner based only on hashrate, compare the following specifications to identify the best ASIC miner for profit
          based on your mining goals.
        </p>
        <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="px-5 py-4 font-semibold text-ink-950 sm:px-6">Feature</th>
                <th className="px-5 py-4 font-semibold text-ink-950 sm:px-6">Why It Matters</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {COMPARE_FEATURES.map((row) => (
                <tr key={row.feature} className="hover:bg-slate-50/60">
                  <td className="px-5 py-4 font-medium text-ink-900 sm:px-6">{row.feature}</td>
                  <td className="px-5 py-4 text-ink-600 sm:px-6">{row.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Home vs commercial */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Setup types</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Home Mining vs Commercial Mining Profitability</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          Your mining setup also influences profitability. Profitability varies depending on the size of your mining operation.
        </p>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Home Mining</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">Ideal for beginners, hobby miners, small investments, and learning cryptocurrency mining.</p>
            <p className="mt-4 text-sm font-semibold text-ink-800">Suitable for:</p>
            <CardCheckList items={HOME_MINING} />
            <p className="mt-4 text-sm font-semibold text-ink-800">Key challenges:</p>
            <CardCheckList items={HOME_CHALLENGES} />
          </Card>
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Commercial Mining Farms</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">
              Designed for professional miners, large-scale operations, and long-term investment. Commercial mining farms typically achieve
              better profitability through optimized operations.
            </p>
            <p className="mt-4 text-sm font-semibold text-ink-800">Benefits include:</p>
            <CardCheckList items={COMMERCIAL_BENEFITS} />
          </Card>
        </div>
      </Section>

      {/* Tips to improve */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Optimization</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Tips to Improve ASIC Miner Profitability</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          To maximize long-term mining income, small improvements in efficiency can significantly increase mining profits over time.
        </p>
        <BenefitGrid items={IMPROVE_PROFITABILITY} />
      </Section>

      {/* Best ASIC miner + energy efficiency */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-10 lg:gap-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Hardware selection</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Choosing the Best ASIC Miner for Profitability</h2>
            <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
              Not every mining machine delivers the same return on investment. The most profitable ASIC miner isn&apos;t always the one with the
              highest hashrate—it is the one that offers the best balance between performance, energy efficiency, reliability, and operating
              costs. Compare hashrate, power consumption, energy efficiency (J/TH), purchase price, cooling system, noise level, manufacturer
              reputation, warranty support, and long-term maintenance costs.
            </p>
          </div>

          <Card className="p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <TrendingUp className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-semibold text-ink-950">Why Energy Efficiency Matters More Than Hashrate</h3>
            </div>
            <p className="mt-4 text-sm leading-6 text-ink-600 sm:text-base">
              Many beginners believe that higher hashrate automatically means higher profits. In reality, energy efficiency often has a greater
              impact on profitability. A miner producing slightly fewer terahashes but consuming significantly less electricity may generate
              better monthly profits than a faster machine with high power consumption.
            </p>
            <p className="mt-4 text-sm leading-6 text-ink-600 sm:text-base">
              When comparing ASIC miners, always evaluate watts per terahash (J/TH), daily electricity usage, cooling requirements, and
              long-term operating cost. Efficient mining hardware reduces electricity expenses and improves ROI over the life of the machine.
            </p>
          </Card>

          <div>
            <h2 className="text-xl font-semibold text-ink-950 sm:text-2xl">Best Features to Look for in a Profitable ASIC Miner</h2>
            <p className="mt-3 max-w-4xl text-sm leading-6 text-ink-600 sm:text-base">
              When selecting an ASIC miner, prioritize features that support long-term profitability:
            </p>
            <BenefitGrid items={PROFITABLE_FEATURES} />
          </div>
        </div>
      </Section>

      {/* Reduce electricity + cooling + monitoring */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-10 lg:gap-14">
          <div>
            <h2 className="text-xl font-semibold text-ink-950 sm:text-2xl">How to Reduce Mining Electricity Costs</h2>
            <p className="mt-3 max-w-4xl text-sm leading-6 text-ink-600 sm:text-base">
              Electricity is one of the largest expenses in cryptocurrency mining. Reducing power consumption can significantly increase your net
              profits. See our{" "}
              <Link href="/guides/mining-power-supply-guide" className="font-semibold text-brand-600 hover:text-brand-700">
                mining power supply guide
              </Link>{" "}
              for PSU efficiency tips.
            </p>
            <BenefitGrid items={REDUCE_ELECTRICITY} />
          </div>

          <div>
            <h2 className="text-xl font-semibold text-ink-950 sm:text-2xl">Improve Mining Efficiency with Proper Cooling</h2>
            <p className="mt-3 max-w-4xl text-sm leading-6 text-ink-600 sm:text-base">
              Efficient cooling helps maintain stable hashrates and prevents thermal throttling. Read our{" "}
              <Link href="/guides/asic-miner-cooling-guide" className="font-semibold text-brand-600 hover:text-brand-700">
                ASIC miner cooling guide
              </Link>{" "}
              and{" "}
              <Link href="/guides/mining-room-ventilation" className="font-semibold text-brand-600 hover:text-brand-700">
                mining room ventilation guide
              </Link>{" "}
              for detailed setup advice.
            </p>
            <BenefitGrid items={COOLING_TIPS} />
          </div>

          <div>
            <h2 className="text-xl font-semibold text-ink-950 sm:text-2xl">Monitor Your Mining Performance Regularly</h2>
            <p className="mt-3 max-w-4xl text-sm leading-6 text-ink-600 sm:text-base">
              Mining profitability should be reviewed on a regular basis. Track key performance indicators such as:
            </p>
            <BenefitGrid items={MONITOR_METRICS} />
          </div>
        </div>
      </Section>

      {/* Common mistakes cards */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Avoid pitfalls</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Common Mistakes That Reduce Mining Profitability</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          Many miners unknowingly reduce their profits by making avoidable mistakes.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROFIT_MISTAKES.map((mistake) => (
            <Card key={mistake.title} className="p-5 sm:p-6">
              <h3 className="text-base font-semibold text-ink-950">{mistake.title}</h3>
              <p className="mt-3 text-sm leading-6 text-ink-600">{mistake.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Long-term strategy + buying checklist */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-10 lg:gap-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Strategy</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Long-Term Mining Profit Strategy</h2>
            <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
              Successful cryptocurrency miners focus on long-term profitability rather than short-term market fluctuations. A sustainable mining
              strategy includes:
            </p>
            <BenefitGrid items={LONG_TERM_STRATEGY} />
          </div>

          <div id="buying-checklist">
            <Card className="p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <CheckCircle2 className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-semibold text-ink-950">Tips Before Buying an ASIC Miner</h3>
              </div>
              <p className="mt-4 text-sm leading-6 text-ink-600 sm:text-base">
                Before making a purchase, consider the following checklist. Making informed decisions today can improve mining performance and ROI
                for years to come.
              </p>
              <BenefitGrid items={BUY_CHECKLIST} />
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="/buy-asic-miners">Shop ASIC miners</Button>
                <Button href="/used-asic-miners" variant="secondary">Browse used miners</Button>
              </div>
            </Card>
          </div>
        </div>
      </Section>

      {/* Why choose */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Why us</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Why Choose CryptoMineHub?</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          CryptoMineHub is a trusted destination for cryptocurrency miners looking for reliable hardware, expert guidance, and long-term
          support. Powered by Rana Global Traders, we have over three years of experience in the cryptocurrency mining industry and have been
          actively involved in the buying, selling, and repair of ASIC miners since February 2025.
        </p>
        <p className="mt-4 text-base leading-7 text-ink-600">
          At CryptoMineHub, we don&apos;t just sell mining equipment—we help customers make informed investment decisions.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Card className="h-full p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-ink-950 sm:text-2xl">How Our Experts Help</h3>
            <p className="mt-3 text-base leading-6 text-ink-600">Our team assists with:</p>
            <BulletGrid items={WHY_CHOOSE} className="lg:grid-cols-2" />
          </Card>
          <Card className="h-full p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <h3 className="text-xl font-semibold text-ink-950 sm:text-2xl">Our Products &amp; Services</h3>
            </div>
            <BulletGrid items={CMH_PRODUCTS} className="lg:grid-cols-2" />
          </Card>
        </div>
      </Section>

      {/* FAQ */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">FAQ</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Frequently Asked Questions</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Find answers to common questions about ASIC miner profitability, ROI calculations, electricity costs, and choosing profitable
              mining hardware in India.
            </p>
            <ul className="mt-6 grid gap-2">
              {["Profitability in India", "ROI calculation", "Best miners", "Used miner value"].map((topic) => (
                <li key={topic} className="flex items-start gap-2 text-sm leading-6 text-ink-600">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/asic-miner-profitability">Profit calculator</Button>
              <Button href="/contact-us" variant="secondary">Contact experts</Button>
            </div>
          </div>
          <AsicMinerProfitabilityGuideFaq />
        </div>
      </Section>

      {/* CTA */}
      <Section className="border-t border-slate-200 bg-ink-950 py-14 text-white sm:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Final Thoughts</h2>
          <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
            Before investing in cryptocurrency mining equipment, understanding ASIC miner profitability is essential. By carefully evaluating
            hashrate, power consumption, electricity costs, mining difficulty, and return on investment, you can make smarter purchasing
            decisions and build a more sustainable mining operation.
          </p>
          <p className="mt-4 text-base leading-7 text-white/75">
            At CryptoMineHub, we are committed to helping miners across India succeed by providing genuine mining equipment, expert technical
            guidance, and reliable after-sales support. From selecting the right hardware to optimizing mining performance, we&apos;re here to
            support every stage of your cryptocurrency mining journey.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/buy-asic-miners">Explore ASIC miners</Button>
            <Button href="/contact-us" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
              Talk to our team
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
