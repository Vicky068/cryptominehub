import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  Cpu,
  DollarSign,
  LineChart,
  Plug,
  ShieldCheck,
  Thermometer,
  TrendingUp,
  Users,
  XCircle,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { RoiConsultationFaq } from "@/features/roi-consultation/roi-consultation-faq";
import { RoiConsultationForm } from "@/features/roi-consultation/roi-consultation-form";

function BulletGrid({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={className ?? "mt-4 grid gap-2 sm:grid-cols-2"}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-base leading-6 text-ink-600">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function ProblemGrid({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-base leading-6 text-ink-700"
        >
          <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

const ROI_QUESTIONS = [
  "Which ASIC miner offers the best value for my budget?",
  "How much electricity will my mining setup consume?",
  "How long could it take to recover my investment?",
  "Which miner provides the highest efficiency?",
  "Should I buy a new or used ASIC miner?",
  "Is it better to build a home mining setup or a commercial mining farm?",
  "What additional infrastructure will I need?",
] as const;

const ROI_FACTORS = [
  "ASIC Miner Purchase Price",
  "Bitcoin Mining Machine Performance",
  "Hashrate",
  "Power Consumption",
  "Electricity Cost",
  "Cooling Requirements",
  "Internet Connectivity",
  "Mining Pool Fees",
  "Equipment Maintenance",
  "Repair Costs",
  "Future Hardware Upgrades",
  "Cryptocurrency Market Conditions",
] as const;

const CONSULTATION_SERVICES = [
  {
    icon: Cpu,
    title: "ASIC Miner Selection",
    description:
      "Choosing the right ASIC miner is one of the most important decisions in cryptocurrency mining. Whether you're considering a Bitmain Antminer, WhatsMiner, AvalonMiner, Goldshell, or Jasminer, we help you select the most suitable option for your budget and mining goals.",
    items: [
      "Hashrate",
      "Power Efficiency (J/TH)",
      "Energy Consumption",
      "Purchase Cost",
      "Expected Performance",
      "Cooling Requirements",
      "Noise Levels",
      "Reliability",
      "Future Upgrade Potential",
    ],
    href: "/buy-asic-miners",
    linkLabel: "Browse ASIC miners",
  },
  {
    icon: LineChart,
    title: "Bitcoin Mining Machine Consultation",
    description:
      "Not every Bitcoin mining machine is ideal for every investor. Our recommendations focus on long-term value instead of short-term trends.",
    items: [
      "Initial Investment",
      "Monthly Operating Cost",
      "Energy Efficiency",
      "Hardware Reliability",
      "Expected Lifespan",
      "Ease of Maintenance",
      "Profitability Potential",
    ],
    href: "/asic-miner-profitability",
    linkLabel: "Profitability calculator",
  },
  {
    icon: Building2,
    title: "Mining Farm Investment Planning",
    description:
      "Planning a mining farm requires careful budgeting and infrastructure planning. Whether you're building a small home setup or a commercial mining farm, we help you understand the financial implications before you invest.",
    items: [
      "Initial Capital Investment",
      "Infrastructure Cost",
      "Electrical Setup",
      "Cooling System Planning",
      "Network Equipment",
      "Mining Rack Design",
      "Operating Expenses",
      "Future Expansion",
    ],
    href: "/mining/farm-planning",
    linkLabel: "Farm planning services",
  },
] as const;

const ROI_IMPACT_FACTORS = [
  {
    title: "ASIC Miner Efficiency",
    description:
      "Modern ASIC miners generate more hashrate while consuming less electricity. Choosing energy-efficient hardware can significantly improve profitability over the life of the machine.",
  },
  {
    title: "Electricity Cost",
    description:
      "Electricity is typically the largest recurring expense in cryptocurrency mining. We evaluate local electricity tariffs, estimated monthly consumption, cost per kilowatt-hour, and total operating expenses. Even small differences in electricity rates can have a significant impact on long-term ROI.",
  },
  {
    title: "Cooling Infrastructure",
    description:
      "ASIC miners generate continuous heat during operation. Without proper cooling, mining equipment may experience reduced performance, higher power consumption, increased hardware failures, and shorter equipment lifespan. Our consultation includes recommendations for efficient cooling and ventilation.",
  },
  {
    title: "Mining Hardware Quality",
    description:
      "We assess brand reputation, product reliability, spare parts availability, warranty support, serviceability, and long-term maintenance requirements. Investing in reliable hardware often results in lower operating costs and better overall performance.",
  },
  {
    title: "Cryptocurrency Market Conditions",
    description:
      "Mining profitability is also influenced by external factors, including cryptocurrency prices, network difficulty, and mining rewards. While these factors cannot be controlled, understanding their impact helps investors make realistic financial plans.",
  },
] as const;

const ANALYSIS_AREAS = [
  "Investment Budget",
  "Mining Objectives",
  "Preferred Cryptocurrency",
  "ASIC Miner Options",
  "Mining Farm Size",
  "Electricity Availability",
  "Monthly Operating Costs",
  "Cooling Requirements",
  "Infrastructure Readiness",
  "Future Expansion Plans",
  "Equipment Maintenance",
  "Profitability Expectations",
] as const;

const AUDIENCE_TYPES = [
  { title: "First-Time Crypto Miners", description: "Understand the mining process, investment requirements, and expected returns before purchasing equipment." },
  { title: "Individual Investors", description: "Receive expert guidance when choosing the right ASIC miner or Bitcoin mining machine." },
  { title: "Commercial Mining Businesses", description: "Plan infrastructure, equipment, and expansion strategies for larger mining operations." },
  { title: "Data Centers & Mining Facilities", description: "Optimize existing infrastructure, reduce operating costs, and improve overall mining efficiency." },
  { title: "Institutional Investors", description: "Evaluate large-scale mining opportunities with professional investment planning and technical consultation." },
] as const;

const FARM_ROI_ANALYSIS = [
  "Total Investment Cost",
  "Number of ASIC Miners",
  "Mining Hardware Selection",
  "Electrical Infrastructure",
  "Power Distribution",
  "Cooling & Ventilation",
  "Internet & Network Setup",
  "Mining Rack Requirements",
  "Operating Expenses",
  "Maintenance Budget",
  "Future Expansion Planning",
] as const;

const ELECTRICITY_ANALYSIS = [
  "Local Electricity Tariff",
  "Daily Power Consumption",
  "Monthly Electricity Cost",
  "Annual Operating Expense",
  "Energy Efficiency of Different ASIC Miners",
  "Power Distribution Requirements",
] as const;

const INFRASTRUCTURE_AREAS = [
  {
    icon: Plug,
    title: "Electrical Planning",
    description:
      "We review your electrical capacity and recommend appropriate wiring, circuit protection, and power distribution to support stable mining operations.",
  },
  {
    icon: Thermometer,
    title: "Cooling & Ventilation",
    description:
      "Proper cooling helps maintain optimal operating temperatures, reduce hardware stress, and extend the lifespan of your ASIC miners.",
  },
  {
    icon: Building2,
    title: "Mining Farm Layout",
    description:
      "We assist with equipment placement, airflow optimization, cable management, and space planning to create an efficient and scalable mining environment.",
  },
  {
    icon: Zap,
    title: "Network Planning",
    description:
      "Reliable internet connectivity is essential for uninterrupted mining. We provide recommendations for stable networking solutions and remote monitoring options.",
  },
] as const;

const COMMON_MISTAKES = [
  "Purchasing ASIC miners based only on price",
  "Ignoring electricity costs",
  "Choosing inefficient mining hardware",
  "Installing miners without proper cooling",
  "Overloading electrical circuits",
  "Delaying preventive maintenance",
  "Ignoring firmware updates",
  "Failing to calculate long-term operating expenses",
  "Purchasing counterfeit or unsupported mining equipment",
  "Expanding a mining farm without infrastructure planning",
] as const;

const LONG_TERM_STRATEGY = [
  "Hardware Upgrade Planning",
  "Mining Farm Expansion",
  "Equipment Replacement Strategy",
  "Infrastructure Scalability",
  "Maintenance Scheduling",
  "Power Optimization",
  "Risk Management",
  "Investment Diversification",
] as const;

const BENEFIT_AUDIENCES = [
  { title: "First-Time Miners", description: "If you're new to cryptocurrency mining, we'll help you understand the technology, estimate costs, and choose the right ASIC miner for your budget." },
  { title: "Individual Investors", description: "Planning to purchase a Bitcoin mining machine? We'll compare hardware options and explain the costs, efficiency, and expected return on your investment." },
  { title: "Mining Farm Owners", description: "Already operating a mining farm? We can identify opportunities to improve efficiency, reduce operating costs, and optimize your existing setup." },
  { title: "Businesses & Startups", description: "We support companies planning to invest in cryptocurrency mining with detailed infrastructure planning, ROI analysis, and equipment recommendations." },
  { title: "Institutional Investors", description: "For large-scale projects, we provide strategic guidance on mining farm design, hardware selection, operating expenses, and long-term scalability." },
] as const;

const TRUST_POINTS = [
  "Professional ROI Consultation",
  "Genuine ASIC Miners",
  "New & Used Bitcoin Mining Machines",
  "Complete Crypto Mining Hardware",
  "Mining Farm Planning & Design",
  "Power & Cooling Consultation",
  "ASIC Miner Repair Services",
  "Mining Hardware Diagnostics",
  "Pan-India Delivery",
  "Technical Support & After-Sales Assistance",
  "Transparent Recommendations",
  "Customized Solutions for Every Budget",
] as const;

const CONSULTATION_STEPS = [
  { step: "Step 1", title: "Requirement Analysis", description: "We begin by understanding your investment goals, budget, preferred cryptocurrency, and mining objectives." },
  { step: "Step 2", title: "Hardware Evaluation", description: "Our experts compare different ASIC miners and recommend the most suitable equipment based on efficiency, performance, and expected ROI." },
  { step: "Step 3", title: "Infrastructure Review", description: "We evaluate your electrical setup, cooling requirements, internet connectivity, and available space to ensure your mining environment is ready for deployment." },
  { step: "Step 4", title: "Cost & Profitability Assessment", description: "We estimate your investment costs, operating expenses, and expected profitability under different scenarios." },
  { step: "Step 5", title: "Personalized Recommendations", description: "Based on our analysis, we provide practical recommendations for hardware selection, infrastructure planning, and long-term optimization." },
  { step: "Step 6", title: "Ongoing Technical Support", description: "Our relationship doesn't end after the consultation. We continue to support you with hardware upgrades, maintenance guidance, repair services, and mining farm expansion." },
] as const;

const RESOURCE_LINKS = [
  { label: "Buy ASIC Miners in India", href: "/buy-asic-miners" },
  { label: "Used ASIC Miners", href: "/used-asic-miners" },
  { label: "Crypto Mining Hardware", href: "/mining-hardware-india" },
  { label: "Mining Farm Planning", href: "/mining/farm-planning" },
  { label: "ASIC Miner Profitability", href: "/asic-miner-profitability" },
  { label: "Mining Farm Cost Guide", href: "/guides/mining-farm-cost-india" },
  { label: "ASIC Miner Profitability Guide", href: "/guides/asic-miner-profitability-guide" },
  { label: "ASIC Miner Cooling Guide", href: "/guides/asic-miner-cooling-guide" },
  { label: "ASIC Miner Repair Service", href: "/asic-miner-repair-india" },
  { label: "Contact Us", href: "/contact" },
] as const;

export function RoiConsultationPage() {
  return (
    <div className="min-h-screen bg-slate-50/50">
      <section className="relative overflow-hidden border-b border-slate-200 bg-ink-950">
        <div className="absolute inset-0">
          <Image
            src="/images/site/hero.png"
            alt="Cryptocurrency mining ROI consultation with ASIC miners, Bitcoin mining machines, profitability analysis, mining farm planning, and investment strategy in India"
            fill
            className="object-cover opacity-30"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/95 to-ink-950/75" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-300">ROI Consultation Services</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Maximize Your Cryptocurrency Mining Investment with Professional ROI Consultation
          </h1>
          <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
            Investing in cryptocurrency mining can be highly rewarding when backed by careful planning and informed decision-making.
            Understanding your Return on Investment (ROI) is essential before making a financial commitment.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#consultation">Book ROI consultation</Button>
            <Button href="/asic-miner-profitability" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
              Profitability calculator
            </Button>
          </div>
        </div>
      </section>

      <Section className="border-b border-slate-200/80 bg-white py-10 sm:py-12 lg:py-14">
        <p className="text-base leading-7 text-ink-600">
          At CryptoMineHub, we provide professional ROI Consultation Services designed to help individuals, businesses, and mining
          investors evaluate the profitability of their cryptocurrency mining projects. Our consultation is based on practical experience,
          industry knowledge, and technical analysis, helping you choose the right mining hardware while understanding the costs, risks,
          and potential returns involved.
        </p>
        <p className="mt-4 text-base leading-7 text-ink-600">
          Instead of relying on generic online calculators, our experts assess your specific requirements—including your investment budget,
          electricity costs, mining objectives, infrastructure, and hardware preferences—to provide personalized recommendations. Our goal
          is to help you build a mining operation that is efficient, scalable, and financially sustainable.
        </p>
        <p className="mt-4 text-base leading-7 text-ink-600">
          Whether you&apos;re planning to buy a Bitcoin mining machine, invest in ASIC miners, or establish a commercial crypto mining farm,
          CryptoMineHub is your trusted partner for strategic investment planning.
        </p>
      </Section>

      <Section className="border-b border-slate-200/80 bg-slate-50/70 py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Before you buy</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Why ROI Matters Before Buying an ASIC Miner</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          Many investors purchase mining equipment based only on its hashrate or price. However, successful cryptocurrency mining depends
          on much more than owning a powerful machine. A profitable mining operation requires balancing equipment costs, electricity
          consumption, cooling infrastructure, maintenance, mining difficulty, and long-term operational efficiency.
        </p>
        <p className="mt-4 text-base font-semibold text-ink-950">A proper ROI consultation helps answer important questions such as:</p>
        <BulletGrid items={ROI_QUESTIONS} className="mt-4 grid gap-2 sm:grid-cols-2" />
        <p className="mt-6 text-base leading-7 text-ink-600">
          By answering these questions before purchasing mining equipment, you can reduce unnecessary expenses and make better investment
          decisions.
        </p>
      </Section>

      <Section className="border-b border-slate-200/80 bg-white py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Understanding ROI</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">What Is Cryptocurrency Mining ROI?</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          Return on Investment (ROI) is the estimated time required for your cryptocurrency mining profits to recover your total
          investment. Your total investment includes much more than the purchase price of an ASIC miner. It also includes setup costs,
          infrastructure, operating expenses, and ongoing maintenance.
        </p>
        <p className="mt-4 text-base leading-7 text-ink-600">A realistic ROI calculation considers multiple factors, including:</p>
        <BulletGrid items={ROI_FACTORS} className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3" />
        <p className="mt-6 text-base leading-7 text-ink-600">
          Since cryptocurrency prices and mining difficulty change over time, ROI should be viewed as an estimate rather than a guaranteed
          outcome. Our consultation helps you understand different scenarios so you can make informed decisions.
        </p>
      </Section>

      <Section className="border-b border-slate-200/80 bg-slate-50/70 py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Services</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Our ROI Consultation Services</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          CryptoMineHub provides personalized consultation based on your mining objectives rather than offering one-size-fits-all
          recommendations.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CONSULTATION_SERVICES.map((service) => (
            <Card key={service.title} className="flex h-full flex-col p-6 sm:p-8">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <service.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-xl font-semibold text-ink-950">{service.title}</h3>
              <p className="mt-3 text-base leading-7 text-ink-600">{service.description}</p>
              <BulletGrid items={service.items} className="mt-4 grid gap-2" />
              <Link href={service.href} className="mt-4 text-sm font-semibold text-brand-600 hover:underline">
                {service.linkLabel} →
              </Link>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="border-b border-slate-200/80 bg-white py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Profitability factors</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Factors That Affect Mining ROI</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          Every mining project is unique. Multiple variables influence profitability, making it important to evaluate each one carefully.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {ROI_IMPACT_FACTORS.map((factor, index) => (
            <Card key={factor.title} className="p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Factor {index + 1}</p>
              <h3 className="mt-2 text-lg font-semibold text-ink-950">{factor.title}</h3>
              <p className="mt-3 text-base leading-7 text-ink-600">{factor.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="border-b border-slate-200/80 bg-slate-50/70 py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Our analysis</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">What We Analyze During Your Consultation</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          Our ROI consultation is based on a comprehensive review of your mining project. By combining these factors, we provide
          practical recommendations that align with your goals rather than generic profitability estimates.
        </p>
        <BulletGrid items={ANALYSIS_AREAS} className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3" />
      </Section>

      <Section className="border-b border-slate-200/80 bg-white py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Who it's for</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Who Should Book an ROI Consultation?</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {AUDIENCE_TYPES.map((audience) => (
            <Card key={audience.title} className="p-6">
              <Users className="h-5 w-5 text-brand-600" />
              <h3 className="mt-3 text-lg font-semibold text-ink-950">{audience.title}</h3>
              <p className="mt-2 text-base leading-7 text-ink-600">{audience.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="border-b border-slate-200/80 bg-slate-50/70 py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Farm ROI</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Mining Farm ROI Analysis</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          If you&apos;re planning to operate multiple ASIC miners, calculating the profitability of the entire mining farm is more important
          than evaluating each machine individually. A complete mining farm ROI analysis considers both your initial investment and ongoing
          operational expenses.
        </p>
        <Card className="mt-8 p-6 sm:p-8">
          <p className="text-base leading-7 text-ink-600">Our mining farm ROI analysis includes:</p>
          <BulletGrid items={FARM_ROI_ANALYSIS} className="mt-4 grid gap-2 sm:grid-cols-2" />
          <p className="mt-6 text-base leading-7 text-ink-600">
            This detailed approach provides a realistic picture of your expected investment and helps you make informed business decisions.
          </p>
        </Card>
      </Section>

      <Section className="border-b border-slate-200/80 bg-white py-12 sm:py-16 lg:py-20">
        <Card className="p-6 sm:p-8">
          <DollarSign className="h-6 w-6 text-brand-600" />
          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-ink-950">Electricity Cost Analysis</h2>
          <p className="mt-4 text-base leading-7 text-ink-600">
            Electricity is one of the largest recurring expenses in cryptocurrency mining. Even highly efficient ASIC miners consume
            significant power while operating continuously. During our consultation, we analyze:
          </p>
          <BulletGrid items={ELECTRICITY_ANALYSIS} className="mt-4 grid gap-2 sm:grid-cols-2" />
          <p className="mt-4 text-base leading-7 text-ink-600">
            We also recommend energy-efficient mining hardware that can help reduce long-term operating costs and improve overall
            profitability.
          </p>
        </Card>

        <Card className="mt-6 p-6 sm:p-8">
          <TrendingUp className="h-6 w-6 text-brand-600" />
          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-ink-950">Infrastructure Planning for Better ROI</h2>
          <p className="mt-4 text-base leading-7 text-ink-600">
            Many investors focus only on purchasing mining hardware and underestimate the importance of infrastructure. A poorly planned
            setup can increase electricity consumption, reduce mining performance, and lead to unnecessary maintenance expenses.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {INFRASTRUCTURE_AREAS.map((area) => (
              <div key={area.title} className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                <div className="flex items-start gap-3">
                  <area.icon className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                  <div>
                    <h3 className="font-semibold text-ink-950">{area.title}</h3>
                    <p className="mt-1 text-base leading-7 text-ink-600">{area.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </Section>

      <Section className="border-b border-slate-200/80 bg-slate-50/70 py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Avoid mistakes</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Common Mistakes That Reduce Mining ROI</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          Many first-time investors unknowingly reduce their profitability by making avoidable mistakes. Our consultation helps you
          identify and prevent these issues before they impact your investment.
        </p>
        <ProblemGrid items={COMMON_MISTAKES} />
        <p className="mt-6 text-base leading-7 text-ink-600">
          Avoiding these mistakes can significantly improve the long-term performance of your mining operation.
        </p>
      </Section>

      <Section className="border-b border-slate-200/80 bg-white py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Long-term strategy</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Long-Term Mining Investment Strategy</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          Cryptocurrency mining should be viewed as a long-term investment rather than a short-term opportunity. During our consultation,
          we discuss:
        </p>
        <BulletGrid items={LONG_TERM_STRATEGY} className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-4" />
        <p className="mt-6 text-base leading-7 text-ink-600">
          A long-term strategy helps you adapt to changing market conditions while maximizing the value of your mining equipment.
        </p>
      </Section>

      <Section className="border-b border-slate-200/80 bg-slate-50/70 py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Clients</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Who Can Benefit from Our ROI Consultation?</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {BENEFIT_AUDIENCES.map((audience) => (
            <Card key={audience.title} className="p-6 sm:p-8">
              <h3 className="text-lg font-semibold text-ink-950">{audience.title}</h3>
              <p className="mt-3 text-base leading-7 text-ink-600">{audience.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="border-b border-slate-200/80 bg-white py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Why us</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Why Choose CryptoMineHub?</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          CryptoMineHub is powered by Rana Global Traders and has years of experience supporting cryptocurrency miners across India. We
          don&apos;t just sell mining equipment—we provide complete mining solutions backed by technical expertise and practical industry
          knowledge.
        </p>
        <p className="mt-4 text-base font-semibold text-ink-950">What Sets Us Apart?</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_POINTS.map((point) => (
            <div
              key={point}
              className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-base leading-6 text-ink-700"
            >
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
              <span>{point}</span>
            </div>
          ))}
        </div>
        <p className="mt-6 text-base leading-7 text-ink-600">
          Our goal is to help every customer make informed investment decisions and build a mining operation that is reliable, efficient,
          and profitable.
        </p>
      </Section>

      <Section className="border-b border-slate-200/80 bg-slate-50/70 py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Process</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Our ROI Consultation Process</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          We follow a structured consultation process to ensure every recommendation is tailored to your specific requirements.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CONSULTATION_STEPS.map((step) => (
            <Card key={step.title} className="p-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">{step.step}</p>
              <h3 className="mt-2 text-lg font-semibold text-ink-950">{step.title}</h3>
              <p className="mt-3 text-base leading-7 text-ink-600">{step.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="border-b border-slate-200/80 bg-white py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">FAQ</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Frequently Asked Questions</h2>
        <div className="mt-8">
          <RoiConsultationFaq />
        </div>
      </Section>

      <Section className="border-b border-slate-200/80 bg-slate-50/70 py-12 sm:py-16 lg:py-20">
        <Card className="border-slate-200 bg-white p-6 sm:p-8 lg:p-10">
          <h2 className="text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Ready to Plan Your Mining Investment?</h2>
          <p className="mt-4 text-base leading-7 text-ink-600">
            Every successful cryptocurrency mining business starts with informed planning. Before purchasing an ASIC miner, investing in
            a Bitcoin mining machine, or building a crypto mining farm, let our experts help you evaluate the financial and technical
            aspects of your project.
          </p>
          <p className="mt-4 text-base leading-7 text-ink-600">
            At CryptoMineHub, we are committed to helping miners across India make smarter investment decisions through professional ROI
            consultation, genuine mining hardware, and reliable technical support.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#consultation">Book ROI consultation</Button>
            <Button href="/contact" variant="secondary">
              Contact us
            </Button>
          </div>
        </Card>

        <div className="mt-10">
          <h3 className="text-lg font-semibold text-ink-950">Related resources</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {RESOURCE_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-base font-medium text-brand-600 transition hover:border-brand-200 hover:bg-brand-50/40"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Section>

      <div id="consultation">
        <Section className="bg-white py-12 sm:py-16 lg:py-20">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Consultation</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Schedule Your ROI Consultation</h2>
          <p className="mt-4 text-base leading-7 text-ink-600">
            Share your investment budget, electricity rate, and mining goals. Our experts will provide personalized profitability analysis
            and hardware recommendations.
          </p>
          <div className="mt-8">
            <RoiConsultationForm />
          </div>
        </Section>
      </div>
    </div>
  );
}
