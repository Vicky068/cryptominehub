import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { GuideBackLink } from "@/features/guides/guide-back-link";
import { GuideDarkBulletGrid, GuideDarkSection } from "@/features/guides/guide-dark-section";
import { MiningFarmCostIndiaFaq } from "@/features/guides/mining-farm-cost-india-faq";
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

const FARM_SCALES = [
  "Small setups with 2–5 ASIC miners",
  "Medium-scale operations with 10–50 miners",
  "Large commercial farms with hundreds of mining machines",
] as const;

const COST_FACTORS = [
  {
    title: "ASIC Miner Cost",
    description:
      "The largest portion of your investment is the purchase of mining hardware. Your budget depends on the number of ASIC miners, hashrate requirements, power efficiency, mining algorithm, and brand selection.",
    items: ["New ASIC miners", "Used ASIC miners", "Hashrate vs efficiency", "Brand selection"],
  },
  {
    title: "Electrical Infrastructure",
    description:
      "ASIC miners require a stable and reliable electrical system. A professionally installed electrical system improves safety and protects expensive mining equipment.",
    items: ["Heavy-duty wiring", "Distribution panels", "Circuit breakers", "Earthing & surge protection"],
  },
  {
    title: "Cooling System",
    description:
      "ASIC miners generate significant heat during continuous operation. Without proper cooling, miners may overheat, reduce hashrate, and experience hardware failures.",
    items: ["Industrial exhaust fans", "Air cooling", "Duct systems", "Evaporative cooling"],
  },
  {
    title: "Mining Room Ventilation",
    description:
      "Proper airflow removes hot air from the mining room and maintains stable operating temperatures for long-term reliability.",
    items: ["Air intake & exhaust", "Dust filters", "Temperature monitoring", "Adequate miner spacing"],
  },
  {
    title: "Internet & Network Equipment",
    description:
      "A stable internet connection is essential for cryptocurrency mining. Even brief network interruptions can affect mining rewards.",
    items: ["High-speed broadband", "Router & switches", "Quality LAN cables", "Backup connection (optional)"],
  },
  {
    title: "Mining Racks & Storage",
    description:
      "Mining racks improve organization and airflow, becoming increasingly important as your mining farm grows.",
    items: ["Better ventilation", "Easier maintenance", "Cable management", "Efficient use of space"],
  },
] as const;

const ONGOING_EXPENSES = [
  "Electricity bills",
  "Internet charges",
  "Cooling expenses",
  "Equipment maintenance",
  "Replacement fans",
  "Spare parts",
  "ASIC miner repairs",
  "Cleaning and servicing",
] as const;

const PROFITABILITY_FACTORS = [
  "Bitcoin price",
  "Mining difficulty",
  "Electricity cost",
  "ASIC miner efficiency",
  "Farm uptime",
  "Cooling performance",
  "Hardware maintenance",
] as const;

const PLANNING_CHECKLIST = [
  "Available electricity capacity",
  "Room size",
  "Cooling requirements",
  "Expansion plans",
  "Noise management",
  "Internet reliability",
  "Safety measures",
  "Long-term maintenance",
] as const;

const CMH_SERVICES = [
  "New ASIC Miners",
  "Used ASIC Miners",
  "Bitcoin Mining Machines",
  "Crypto Mining Hardware",
  "Mining Accessories",
  "ASIC Miner Repair Services",
  "Technical Consultation",
  "Mining Farm Planning",
  "Pan-India Delivery",
] as const;

const FARM_SIZES = [
  {
    title: "Small Mining Farm (2–5 ASIC Miners)",
    description: "Ideal for beginners who want to learn cryptocurrency mining while keeping the initial investment manageable.",
    requirements: ["2–5 ASIC miners", "Basic ventilation", "Standard internet connection", "Heavy-duty electrical wiring", "Compact mining racks"],
    benefits: ["Lower startup investment", "Easier maintenance", "Suitable for home or small commercial spaces", "Easier future expansion"],
  },
  {
    title: "Medium Mining Farm (10–30 ASIC Miners)",
    description: "Suitable for serious investors looking to generate consistent cryptocurrency mining income.",
    requirements: ["Industrial electrical panels", "Professional cooling systems", "Dedicated mining room", "Advanced ventilation", "Network switches", "Temperature monitoring"],
    benefits: ["Better mining efficiency", "Higher production capacity", "Improved return on investment", "Easier equipment management"],
  },
  {
    title: "Large Commercial Mining Farm (50+ ASIC Miners)",
    description: "Commercial mining farms require professional planning and industrial-grade infrastructure.",
    requirements: ["High-capacity electrical systems", "Industrial cooling", "Large exhaust systems", "Dedicated transformer (where required)", "Professional monitoring", "Backup power solutions"],
    benefits: ["Better operational efficiency", "Economies of scale", "Higher production capacity", "Professional infrastructure"],
  },
] as const;

const ELECTRICITY_CALC = [
  "Total power consumption",
  "Available electrical load",
  "Distribution capacity",
  "Future expansion requirements",
] as const;

const PSU_FACTORS = [
  "Output capacity",
  "Efficiency rating",
  "Voltage compatibility",
  "Cooling performance",
  "Reliability",
] as const;

const SPACE_REQUIREMENTS = [
  "Adequate spacing between miners",
  "Easy maintenance access",
  "Proper cable management",
  "Fresh air intake",
  "Efficient hot-air exhaust",
  "Room for future expansion",
] as const;

const COOLING_WITHOUT = [
  "Lower hashrate",
  "Hardware errors",
  "Increased electricity consumption",
  "Shortened equipment lifespan",
  "Frequent shutdowns",
] as const;

const COOLING_OPTIONS = [
  "High-speed exhaust fans",
  "Industrial ventilation systems",
  "Air cooling",
  "Evaporative cooling",
  "Air conditioning for specialized environments",
] as const;

const NETWORK_SETUP = [
  "High-speed broadband",
  "Reliable router",
  "Ethernet switches",
  "CAT6 network cables",
  "Backup internet connection (optional)",
] as const;

const SECURITY_MEASURES = [
  "CCTV surveillance",
  "Fire extinguishers",
  "Smoke detectors",
  "Access control systems",
  "Surge protectors",
  "Proper grounding",
] as const;

const BUDGET_ITEMS = [
  "ASIC miner purchase",
  "Electrical infrastructure",
  "Cooling systems",
  "Mining racks",
  "Networking equipment",
  "Installation costs",
  "Electricity bills",
  "Maintenance",
  "Spare parts",
  "Future hardware upgrades",
] as const;

const MINER_COMPARE = [
  "Hashrate",
  "Power consumption",
  "Energy efficiency (J/TH)",
  "Purchase price",
  "Cooling requirements",
  "Maintenance costs",
  "Expected ROI",
] as const;

const COST_OPTIMIZATION = [
  "Start with a smaller mining farm and expand gradually",
  "Invest in energy-efficient ASIC miners",
  "Design an effective ventilation system from the beginning",
  "Perform regular preventive maintenance",
  "Purchase genuine spare parts",
  "Monitor electricity usage regularly",
  "Choose reliable networking equipment",
  "Plan space for future expansion",
] as const;

const CMH_BUILD_SERVICES = [
  "New ASIC Miners",
  "Used ASIC Miners",
  "Bitcoin Mining Machines",
  "Crypto Mining Hardware",
  "Mining Accessories",
  "Power Supply Solutions",
  "Cooling Recommendations",
  "ASIC Miner Repair Services",
  "Technical Consultation",
  "Pan-India Delivery",
] as const;

const OPERATING_COSTS = [
  "Electricity bills",
  "Internet connectivity",
  "Cooling and ventilation",
  "Equipment maintenance",
  "ASIC miner repairs",
  "Replacement parts",
  "Staff costs (for larger farms)",
  "Facility maintenance",
] as const;

const REDUCE_ELECTRICITY = [
  "Choose energy-efficient ASIC miners",
  "Use high-quality power supplies",
  "Monitor power consumption regularly",
  "Maintain proper cooling",
  "Avoid unnecessary downtime",
  "Upgrade outdated mining hardware",
] as const;

const COOLING_BENEFITS = [
  "Stable hashrate",
  "Lower hardware errors",
  "Reduced fan wear",
  "Longer ASIC miner lifespan",
  "Improved mining efficiency",
] as const;

const MAINTENANCE_SCHEDULE = [
  "Cleaning dust from miners",
  "Inspecting cooling fans",
  "Checking power connections",
  "Reviewing miner logs",
  "Updating firmware",
  "Testing network performance",
] as const;

const SPARE_PARTS = [
  "Cooling fans",
  "Power cables",
  "Ethernet cables",
  "Power supplies (PSUs)",
  "Control boards",
  "Hash boards (if available)",
  "Thermal paste",
  "Dust filters",
] as const;

const ROI_FACTORS = [
  "ASIC miner purchase cost",
  "Infrastructure investment",
  "Electricity costs",
  "Mining rewards",
  "Bitcoin price",
  "Mining difficulty",
  "Equipment uptime",
] as const;

const MONITOR_METRICS = [
  "Daily hashrate",
  "Power consumption",
  "Chip temperature",
  "Fan speed",
  "Pool performance",
  "Hardware error rate",
] as const;

const HOME_FARM = {
  suitable: ["Beginners", "Personal investment", "Limited space", "2–5 ASIC miners"],
  advantages: ["Lower startup cost", "Easier maintenance", "Flexible operation"],
  challenges: ["Higher residential electricity rates", "Noise management", "Limited expansion"],
} as const;

const COMMERCIAL_FARM = {
  suitable: ["Professional miners", "Business investment", "Large-scale operations", "Multiple ASIC miners"],
  benefits: ["Higher production capacity", "Better cooling infrastructure", "Improved operational efficiency", "Easier future expansion"],
} as const;

const COMMON_MISTAKES = [
  { title: "Buying Miners Without Calculating Electricity", description: "Failing to estimate power costs before purchasing ASIC miners can lead to unrealistic profitability expectations." },
  { title: "Ignoring Cooling & Ventilation", description: "Poor airflow increases operating temperatures, reduces hashrate, and shortens hardware lifespan." },
  { title: "Using Low-Quality Power Supplies", description: "Unreliable PSUs can cause unstable mining performance and damage expensive mining equipment." },
  { title: "Delaying Equipment Maintenance", description: "Ignoring routine maintenance often leads to costly breakdowns and extended downtime." },
  { title: "Overloading Electrical Circuits", description: "Exceeding electrical capacity can damage miners, trip breakers, and create safety hazards." },
  { title: "Not Planning for Expansion", description: "Failing to plan infrastructure for future growth often requires expensive retrofits later." },
] as const;

const EXPANSION_CHECKLIST = [
  "Available electrical capacity",
  "Cooling system performance",
  "Internet bandwidth",
  "Rack space",
  "Ventilation efficiency",
  "Maintenance workload",
] as const;

const CMH_PROJECT_SERVICES = [
  "New ASIC Miners",
  "Used ASIC Miners",
  "Bitcoin Mining Machines",
  "Crypto Mining Hardware",
  "Mining Accessories",
  "Power Supply Solutions",
  "Cooling Recommendations",
  "ASIC Miner Repair Services",
  "Mining Farm Consultation",
  "Technical Support",
  "Pan-India Delivery",
] as const;

const WHY_CHOOSE_FARM = [
  "Genuine ASIC miners from trusted suppliers",
  "Complete mining farm consultation",
  "Electrical and power infrastructure guidance",
  "Cooling and ventilation planning",
  "Scalable home and commercial farm setups",
  "ASIC miner repair and maintenance support",
  "Transparent pricing and ROI guidance",
  "Pan-India delivery and after-sales support",
] as const;

export function MiningFarmCostIndiaPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-ink-950">
        <div className="absolute inset-0">
          <Image
            src="/images/site/hero.png"
            alt="Crypto mining farm in India with multiple ASIC miners, industrial cooling system, mining racks, electrical infrastructure, and Bitcoin mining machines"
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
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-300">Farm setup guide · 2026</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Mining Farm Cost in India: Complete Guide to Setting Up a Profitable Crypto Mining Farm
              </h1>
              <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
                Learn the complete mining farm cost in India, including ASIC miners, electricity, cooling, infrastructure, ROI, and setup
                tips for building a profitable cryptocurrency mining operation.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/mining/farm-planning">Farm planning consultation</Button>
                <Button href="/buy-asic-miners" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
                  Browse ASIC miners
                </Button>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
              <Image
                src="/images/site/hero.png"
                alt="Crypto mining farm in India with multiple ASIC miners, industrial cooling system, mining racks, electrical infrastructure, and Bitcoin mining machines"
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
            Starting a cryptocurrency mining farm in India can be a profitable long-term investment when planned correctly. Whether you&apos;re
            looking to build a small home mining setup or a commercial Bitcoin mining farm, understanding the total mining farm cost in India
            is the first step toward making an informed investment.
          </p>
          <p>
            The total investment depends on several factors, including the number of ASIC miners, electricity infrastructure, cooling systems,
            ventilation, networking equipment, and ongoing operational expenses. A well-designed mining farm improves mining efficiency, reduces
            downtime, extends hardware lifespan, and maximizes profitability.
          </p>
          <p>
            At CryptoMineHub, we help individuals, businesses, and commercial investors across India design and build efficient mining farms.
            From supplying genuine{" "}
            <Link href="/buy-asic-miners" className="font-semibold text-brand-600 hover:text-brand-700">
              ASIC miners
            </Link>{" "}
            to providing technical consultation and repair services, we offer complete mining solutions under one roof.
          </p>
        </div>
      </Section>

      {/* What is a mining farm */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Fundamentals</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">What Is a Crypto Mining Farm?</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          A crypto mining farm is a dedicated facility where multiple ASIC miners operate simultaneously to mine cryptocurrencies such as
          Bitcoin. Unlike a single home mining setup, a mining farm is designed to support multiple machines with proper electrical
          infrastructure, cooling systems, ventilation, and internet connectivity.
        </p>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">Mining farms can range from:</p>
        <BenefitGrid items={FARM_SCALES} />
        <p className="mt-6 max-w-4xl text-base leading-7 text-ink-600">
          Choosing the right scale depends on your investment budget, electricity availability, and long-term mining goals.
        </p>
      </Section>

      {/* Cost factors */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Investment areas</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Factors That Affect Mining Farm Cost in India</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          Every mining farm is unique, but the overall setup cost is influenced by several key factors.
        </p>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {COST_FACTORS.map((factor) => (
            <Card key={factor.title} className="p-5 sm:p-6">
              <h3 className="text-base font-semibold text-ink-950 sm:text-lg">{factor.title}</h3>
              <p className="mt-3 text-sm leading-6 text-ink-600">{factor.description}</p>
              <CardCheckList items={factor.items} />
            </Card>
          ))}
        </div>
      </Section>

      {/* Ongoing + profitability + planning */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-10 lg:gap-14">
          <div>
            <h2 className="text-xl font-semibold text-ink-950 sm:text-2xl">Ongoing Mining Farm Expenses</h2>
            <p className="mt-3 max-w-4xl text-sm leading-6 text-ink-600 sm:text-base">
              In addition to the initial investment, mining farms have recurring operating costs. Understanding these ongoing costs helps
              estimate long-term profitability.
            </p>
            <BenefitGrid items={ONGOING_EXPENSES} />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-ink-950 sm:text-2xl">Is Crypto Mining Profitable in India?</h2>
            <p className="mt-3 max-w-4xl text-sm leading-6 text-ink-600 sm:text-base">
              Mining profitability depends on several factors. An efficient mining farm with low operating costs is more likely to achieve a
              faster return on investment. Use our{" "}
              <Link href="/guides/asic-miner-profitability-guide" className="font-semibold text-brand-600 hover:text-brand-700">
                ASIC miner profitability guide
              </Link>{" "}
              to estimate returns.
            </p>
            <BenefitGrid items={PROFITABILITY_FACTORS} />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-ink-950 sm:text-2xl">Why Planning Matters Before Building a Mining Farm</h2>
            <p className="mt-3 max-w-4xl text-sm leading-6 text-ink-600 sm:text-base">
              Many new miners focus only on buying ASIC miners, but successful mining farms require careful planning. Proper planning helps
              avoid costly modifications in the future.
            </p>
            <BenefitGrid items={PLANNING_CHECKLIST} />
          </div>
        </div>
      </Section>

      {/* CMH intro */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <Card className="p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
              <Building2 className="h-5 w-5" />
            </span>
            <h2 className="text-lg font-semibold text-ink-950 sm:text-xl">How CryptoMineHub Helps With Mining Farms</h2>
          </div>
          <p className="mt-4 text-sm leading-6 text-ink-600 sm:text-base">
            CryptoMineHub is more than an ASIC miner supplier. We provide complete mining farm solutions tailored to your requirements.
            Whether you&apos;re setting up your first mining farm or expanding an existing operation, our experts can help you choose the
            right hardware and infrastructure.
          </p>
          <BenefitGrid items={CMH_SERVICES} />
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/mining/farm-planning">Get farm consultation</Button>
            <Button href="/contact-us" variant="secondary">Contact experts</Button>
          </div>
        </Card>
      </Section>

      {/* Farm sizes */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">By scale</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Mining Farm Setup Cost Based on Farm Size</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          The investment required for a mining farm varies depending on the number of ASIC miners you plan to operate.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FARM_SIZES.map((farm) => (
            <Card key={farm.title} className="flex h-full flex-col p-6 sm:p-8">
              <h3 className="text-lg font-semibold text-ink-950">{farm.title}</h3>
              <p className="mt-3 text-sm leading-6 text-ink-600">{farm.description}</p>
              <p className="mt-4 text-sm font-semibold text-ink-800">Typical requirements:</p>
              <CardCheckList items={farm.requirements} />
              <p className="mt-4 text-sm font-semibold text-ink-800">Benefits:</p>
              <CardCheckList items={farm.benefits} />
            </Card>
          ))}
        </div>
      </Section>

      {/* Infrastructure */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-10 lg:gap-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Power</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Electricity Requirements for a Mining Farm</h2>
            <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
              Electricity is one of the most important factors affecting Bitcoin mining profitability. Before purchasing ASIC miners, calculate:
            </p>
            <BenefitGrid items={ELECTRICITY_CALC} />
            <p className="mt-4 max-w-4xl text-sm leading-6 text-ink-600">
              Never overload existing electrical circuits, as this can damage expensive mining hardware. See our{" "}
              <Link href="/guides/mining-power-supply-guide" className="font-semibold text-brand-600 hover:text-brand-700">
                mining power supply guide
              </Link>{" "}
              for detailed electrical planning advice.
            </p>
          </div>

          <Card className="p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <Zap className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-semibold text-ink-950">Choosing the Right Power Supply</h3>
            </div>
            <p className="mt-4 text-sm leading-6 text-ink-600">Every ASIC miner requires a compatible and reliable Power Supply Unit (PSU). When selecting a PSU, consider:</p>
            <BenefitGrid items={PSU_FACTORS} />
          </Card>

          <div>
            <h2 className="text-xl font-semibold text-ink-950 sm:text-2xl">Space Requirements for a Mining Farm</h2>
            <p className="mt-3 max-w-4xl text-sm leading-6 text-ink-600 sm:text-base">
              Many first-time miners underestimate the amount of space required for proper airflow and maintenance. A good mining room should provide:
            </p>
            <BenefitGrid items={SPACE_REQUIREMENTS} />
          </div>
        </div>
      </Section>

      {/* Cooling + network + security + budget */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-10 lg:gap-14">
          <div>
            <h2 className="text-xl font-semibold text-ink-950 sm:text-2xl">Cooling Infrastructure Costs</h2>
            <p className="mt-3 max-w-4xl text-sm leading-6 text-ink-600 sm:text-base">
              ASIC miners generate a significant amount of heat. Without proper cooling, you may experience:
            </p>
            <BenefitGrid items={COOLING_WITHOUT} />
            <p className="mt-4 max-w-4xl text-sm leading-6 text-ink-600">
              Popular cooling options include high-speed exhaust fans, industrial ventilation, air cooling, and evaporative cooling. Read our{" "}
              <Link href="/guides/asic-miner-cooling-guide" className="font-semibold text-brand-600 hover:text-brand-700">
                ASIC miner cooling guide
              </Link>{" "}
              and{" "}
              <Link href="/guides/mining-room-ventilation" className="font-semibold text-brand-600 hover:text-brand-700">
                mining room ventilation guide
              </Link>{" "}
              for setup advice.
            </p>
            <BenefitGrid items={COOLING_OPTIONS} />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="p-6 sm:p-8">
              <h3 className="text-lg font-semibold text-ink-950">Internet &amp; Networking Setup</h3>
              <p className="mt-3 text-sm leading-6 text-ink-600">Stable internet connectivity is essential for uninterrupted cryptocurrency mining.</p>
              <CardCheckList items={NETWORK_SETUP} />
            </Card>
            <Card className="p-6 sm:p-8">
              <h3 className="text-lg font-semibold text-ink-950">Security Considerations</h3>
              <p className="mt-3 text-sm leading-6 text-ink-600">Mining farms represent a significant investment. Consider installing:</p>
              <CardCheckList items={SECURITY_MEASURES} />
            </Card>
          </div>

          <Card className="p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink-950 sm:text-2xl">Budget Planning Tips for New Miners</h2>
            <p className="mt-3 text-base leading-6 text-ink-600">
              Before starting your mining farm, create a detailed budget that includes both setup costs and recurring operational expenses.
            </p>
            <BulletGrid items={BUDGET_ITEMS} className="lg:grid-cols-5" />
          </Card>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="h-full p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-ink-950 sm:text-2xl">Choosing the Right ASIC Miner for Your Budget</h2>
              <p className="mt-3 text-base leading-6 text-ink-600">Instead of buying the most powerful machine available, compare:</p>
              <CardCheckList items={MINER_COMPARE} />
              <p className="mt-4 text-base leading-6 text-ink-600">
                At CryptoMineHub, we help customers compare{" "}
                <Link href="/buy-asic-miners" className="font-semibold text-brand-600 hover:text-brand-700">new ASIC miners</Link> and{" "}
                <Link href="/used-asic-miners" className="font-semibold text-brand-600 hover:text-brand-700">used ASIC miners</Link> to find the
                best solution based on budget and mining goals.
              </p>
            </Card>
            <Card className="h-full p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-ink-950 sm:text-2xl">How to Reduce Mining Farm Costs</h2>
              <p className="mt-3 text-base leading-6 text-ink-600">
                You don&apos;t always need the most expensive setup to build a profitable mining farm. Smart planning can significantly reduce
                long-term operating expenses.
              </p>
              <CardCheckList items={COST_OPTIMIZATION} />
            </Card>
          </div>
        </div>
      </Section>

      {/* CMH build */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <Card className="p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-ink-950 sm:text-2xl">CryptoMineHub Helps You Build a Mining Farm</h2>
          <p className="mt-4 text-sm leading-6 text-ink-600 sm:text-base">
            Whether you&apos;re building a small mining room or a commercial crypto mining farm, CryptoMineHub offers complete support
            throughout the process. Our experts help you select the right hardware, estimate infrastructure requirements, and design an
            efficient mining setup tailored to your investment goals.
          </p>
          <BenefitGrid items={CMH_BUILD_SERVICES} />
        </Card>
      </Section>

      {/* Operating costs */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Ongoing costs</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Understanding Mining Farm Operating Costs</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          Building a successful crypto mining farm doesn&apos;t end after purchasing ASIC miners. Long-term profitability depends on
          controlling operating expenses, maximizing mining efficiency, and planning for future expansion.
        </p>
        <BenefitGrid items={OPERATING_COSTS} />

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Electricity: The Biggest Mining Expense</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">Even highly efficient ASIC miners consume substantial power when running 24/7. To reduce electricity costs:</p>
            <CardCheckList items={REDUCE_ELECTRICITY} />
          </Card>
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Cooling Costs &amp; Temperature Management</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">An efficient cooling system provides several benefits:</p>
            <CardCheckList items={COOLING_BENEFITS} />
          </Card>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Maintenance Costs</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">A maintenance schedule should include:</p>
            <CardCheckList items={MAINTENANCE_SCHEDULE} />
            <p className="mt-4 text-sm leading-6 text-ink-600">
              See our{" "}
              <Link href="/guides/asic-miner-maintenance" className="font-semibold text-brand-600 hover:text-brand-700">
                ASIC miner maintenance guide
              </Link>{" "}
              for detailed schedules.
            </p>
          </Card>
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Spare Parts You Should Keep</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">To minimize downtime, keep essential spare parts available:</p>
            <CardCheckList items={SPARE_PARTS} />
          </Card>
        </div>
      </Section>

      {/* ROI + monitoring */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-10 lg:gap-14">
          <div>
            <h2 className="text-xl font-semibold text-ink-950 sm:text-2xl">Calculating Mining Farm ROI</h2>
            <p className="mt-3 max-w-4xl text-sm leading-6 text-ink-600 sm:text-base">
              Return on Investment (ROI) measures how long it takes for your mining profits to recover your initial investment. Factors
              affecting ROI include:
            </p>
            <BenefitGrid items={ROI_FACTORS} />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-ink-950 sm:text-2xl">Monitor Farm Performance</h2>
            <p className="mt-3 max-w-4xl text-sm leading-6 text-ink-600 sm:text-base">
              Track important metrics to identify issues before they affect profitability:
            </p>
            <BenefitGrid items={MONITOR_METRICS} />
          </div>
        </div>
      </Section>

      {/* Home vs commercial */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Setup types</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Home Mining Farm vs Commercial Mining Farm</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card className="flex h-full flex-col p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Home Mining Farm</h3>
            <p className="mt-4 text-sm font-semibold text-ink-800">Suitable for:</p>
            <CardCheckList items={HOME_FARM.suitable} />
            <p className="mt-4 text-sm font-semibold text-ink-800">Advantages:</p>
            <CardCheckList items={HOME_FARM.advantages} />
            <p className="mt-4 text-sm font-semibold text-ink-800">Challenges:</p>
            <CardCheckList items={HOME_FARM.challenges} />
          </Card>
          <Card className="flex h-full flex-col p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Commercial Mining Farm</h3>
            <p className="mt-4 text-sm font-semibold text-ink-800">Designed for:</p>
            <CardCheckList items={COMMERCIAL_FARM.suitable} />
            <p className="mt-4 text-sm font-semibold text-ink-800">Benefits:</p>
            <CardCheckList items={COMMERCIAL_FARM.benefits} />
          </Card>
        </div>
      </Section>

      {/* Mistakes + expansion */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-10 lg:gap-14">
          <div>
            <h2 className="text-xl font-semibold text-ink-950 sm:text-2xl">Common Mistakes That Increase Mining Farm Costs</h2>
            <p className="mt-3 max-w-4xl text-sm leading-6 text-ink-600 sm:text-base">
              Many new miners unknowingly increase their operating expenses through poor planning.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {COMMON_MISTAKES.map((mistake) => (
                <Card key={mistake.title} className="p-5 sm:p-6">
                  <h3 className="text-base font-semibold text-ink-950">{mistake.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-ink-600">{mistake.description}</p>
                </Card>
              ))}
            </div>
          </div>
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Expanding Your Mining Farm</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">
              Before adding more ASIC miners, evaluate these factors. Expanding gradually allows you to maintain stable operations while
              controlling costs.
            </p>
            <BenefitGrid items={EXPANSION_CHECKLIST} />
          </Card>
        </div>
      </Section>

      {/* CMH projects */}
      <GuideDarkSection
        className="py-10 sm:py-12 lg:py-14"
        eyebrow="Expert support"
        title="How CryptoMineHub Supports Mining Farm Projects"
        description="At CryptoMineHub, we help customers across India build mining farms that are reliable, scalable, and profitable."
      >
        <GuideDarkBulletGrid items={CMH_PROJECT_SERVICES} />
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href="/mining/farm-planning">Start farm planning</Button>
          <Button href="/contact-us" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
            Contact our team
          </Button>
        </div>
      </GuideDarkSection>

      {/* Why choose */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Why us</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Why Choose CryptoMineHub?</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          CryptoMineHub is one of India&apos;s trusted destinations for cryptocurrency mining equipment and mining farm solutions.
          Powered by Rana Global Traders, we bring over three years of cryptocurrency mining industry experience. Since February 2025,
          we have been actively involved in the buying, selling, and repairing of ASIC miners across India.
        </p>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          We help customers build efficient mining farms by providing genuine products, technical expertise, and reliable after-sales
          support.
        </p>
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_FARM.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-base leading-6 text-ink-700"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href="/mining/farm-planning">Farm planning</Button>
          <Button href="/contact-us" variant="secondary">Contact experts</Button>
        </div>
      </Section>

      {/* FAQ */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">FAQ</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Frequently Asked Questions</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Find answers to common questions about mining farm costs, setup requirements, profitability, and infrastructure planning in
              India.
            </p>
            <ul className="mt-6 grid gap-2">
              {["Setup costs", "Legal status", "Farm profitability", "Cooling importance"].map((topic) => (
                <li key={topic} className="flex items-start gap-2 text-sm leading-6 text-ink-600">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/mining/farm-planning">Farm planning</Button>
              <Button href="/contact-us" variant="secondary">Contact experts</Button>
            </div>
          </div>
          <MiningFarmCostIndiaFaq />
        </div>
      </Section>

      {/* CTA */}
      <Section className="border-t border-slate-200 bg-ink-950 py-14 text-white sm:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Final Thoughts</h2>
          <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
            Building a successful crypto mining farm in India is about more than purchasing mining equipment. It requires careful planning,
            efficient infrastructure, proper cooling, reliable electrical systems, and ongoing maintenance.
          </p>
          <p className="mt-4 text-base leading-7 text-white/75">
            By understanding the complete mining farm cost in India, calculating operating expenses, and investing in high-quality ASIC
            miners and Bitcoin mining machines, you can create a mining operation that delivers stable performance and long-term profitability.
          </p>
          <p className="mt-4 text-base leading-7 text-white/75">
            At CryptoMineHub, we&apos;re committed to helping cryptocurrency miners across India succeed by offering genuine mining
            hardware, professional consultation, technical support, and reliable repair services.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/mining/farm-planning">Plan your mining farm</Button>
            <Button href="/buy-asic-miners" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
              Browse ASIC miners
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
