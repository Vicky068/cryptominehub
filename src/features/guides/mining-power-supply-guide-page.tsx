import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  Plug,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { MiningPowerSupplyGuideFaq } from "@/features/guides/mining-power-supply-guide-faq";
import { GuideBackLink } from "@/features/guides/guide-back-link";
import { GuideDarkBulletGrid, GuideDarkSection, guideDarkSecondaryButtonClass } from "@/features/guides/guide-dark-section";
import { ABOUT_IMAGES } from "@/features/about/about-ui";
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

const PSU_COMPONENTS = ["Hash Boards", "Control Board", "Cooling Fans", "Processing Chips"] as const;

const PSU_BENEFITS = [
  "Deliver stable power",
  "Prevent voltage fluctuations",
  "Improve mining efficiency",
  "Protect hardware components",
  "Reduce unexpected shutdowns",
  "Extend equipment lifespan",
  "Lower maintenance costs",
] as const;

const PSU_TASKS = [
  "Converts AC power into DC power.",
  "Regulates voltage for stable operation.",
  "Supplies consistent power to all mining components.",
] as const;

const MANUFACTURER_PSU_BENEFITS = [
  "Optimized compatibility",
  "Stable performance",
  "Better efficiency",
  "Simplified installation",
] as const;

const UNIVERSAL_PSU_CHECKS = [
  "Output wattage",
  "Voltage compatibility",
  "Connector type",
  "Safety certifications",
  "Efficiency rating",
] as const;

const POWER_FACTORS = [
  "Machine Model",
  "Hashrate",
  "Mining Algorithm",
  "PSU Efficiency",
  "Cooling System",
  "Ambient Temperature",
] as const;

const POOR_PSU_SIGNS = [
  "Frequent miner restarts",
  "Unexpected shutdowns",
  "Power fluctuations",
  "Overheating PSU",
  "Burning smell",
  "Fan failure",
  "Reduced hashrate",
  "Hardware errors",
] as const;

const PSU_MISTAKES = [
  "Buying the cheapest PSU available.",
  "Ignoring wattage requirements.",
  "Using incompatible connectors.",
  "Choosing low-efficiency models.",
  "Overloading the PSU.",
  "Ignoring manufacturer recommendations.",
  "Purchasing from unverified sellers.",
] as const;

const QUALITY_PSU_BENEFITS = [
  "Stable mining performance",
  "Better energy efficiency",
  "Improved hardware protection",
  "Longer equipment lifespan",
  "Lower maintenance costs",
  "Increased mining profitability",
  "Reduced downtime",
] as const;

const CONSUMPTION_FACTORS = [
  "ASIC Miner Model",
  "Hashrate",
  "PSU Efficiency",
  "Cooling System",
  "Ambient Temperature",
  "Number of Miners",
] as const;

const SPEC_CHECKS = [
  "Power Consumption (Watts)",
  "Operating Voltage",
  "Recommended PSU",
  "Power Connector Type",
] as const;

const POWER_CALCULATION_ITEMS = [
  "ASIC Miners",
  "Cooling Fans",
  "Exhaust Systems",
  "Network Equipment",
  "Routers",
  "Air Conditioning (if used)",
  "Lighting",
  "Monitoring Systems",
] as const;

const PSU_CAPACITY_BENEFITS = [
  "Stable voltage output",
  "Better efficiency",
  "Lower operating temperatures",
  "Improved reliability",
  "Longer lifespan",
] as const;

const SINGLE_PSU = {
  suitable: ["Home mining", "One ASIC miner", "Small mining rooms"],
  advantages: ["Simple installation", "Lower cost", "Easy maintenance"],
} as const;

const MULTIPLE_PSU = {
  recommended: ["Multiple ASIC miners", "Commercial mining farms", "Large-scale operations"],
  benefits: ["Better load distribution", "Easier expansion", "Improved redundancy", "Greater operational flexibility"],
} as const;

const VOLTAGE_CHECKS = ["Input Voltage", "Power Rating", "Plug Type", "Electrical Compatibility"] as const;

const HOME_ELECTRICAL = [
  "Dedicated electrical outlet",
  "Quality surge protector",
  "Reliable PSU",
  "Proper ventilation",
  "Stable internet connection",
] as const;

const COMMERCIAL_ELECTRICAL = [
  "Dedicated electrical panels",
  "Multiple power circuits",
  "Industrial-grade wiring",
  "Backup power solutions",
  "Circuit monitoring",
  "Professional electrical installation",
] as const;

const COST_REDUCTION_TIPS = [
  "Choosing energy-efficient ASIC miners",
  "Using high-efficiency PSUs",
  "Improving room ventilation",
  "Keeping equipment clean",
  "Monitoring power consumption regularly",
  "Replacing ageing or inefficient hardware",
  "Maintaining stable operating temperatures",
] as const;

const SAFETY_TIPS = [
  "Use high-quality electrical cables.",
  "Install proper circuit breakers.",
  "Avoid overloaded extension boards.",
  "Ensure proper grounding.",
  "Keep power cables organized.",
  "Regularly inspect electrical connections.",
  "Replace damaged power cords immediately.",
  "Keep mining equipment away from water and moisture.",
] as const;

const REPLACEMENT_SIGNS = [
  "Frequent miner shutdowns",
  "Unstable hashrate",
  "Power fluctuations",
  "Overheating PSU",
  "Fan failure",
  "Burning smell",
  "Unexpected restarts",
  "Reduced mining performance",
] as const;

const ROI_BENEFITS = [
  "Deliver stable power",
  "Improve mining efficiency",
  "Reduce electricity waste",
  "Protect expensive hardware",
  "Lower maintenance costs",
  "Increase equipment lifespan",
  "Improve Return on Investment (ROI)",
] as const;

const CMH_SOLUTIONS = [
  "New ASIC Miners",
  "Used ASIC Miners",
  "Crypto Mining Hardware",
  "Mining Power Supplies",
  "Mining Accessories",
  "Cooling Solutions",
  "ASIC Miner Repair Services",
  "Technical Consultation",
  "Pan-India Delivery",
] as const;

const EFFICIENCY_BENEFITS = [
  "Less electricity waste",
  "Lower heat generation",
  "Reduced cooling requirements",
  "Lower operating costs",
  "Better long-term profitability",
] as const;

const EFFICIENCY_RATINGS = [
  { rating: "Bronze", efficiency: "~82–85%" },
  { rating: "Silver", efficiency: "~85–88%" },
  { rating: "Gold", efficiency: "~87–90%" },
  { rating: "Platinum", efficiency: "~89–92%" },
  { rating: "Titanium", efficiency: "~90–94%+" },
] as const;

const HIGH_EFFICIENCY_BENEFITS = [
  "Lower monthly electricity bills",
  "Reduced heat output",
  "Better cooling performance",
  "Less stress on electrical components",
  "Improved PSU lifespan",
  "Higher mining ROI",
] as const;

const HEAT_EFFECTS = [
  "Voltage instability",
  "Fan failure",
  "Reduced efficiency",
  "Unexpected shutdowns",
  "Component degradation",
  "Shortened PSU lifespan",
] as const;

const OVERHEATING_SIGNS = [
  "Extremely hot PSU casing",
  "Loud or irregular fan noise",
  "Burning smell",
  "Sudden miner restarts",
  "Power fluctuations",
  "Reduced hashrate",
  "Frequent shutdowns",
] as const;

const VOLTAGE_SOLUTIONS = ["Voltage stabilizers", "Surge protectors", "Quality circuit protection"] as const;

const CONNECTOR_CHECKS = ["Heat marks", "Discoloration", "Melting", "Burning smell"] as const;

const BACKUP_SOLUTIONS = [
  "UPS (Uninterruptible Power Supply)",
  "Inverter Systems",
  "Generator Backup",
  "Automatic Transfer Switches (ATS)",
] as const;

const OPTIMIZATION_STRATEGIES = [
  "Using high-efficiency PSUs",
  "Improving ventilation",
  "Reducing cable resistance",
  "Balancing loads across circuits",
  "Monitoring power consumption",
  "Replacing inefficient hardware",
  "Maintaining stable room temperatures",
] as const;

const REPLACE_WHEN = [
  "Repeated shutdowns",
  "Unstable voltage",
  "Fan failure",
  "Visible damage",
  "Burnt connectors",
  "Significant efficiency loss",
  "Persistent power-related errors",
] as const;

const DIAGNOSTIC_CHECKS = [
  "Voltage instability",
  "Failing capacitors",
  "Overheating components",
  "Connector damage",
  "Load imbalance",
  "Hidden electrical faults",
] as const;

const REPAIR_SERVICES = [
  "ASIC Miner Consultation",
  "Mining Power Supply Selection",
  "Electrical Load Planning",
  "PSU Diagnostics",
  "ASIC Miner Repair Services",
  "Hash Board Repair",
  "Control Board Repair",
  "Cooling Solutions",
  "Mining Accessories",
  "Pan-India Delivery",
] as const;

const ROI_IMPROVEMENTS = [
  "Reducing electricity waste",
  "Lowering cooling costs",
  "Preventing hardware damage",
  "Minimizing downtime",
  "Extending equipment lifespan",
  "Maintaining stable hashrates",
  "Reducing repair expenses",
] as const;

const HOME_POWER_SETUP = [
  "Dedicated electrical circuit",
  "High-quality mining PSU",
  "Surge protector",
  "Proper grounding",
  "Stable internet connection",
  "Good ventilation",
  "Temperature monitoring",
] as const;

const SMALL_FARM_POWER = [
  "Multiple dedicated circuits",
  "High-capacity PSUs",
  "Industrial-grade wiring",
  "Better cable management",
  "Electrical load balancing",
  "Backup power planning",
] as const;

const COMMERCIAL_FARM_POWER = [
  "Dedicated distribution panels",
  "Three-phase electrical supply (where applicable)",
  "Industrial power supplies",
  "Backup generators",
  "UPS systems",
  "Automatic transfer switches (ATS)",
  "Real-time power monitoring",
  "Professional electrical installation",
] as const;

const WHY_CHOOSE = [
  "Genuine New ASIC Miners",
  "Used ASIC Miners",
  "Bitcoin Mining Machines",
  "Crypto Mining Hardware",
  "High-Quality Mining Power Supplies",
  "Mining Accessories & Spare Parts",
  "ASIC Miner Repair Services",
  "Technical Consultation",
  "Pan-India Delivery",
] as const;

const MAINTENANCE_SCHEDULE = [
  { period: "Weekly", items: ["Check PSU fan operation", "Inspect power cables", "Ensure airflow is unobstructed", "Listen for unusual noises"] },
  { period: "Monthly", items: ["Remove dust from the PSU", "Clean air vents", "Inspect connectors for discoloration", "Check cable tightness"] },
  { period: "Every 3–6 Months", items: ["Perform a deeper inspection", "Test PSU stability under load", "Verify voltage output", "Replace worn or damaged cables", "Schedule professional servicing if needed"] },
] as const;

export function MiningPowerSupplyGuidePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-ink-950">
        <div className="absolute inset-0">
          <Image
            src="/images/site/hero.png"
            alt="Mining power supply guide showing ASIC miner PSU, Bitcoin mining machine power setup, electrical wiring, and crypto mining hardware"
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
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-300">Power supply guide</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Mining Power Supply Guide: Choosing the Right Power Supply for ASIC Miners
              </h1>
              <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
                Learn how to choose the best power supply for ASIC miners, understand electricity requirements, calculate power consumption,
                and build a reliable cryptocurrency mining setup.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="#choose-psu">Choose your PSU</Button>
                <Button href="/mining/hardware" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
                  Mining hardware
                </Button>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
              <Image
                src="/images/site/hero.png"
                alt="Mining power supply guide showing ASIC miner PSU, Bitcoin mining machine power setup, electrical wiring, and crypto mining hardware"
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
            One of the most important components of any cryptocurrency mining setup is the power supply unit (PSU). While miners often focus
            on choosing the best ASIC miner or Bitcoin mining machine, the power supply is equally critical for ensuring stable performance,
            protecting expensive hardware, and maximizing mining profitability.
          </p>
          <p>
            At CryptoMineHub, powered by Rana Global Traders, we have over three years of experience in cryptocurrency mining and have been
            actively involved in the buying, selling, and repair of ASIC miners since February 2025. In this guide, we&apos;ll explain
            everything you need to know about mining power supplies, electricity requirements, and how to select the right PSU for your
            mining operation.
          </p>
        </div>
      </Section>

      {/* What is PSU */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Fundamentals</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">What Is a Mining Power Supply?</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              A mining power supply, commonly called a PSU (Power Supply Unit), converts electricity from your wall outlet into the stable DC
              power required by an ASIC miner. Every Bitcoin mining machine depends on a reliable PSU to deliver consistent voltage and
              current to critical components.
            </p>
            <BulletGrid items={PSU_COMPONENTS} />
            <p className="mt-4 text-base leading-7 text-ink-600">
              Without a stable power supply, even the most advanced ASIC miner cannot perform reliably.
            </p>
          </div>
          <Card className="p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <Zap className="h-5 w-5" />
              </span>
              <h2 className="text-xl font-semibold text-ink-950">Why Is the Power Supply Important?</h2>
            </div>
            <p className="mt-4 text-sm leading-6 text-ink-600">
              The PSU directly affects the stability, safety, and efficiency of your mining equipment. A quality ASIC miner power supply helps:
            </p>
            <BulletGrid items={PSU_BENEFITS} />
          </Card>
        </div>
      </Section>

      {/* How PSU works */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">How it works</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">How Does a PSU Work?</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          The electricity supplied to your home or mining facility is alternating current (AC). However, ASIC miners operate using direct
          current (DC). The PSU performs three important tasks:
        </p>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          A well-designed PSU maintains stable voltage even when your miner operates under heavy load.
        </p>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PSU_TASKS.map((task, index) => (
            <li key={task}>
              <Card className="h-full p-5 sm:p-6">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-50 text-sm font-bold text-brand-600">{index + 1}</span>
                <p className="mt-4 text-sm leading-6 text-ink-600 sm:text-base">{task}</p>
              </Card>
            </li>
          ))}
        </ol>
      </Section>

      {/* PSU types */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">PSU types</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Types of Mining Power Supplies</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          There are several types of power supplies used in cryptocurrency mining. Choosing the right type depends on your miner model,
          setup size, and compatibility requirements.
        </p>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Manufacturer-Specific PSUs</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">
              Many leading manufacturers produce dedicated PSUs designed specifically for their ASIC miners. These power supplies offer:
            </p>
            <BulletGrid items={MANUFACTURER_PSU_BENEFITS} />
          </Card>
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Universal Mining PSUs</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">
              Some miners use compatible third-party power supplies that meet the required voltage and power specifications. Before
              purchasing a universal PSU, always verify:
            </p>
            <BulletGrid items={UNIVERSAL_PSU_CHECKS} />
            <p className="mt-4 text-sm leading-6 text-ink-600">Using an incompatible PSU can damage your mining equipment.</p>
          </Card>
        </div>
      </Section>

      {/* Power consumption + wattage */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink-950">How Much Power Does an ASIC Miner Use?</h2>
            <p className="mt-3 text-sm leading-6 text-ink-600">Factors affecting power usage include:</p>
            <BulletGrid items={POWER_FACTORS} />
            <p className="mt-4 text-sm leading-6 text-ink-600">
              Higher-performance miners generally consume more electricity, making power efficiency an important consideration when comparing
              mining hardware.
            </p>
          </Card>
          <Card className="p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink-950">Understanding PSU Wattage</h2>
            <p className="mt-3 text-sm leading-6 text-ink-600">When selecting a PSU:</p>
            <ul className="mt-4 grid gap-2">
              {[
                "Choose one that comfortably supports your miner's power requirements.",
                "Avoid operating continuously at maximum capacity.",
                "Allow some additional headroom for stable operation.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm leading-6 text-ink-600">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-6 text-ink-600">
              A properly sized PSU reduces stress on electrical components and improves long-term reliability.
            </p>
          </Card>
        </div>
        <Card className="mt-8 p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-ink-950">Why PSU Efficiency Matters</h2>
          <p className="mt-3 text-sm leading-6 text-ink-600">A more efficient PSU:</p>
          <BulletGrid items={["Wastes less electricity", "Produces less heat", "Improves overall mining efficiency", "Reduces operating costs", "Increases hardware reliability"]} />
          <p className="mt-4 text-sm leading-6 text-ink-600">
            Although high-efficiency power supplies may have a higher purchase price, they often provide better long-term value by reducing
            electricity waste.
          </p>
        </Card>
      </Section>

      {/* Warning signs + mistakes */}
      <Section className="py-10 sm:py-12 lg:py-14" eyebrow="Avoid problems" title="Signs of a Poor Power Supply &amp; Common Mistakes">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Signs of a Poor Power Supply</h3>
            <BulletGrid items={POOR_PSU_SIGNS} />
            <p className="mt-4 text-sm leading-6 text-ink-600">
              If you experience these symptoms, inspect your PSU immediately or seek professional assistance.
            </p>
          </Card>
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Common Mistakes When Choosing a PSU</h3>
            <BulletGrid items={PSU_MISTAKES} />
            <p className="mt-4 text-sm leading-6 text-ink-600">
              Investing in a quality PSU protects your ASIC miner and helps avoid unnecessary repair costs.
            </p>
          </Card>
        </div>
        <div className="mt-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Long-term value</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Benefits of a High-Quality Mining Power Supply</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {QUALITY_PSU_BENEFITS.map((benefit) => (
              <div key={benefit} className="flex items-start gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-ink-700">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Power planning */}
      <div id="choose-psu">
        <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Electrical planning</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
            Power Consumption, Electrical Planning &amp; Choosing the Right PSU
          </h2>
          <p className="mt-4 text-base leading-7 text-ink-600">
            Selecting the right mining power supply is more than matching a PSU to your ASIC miner. You also need to understand electricity
            consumption, power capacity, circuit requirements, and future expansion.
          </p>

          <div className="mt-10 grid gap-6">
            <Card className="p-6 sm:p-8">
              <h3 className="text-xl font-semibold text-ink-950 sm:text-2xl">Understanding ASIC Miner Power Consumption</h3>
              <p className="mt-3 text-base leading-6 text-ink-600">The total power consumption depends on:</p>
              <BulletGrid items={CONSUMPTION_FACTORS} className="lg:grid-cols-3" />
              <p className="mt-6 text-base font-semibold text-ink-950">Before buying any ASIC miner in India, always check:</p>
              <BulletGrid items={SPEC_CHECKS} className="lg:grid-cols-4" />
            </Card>
            <Card className="p-6 sm:p-8">
              <h3 className="text-xl font-semibold text-ink-950 sm:text-2xl">How to Calculate Your Mining Power Requirements</h3>
              <p className="mt-3 text-base leading-6 text-ink-600">Include the power consumption of:</p>
              <BulletGrid items={POWER_CALCULATION_ITEMS} className="lg:grid-cols-4" />
              <p className="mt-6 text-base leading-6 text-ink-600">
                It&apos;s also recommended to leave additional capacity for future expansion rather than running your electrical system at
                maximum load continuously.
              </p>
            </Card>
          </div>

          <Card className="mt-6 p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-ink-950 sm:text-2xl">Choosing the Right PSU Capacity</h3>
            <p className="mt-3 text-base leading-6 text-ink-600">
              A common mistake among new miners is selecting a PSU that only matches the miner&apos;s exact power requirement. Instead, choose
              a PSU that provides sufficient headroom for stable operation.
            </p>
            <BulletGrid items={PSU_CAPACITY_BENEFITS} className="lg:grid-cols-3" />
          </Card>
        </Section>
      </div>

      {/* Single vs multiple PSU */}
      <Section className="py-10 sm:py-12 lg:py-14" eyebrow="Configuration" title="Single PSU vs Multiple Power Supplies">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Single PSU Setup</h3>
            <p className="mt-3 text-sm font-semibold text-ink-950">Suitable for:</p>
            <BulletGrid items={SINGLE_PSU.suitable} />
            <p className="mt-4 text-sm font-semibold text-ink-950">Advantages:</p>
            <BulletGrid items={SINGLE_PSU.advantages} />
          </Card>
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Multiple PSU Setup</h3>
            <p className="mt-3 text-sm font-semibold text-ink-950">Recommended for:</p>
            <BulletGrid items={MULTIPLE_PSU.recommended} />
            <p className="mt-4 text-sm font-semibold text-ink-950">Benefits include:</p>
            <BulletGrid items={MULTIPLE_PSU.benefits} />
          </Card>
        </div>
      </Section>

      {/* Voltage + electrical setup */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <Card className="mb-8 p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-ink-950">Voltage Requirements for ASIC Miners</h2>
          <p className="mt-3 text-sm leading-6 text-ink-600">Before connecting your miner, verify:</p>
          <BulletGrid items={VOLTAGE_CHECKS} />
          <p className="mt-4 text-sm leading-6 text-ink-600">
            Using an incorrect voltage can damage your Bitcoin mining machine, reduce performance, or void the manufacturer&apos;s warranty.
          </p>
        </Card>

        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">By operation size</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Home Mining vs Commercial Mining Electrical Setup</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Home Mining Setup</h3>
            <BulletGrid items={HOME_ELECTRICAL} />
            <p className="mt-4 text-sm leading-6 text-ink-600">Avoid sharing the same circuit with high-power household appliances.</p>
          </Card>
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Commercial Mining Farm</h3>
            <BulletGrid items={COMMERCIAL_ELECTRICAL} />
            <p className="mt-4 text-sm leading-6 text-ink-600">Proper electrical planning improves safety and supports future expansion.</p>
          </Card>
        </div>
      </Section>

      {/* Costs + safety */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink-950">Reducing Electricity Costs</h2>
            <p className="mt-3 text-sm leading-6 text-ink-600">You can improve efficiency by:</p>
            <BulletGrid items={COST_REDUCTION_TIPS} />
          </Card>
          <Card className="p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <h2 className="text-xl font-semibold text-ink-950">Electrical Safety Tips</h2>
            </div>
            <BulletGrid items={SAFETY_TIPS} />
          </Card>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink-950">Signs Your PSU Needs Replacement</h2>
            <BulletGrid items={REPLACEMENT_SIGNS} />
          </Card>
          <Card className="p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink-950">Why Quality Power Supplies Improve Mining Profitability</h2>
            <BulletGrid items={ROI_BENEFITS} />
          </Card>
        </div>
      </Section>

      {/* CMH solutions */}
      <GuideDarkSection className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-400">Expert support</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">CryptoMineHub&apos;s Mining Power Solutions</h2>
            <p className="mt-4 text-base leading-7 text-white/75">Our solutions include:</p>
            <GuideDarkBulletGrid items={CMH_SOLUTIONS} />
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/mining/hardware">Browse mining hardware</Button>
              <Button href="/contact-us" variant="secondary" className={guideDarkSecondaryButtonClass}>Get consultation</Button>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 lg:aspect-auto lg:min-h-[20rem]">
            <Image src={ABOUT_IMAGES.repair} alt="Mining power supply selection and ASIC miner support by CryptoMineHub" fill className="object-cover" sizes="50vw" />
          </div>
        </div>
      </GuideDarkSection>

      {/* Efficiency + maintenance */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Optimization</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">PSU Efficiency, Maintenance &amp; Power Optimization</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          Choosing the right mining power supply is only the beginning. A well-maintained ASIC miner power supply keeps your Bitcoin mining
          machine running reliably and can improve overall mining profitability by reducing electricity waste and minimizing downtime.
        </p>

        <Card className="mt-10 p-6 sm:p-8">
          <h3 className="text-lg font-semibold text-ink-950">What Is PSU Efficiency?</h3>
          <p className="mt-3 text-sm leading-6 text-ink-600 sm:text-base">
            PSU efficiency refers to how effectively a power supply converts electricity from your wall outlet into usable power for your
            mining hardware. For example, if a PSU draws 1,000W from the wall and delivers 900W to the miner, the remaining power is lost
            as heat.
          </p>
          <p className="mt-4 text-sm font-semibold text-ink-950 sm:text-base">Higher efficiency means:</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {EFFICIENCY_BENEFITS.map((benefit) => (
              <div key={benefit} className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-ink-700">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm leading-6 text-ink-600 sm:text-base">
            For cryptocurrency mining, efficiency is especially important because ASIC miners operate 24 hours a day, 7 days a week.
          </p>
        </Card>

        <Card className="mt-8 p-6 sm:p-8">
          <h3 className="text-lg font-semibold text-ink-950">Understanding 80 PLUS Efficiency Ratings</h3>
          <p className="mt-3 text-sm leading-6 text-ink-600 sm:text-base">
            Most quality mining PSUs use the 80 PLUS certification system. For ASIC miners, Gold, Platinum, and Titanium-rated PSUs are
            generally preferred because they provide better efficiency during continuous operation.
          </p>
          <div className="mt-6 overflow-hidden rounded-xl border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 font-semibold text-ink-950">Rating</th>
                  <th className="px-4 py-3 font-semibold text-ink-950">Efficiency</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {EFFICIENCY_RATINGS.map((row) => (
                  <tr key={row.rating}>
                    <td className="px-4 py-3 font-medium text-ink-700">{row.rating}</td>
                    <td className="px-4 py-3 text-ink-600">{row.efficiency}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <div className="mt-8">
          <h3 className="text-lg font-semibold text-ink-950 sm:text-xl">Why Higher Efficiency Matters in Mining</h3>
          <p className="mt-3 max-w-4xl text-sm leading-6 text-ink-600 sm:text-base">
            Even a small efficiency improvement can significantly reduce electricity costs over time. Since electricity is one of the
            largest expenses in cryptocurrency mining, efficiency directly affects profitability.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {HIGH_EFFICIENCY_BENEFITS.map((benefit) => (
              <div key={benefit} className="flex items-start gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-ink-700">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Card className="flex h-full flex-col p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">How Heat Affects a PSU</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">
              Like ASIC miners, power supplies also generate heat. Excessive heat can cause:
            </p>
            <CardCheckList items={HEAT_EFFECTS} />
            <p className="mt-auto pt-4 text-sm leading-6 text-ink-600">
              This is why{" "}
              <Link href="/guides/mining-room-ventilation" className="font-semibold text-brand-600 hover:underline">
                mining room ventilation
              </Link>{" "}
              and{" "}
              <Link href="/guides/asic-miner-cooling-guide" className="font-semibold text-brand-600 hover:underline">
                ASIC miner cooling
              </Link>{" "}
              are closely connected to PSU reliability.
            </p>
          </Card>
          <Card className="flex h-full flex-col p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Signs Your PSU Is Overheating</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">Watch for these warning signs:</p>
            <CardCheckList items={OVERHEATING_SIGNS} />
            <p className="mt-auto pt-4 text-sm leading-6 text-ink-600">
              If you notice any of these symptoms, stop using the PSU and inspect the cooling and electrical setup immediately.
            </p>
          </Card>
        </div>
      </Section>

      {/* Maintenance checklist */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14" eyebrow="Upkeep" title="PSU Maintenance Checklist">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MAINTENANCE_SCHEDULE.map((block) => (
            <Card key={block.period} className="p-5 sm:p-6">
              <h3 className="font-semibold text-ink-950">{block.period}</h3>
              <ul className="mt-3 grid gap-2">
                {block.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm leading-6 text-ink-600">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>

      {/* Power problems */}
      <Section className="py-10 sm:py-12 lg:py-14" eyebrow="Troubleshooting" title="Common Power Problems in Mining Setups">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
          {[
            { title: "Voltage Fluctuations", description: "Unstable voltage can cause miners to reboot or display hardware errors.", items: VOLTAGE_SOLUTIONS },
            { title: "Overloaded Circuits", description: "Running too many miners on a single circuit can cause overheating, breaker trips, and wiring damage. Always calculate the total electrical load before adding new equipment.", items: [] },
            { title: "Loose Power Connectors", description: "Loose connectors create resistance, which generates heat and can damage both the PSU and the ASIC miner. Inspect connectors regularly for:", items: CONNECTOR_CHECKS },
            { title: "Poor Quality Cables", description: "Low-quality cables may not be rated for the high current drawn by mining equipment. Use properly rated power cables designed for continuous high-load operation.", items: [] },
          ].map((problem) => (
            <Card key={problem.title} className="p-5 sm:p-6">
              <h3 className="font-semibold text-ink-950">{problem.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-600">{problem.description}</p>
              {problem.items.length > 0 ? <BulletGrid items={problem.items} /> : null}
            </Card>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <Plug className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-semibold text-ink-950">Backup Power Solutions</h3>
            </div>
            <BulletGrid items={BACKUP_SOLUTIONS} />
          </Card>
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Optimizing Power Usage in a Mining Farm</h3>
            <BulletGrid items={OPTIMIZATION_STRATEGIES} />
          </Card>
        </div>
      </Section>

      {/* Replace + diagnostics */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink-950">When Should You Replace a Mining PSU?</h2>
            <BulletGrid items={REPLACE_WHEN} />
          </Card>
          <Card className="p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink-950">Why Professional PSU Diagnostics Matter</h2>
            <p className="mt-3 text-sm leading-6 text-ink-600">Professional diagnostics can identify:</p>
            <BulletGrid items={DIAGNOSTIC_CHECKS} />
          </Card>
        </div>

        <Card className="mt-8 overflow-hidden">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
            <div className="p-8 sm:p-10">
              <h2 className="text-2xl font-semibold tracking-tight text-ink-950">CryptoMineHub&apos;s Power &amp; Repair Solutions</h2>
              <p className="mt-4 text-base leading-7 text-ink-600">Our services include:</p>
              <BulletGrid items={REPAIR_SERVICES} />
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="/asic-miner-repair-india">Repair services</Button>
                <Button href="/contact-us" variant="secondary">Contact experts</Button>
              </div>
            </div>
            <div className="relative min-h-[16rem] bg-slate-100 lg:min-h-full">
              <Image src={ABOUT_IMAGES.repair} alt="PSU diagnostics and ASIC miner repair services by CryptoMineHub" fill className="object-cover" sizes="50vw" />
            </div>
          </div>
        </Card>

        <Card className="mt-8 p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-ink-950 sm:text-2xl">How a Good PSU Improves Mining ROI</h2>
          <p className="mt-3 text-sm leading-6 text-ink-600 sm:text-base">
            A high-quality power supply for ASIC miners contributes directly to better ROI. For serious miners, the PSU should be viewed as a
            core investment, not an accessory.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ROI_IMPROVEMENTS.map((benefit) => (
              <div key={benefit} className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-ink-700">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </Card>
      </Section>

      {/* Power setup by scale */}
      <Section className="py-10 sm:py-12 lg:py-14" eyebrow="By operation size" title="Home Mining vs Commercial Mining Power Setup">
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          Power requirements vary depending on the size of your mining operation. Plan your electrical setup based on the number of ASIC miners
          and total power consumption.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Card className="flex h-full flex-col p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Home Mining Setup</h3>
            <p className="mt-2 text-sm leading-6 text-ink-600">Suitable for one or two ASIC miners in a residential environment.</p>
            <CardCheckList items={HOME_POWER_SETUP} />
            <p className="mt-auto pt-4 text-sm leading-6 text-ink-600">
              Avoid connecting ASIC miners to overloaded extension boards or shared circuits with heavy household appliances.
            </p>
          </Card>
          <Card className="flex h-full flex-col p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Small Mining Farm</h3>
            <p className="mt-2 text-sm leading-6 text-ink-600">Designed for multiple miners with dedicated electrical infrastructure.</p>
            <CardCheckList items={SMALL_FARM_POWER} />
            <p className="mt-auto pt-4 text-sm leading-6 text-ink-600">
              Load balancing and backup power planning help maintain uptime during electrical fluctuations.
            </p>
          </Card>
          <Card className="flex h-full flex-col p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Large Commercial Mining Farm</h3>
            <p className="mt-2 text-sm leading-6 text-ink-600">Built for high-capacity operations with professional electrical systems.</p>
            <CardCheckList items={COMMERCIAL_FARM_POWER} />
            <p className="mt-auto pt-4 text-sm leading-6 text-ink-600">
              Professional electrical installation and real-time monitoring support long-term scalability and safety.
            </p>
          </Card>
        </div>
      </Section>

      {/* FAQ */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">FAQ</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Frequently Asked Questions</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Find answers to common questions about mining power supplies, PSU efficiency, electricity usage, and electrical planning for
              ASIC miners.
            </p>
            <ul className="mt-6 grid gap-2">
              {["Choosing the right PSU wattage", "PSU efficiency ratings", "Electrical safety", "When to replace a PSU"].map((topic) => (
                <li key={topic} className="flex items-start gap-2 text-sm leading-6 text-ink-600">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/contact-us">Contact our experts</Button>
              <Button href="/guides/buy-asic-miners-in-india" variant="secondary">Buying guide</Button>
            </div>
          </div>
          <MiningPowerSupplyGuideFaq />
        </div>
      </Section>

      {/* Why choose */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Why us</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Why Choose CryptoMineHub?</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              CryptoMineHub is committed to providing reliable cryptocurrency mining solutions for individuals, businesses, and commercial
              mining farms across India. Powered by Rana Global Traders, we bring over three years of cryptocurrency mining industry
              experience and help customers choose the right power supplies for their ASIC miners.
            </p>
            <p className="mt-4 text-base leading-7 text-ink-600">Our solutions include:</p>
            <BulletGrid items={WHY_CHOOSE} />
          </div>
          <Card className="p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-semibold text-ink-950">Power &amp; Mining Support</h3>
            </div>
            <CardCheckList items={CMH_SOLUTIONS} />
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/contact-us">Contact our experts</Button>
              <Button href="/buy-asic-miners" variant="secondary">Browse ASIC miners</Button>
            </div>
          </Card>
        </div>
      </Section>

      {/* CTA */}
      <Section className="border-t border-slate-200 bg-ink-950 py-14 text-white sm:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Final Thoughts</h2>
          <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
            A dependable mining power supply is the foundation of every successful cryptocurrency mining operation. While powerful ASIC miners
            perform the mining work, the PSU ensures they receive stable and efficient power every second they operate.
          </p>
          <p className="mt-4 text-base leading-7 text-white/75">
            At CryptoMineHub, we support miners across India with genuine ASIC miners, Bitcoin mining machines, crypto mining hardware,
            mining accessories, repair services, and expert technical guidance.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/buy-asic-miners">Browse ASIC miners</Button>
            <Button href="/mining/hardware" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">Mining hardware</Button>
            <Button href="/contact-us" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">Contact our experts</Button>
          </div>
        </div>
      </Section>
    </>
  );
}
