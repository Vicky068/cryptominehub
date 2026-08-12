import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  CheckCircle2,
  Droplets,
  Fan,
  Headphones,
  Package,
  ShieldCheck,
  Thermometer,
  Volume2,
  Wind,
  Wrench,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { AsicMinerCoolingGuideFaq } from "@/features/guides/asic-miner-cooling-guide-faq";
import { GuideBackLink } from "@/features/guides/guide-back-link";
import { GuideDarkBulletGrid, GuideDarkSection, guideDarkSecondaryButtonClass } from "@/features/guides/guide-dark-section";
import { ABOUT_IMAGES } from "@/features/about/about-ui";

function BulletGrid({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-sm leading-6 text-ink-600 sm:text-base">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function MinerAirflowDiagram() {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
      <p className="text-center text-xs font-bold uppercase tracking-wider text-brand-600">Front-to-back airflow</p>
      <div className="mx-auto mt-4 flex max-w-md flex-col items-stretch gap-2 sm:max-w-none sm:flex-row sm:items-center">
        <div className="rounded-lg border border-brand-200 bg-brand-50 px-4 py-3 text-center text-sm font-semibold text-brand-800">
          Cool Air Intake
        </div>
        <span className="text-center text-lg text-brand-600 sm:px-1" aria-hidden="true">
          →
        </span>
        <div className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-center text-sm font-medium text-ink-700">
          ASIC Miner
        </div>
        <span className="text-center text-lg text-rose-500 sm:px-1" aria-hidden="true">
          →
        </span>
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-center text-sm font-semibold text-rose-800">
          Hot Air Exhaust
        </div>
      </div>
    </div>
  );
}

function CardCheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-4 grid gap-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-sm leading-6 text-ink-600">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function InfoCard({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: React.ReactNode }) {
  return (
    <Card className="h-full p-5 sm:p-6">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="mt-4 text-base font-semibold text-ink-950">{title}</h3>
      <div className="mt-2 text-sm leading-6 text-ink-600">{children}</div>
    </Card>
  );
}

const COOLING_BENEFITS = [
  "Maintain consistent hashrate",
  "Improve energy efficiency",
  "Reduce hardware failures",
  "Extend equipment lifespan",
  "Lower maintenance costs",
  "Improve mining profitability",
  "Prevent unexpected shutdowns",
] as const;

const HEAT_CAUSES = [
  "Poor room ventilation",
  "Blocked air intake",
  "Dust accumulation",
  "High ambient temperatures",
  "Faulty cooling fans",
  "Overloaded electrical systems",
] as const;

const OVERHEATING_SIGNS = [
  { title: "Reduced Hashrate", description: "A sudden drop in hashrate may indicate that the miner is automatically reducing performance to protect itself from excessive heat." },
  { title: "Frequent Restarts", description: "If your miner unexpectedly reboots multiple times during operation, overheating could be one of the primary causes." },
  { title: "High Fan Speed", description: "ASIC miners automatically increase fan speed as temperatures rise. If your fans constantly operate at maximum speed, inspect your cooling setup." },
  { title: "Temperature Warnings", description: "Many mining management dashboards display temperature alerts when components exceed safe operating limits. Never ignore these warnings." },
  { title: "Hardware Errors", description: "Persistent overheating can damage hash boards, control boards, and power supplies, resulting in hardware errors and reduced mining performance." },
] as const;

const OVERHEAT_CAUSES = [
  {
    title: "Poor Airflow",
    description:
      "Fresh air must continuously enter the miner while hot air exits efficiently. Blocked intake vents or poor room ventilation trap heat around the machine, causing temperatures to rise.",
  },
  {
    title: "Dust Build-Up",
    description:
      "Dust accumulates on cooling fans, heat sinks, hash boards, and air filters. This reduces airflow and makes it harder for the miner to dissipate heat. Regular cleaning significantly improves cooling performance.",
  },
  {
    title: "High Ambient Temperature",
    description:
      "ASIC miners perform best in cool environments. Operating miners inside hot rooms or enclosed spaces makes it difficult for cooling fans to remove heat effectively.",
  },
  {
    title: "Faulty Cooling Fans",
    description:
      "If a fan becomes damaged or stops working, internal temperatures can rise quickly. Signs include unusual noise, reduced airflow, fan speed errors, and temperature spikes.",
  },
  {
    title: "Poor Equipment Placement",
    description:
      "Without enough space for airflow, hot air circulates between machines, cooling becomes less effective, and equipment temperatures increase. Always leave sufficient clearance around each mining machine.",
  },
] as const;

const AIRFLOW_STEPS = [
  "Cool air enters through the intake fans.",
  "Air passes across the hash boards.",
  "Heat is absorbed from internal components.",
  "Hot air exits through the rear exhaust fans.",
] as const;

const PROFITABILITY_BENEFITS = [
  "Prevent thermal throttling",
  "Maintain stable hashrates",
  "Reduce electricity waste",
  "Extend hardware lifespan",
  "Lower repair costs",
  "Improve return on investment (ROI)",
] as const;

const COOLING_METHODS = [
  "Air Cooling",
  "Exhaust Ventilation",
  "Air Conditioning",
  "Evaporative Cooling",
  "Immersion Cooling",
  "Liquid Cooling (for compatible systems)",
] as const;

const COOLING_BY_SETUP = [
  {
    title: "Home Mining Setup",
    intro: "Recommended cooling methods:",
    items: ["Air Cooling", "Room Ventilation", "Exhaust Fans", "Optional Air Conditioning"],
    note: "Generally sufficient for one or a few mining machines.",
  },
  {
    title: "Small Mining Farm",
    intro: "Recommended cooling methods:",
    items: ["High-Capacity Exhaust Fans", "Industrial Ventilation", "Air Conditioning (if needed)", "Temperature Monitoring"],
    note: "Proper airflow planning becomes increasingly important as you add more machines.",
  },
  {
    title: "Large Mining Farm",
    intro: "Commercial operations often combine:",
    items: ["Industrial Exhaust Systems", "Climate Control", "Airflow Management", "Immersion Cooling", "Automated Temperature Monitoring"],
    note: "Advanced cooling systems are essential for maintaining stable performance at scale.",
  },
] as const;

const AIRFLOW_TIPS = [
  "Leave at least 30–50 cm (12–20 inches) of space around each miner.",
  "Never block intake or exhaust vents.",
  "Position miners so hot exhaust air doesn't blow into another machine.",
  "Install intake and exhaust fans on opposite sides of the room.",
  "Keep cables organized to avoid blocking airflow.",
  "Clean dust from fans and heat sinks regularly.",
] as const;

const NOISE_TIPS = [
  "Place miners in a dedicated mining room.",
  "Use insulated ducting to direct hot air outside.",
  "Install acoustic panels where appropriate.",
  "Replace worn or damaged fans promptly.",
  "Maintain proper cooling to prevent fans from constantly running at maximum speed.",
] as const;

const COOLING_MISTAKES = [
  "Placing miners in enclosed spaces with little ventilation.",
  "Allowing hot exhaust air to recirculate.",
  "Ignoring room temperature.",
  "Failing to clean dust from cooling fans.",
  "Blocking intake vents with nearby objects.",
  "Installing miners too close together.",
  "Delaying replacement of faulty cooling fans.",
  "Ignoring temperature alerts or abnormal fan speeds.",
] as const;

const MONITOR_ITEMS = [
  "Hash Board Temperature",
  "Chip Temperature",
  "Fan Speed",
  "Power Consumption",
  "Hashrate Stability",
  "Error Logs",
] as const;

const REPAIR_SIGNS = [
  "Persistent overheating",
  "Damaged hash boards",
  "Faulty control boards",
  "Power supply failures",
  "Continuous fan errors",
  "Significant hashrate reduction",
  "Frequent hardware error messages",
] as const;

const CMH_SERVICES = [
  "ASIC Miner Diagnostics",
  "Hash Board Repair",
  "Control Board Repair",
  "Power Supply Testing",
  "Fan Replacement",
  "Thermal Maintenance",
  "Performance Optimization",
  "Preventive Maintenance",
  "Spare Parts Support",
] as const;

const ROI_BENEFITS = [
  "Stable Hashrate",
  "Lower Electricity Waste",
  "Reduced Hardware Failures",
  "Longer Equipment Lifespan",
  "Better Mining Efficiency",
  "Higher Return on Investment (ROI)",
  "Lower Repair Costs",
] as const;

const BEST_PRACTICES = [
  { title: "Maintain Proper Airflow", description: "Ensure cool air enters the miner freely while hot air is exhausted efficiently. Avoid placing miners in enclosed or poorly ventilated spaces." },
  { title: "Monitor Temperatures Regularly", description: "Use your miner's dashboard to monitor temperatures, fan speeds, hashrate, and hardware status. Early detection of issues can prevent costly repairs." },
  { title: "Keep Your Miner Clean", description: "Dust accumulation restricts airflow and reduces cooling efficiency. Clean fans, heat sinks, and air filters regularly using appropriate tools." },
  { title: "Replace Worn Cooling Fans", description: "Cooling fans operate continuously and naturally wear out over time. Replace noisy or underperforming fans promptly to maintain effective cooling." },
  { title: "Update Firmware", description: "Install official firmware updates from your miner's manufacturer to improve stability, performance, and security." },
  { title: "Schedule Preventive Maintenance", description: "Routine inspections help identify worn components before they fail, reducing downtime and extending equipment life." },
] as const;

const WHY_CHOOSE = [
  "Genuine ASIC Miners",
  "Bitcoin Mining Machines",
  "Used ASIC Miners",
  "Crypto Mining Hardware",
  "Mining Accessories",
  "ASIC Miner Repair Services",
  "Technical Consultation",
  "Pan-India Delivery",
  "After-Sales Support",
] as const;

export function AsicMinerCoolingGuidePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-ink-950">
        <div className="absolute inset-0">
          <Image
            src="/images/site/hero.png"
            alt="ASIC miner cooling guide showing Bitcoin mining machines with proper ventilation, cooling fans, airflow management, and mining farm cooling systems"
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
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-300">Cooling guide</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                ASIC Miner Cooling Guide: How to Keep Your Bitcoin Mining Machine Running Efficiently
              </h1>
              <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
                Learn the best cooling methods for ASIC miners, prevent overheating, improve mining performance, and extend the lifespan of
                your Bitcoin mining machine.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="#cooling-methods">Cooling methods</Button>
                <Button href="/asic-miner-repair-india" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
                  Repair services
                </Button>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
              <Image
                src="/images/site/hero.png"
                alt="ASIC miner cooling guide showing Bitcoin mining machines with proper ventilation, cooling fans, airflow management, and mining farm cooling systems"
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
            One of the biggest challenges in cryptocurrency mining is managing the heat generated by ASIC miners. These powerful Bitcoin
            mining machines operate continuously, solving complex mathematical calculations 24 hours a day. As a result, they generate a
            significant amount of heat that must be managed effectively to maintain stable performance and maximize profitability.
          </p>
          <p>
            Whether you&apos;re operating a single miner at home or managing a commercial mining farm, proper ASIC miner cooling is essential.
            Without an effective cooling system, excessive heat can reduce hashrate, increase electricity consumption, shorten hardware
            lifespan, and even lead to costly repairs.
          </p>
          <p>
            At CryptoMineHub, powered by Rana Global Traders, we have more than three years of experience in cryptocurrency mining and have
            been actively involved in the buying, selling, and repair of ASIC miners since February 2025. Through this guide, we&apos;ll explain
            how to keep your mining equipment cool, improve efficiency, and protect your investment for the long term.
          </p>
        </div>
      </Section>

      {/* Why cooling matters */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Why it matters</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Why ASIC Miner Cooling Is Important</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Every ASIC miner converts electrical energy into computational power. During this process, a large amount of heat is generated
              by components such as the hash boards, control board, power supply, and cooling fans. If this heat is not removed efficiently,
              internal temperatures rise quickly, affecting the miner&apos;s stability and overall performance.
            </p>
            <p className="mt-4 font-semibold text-ink-950">Proper cooling helps you:</p>
            <BulletGrid items={COOLING_BENEFITS} />
            <p className="mt-4 text-base leading-7 text-ink-600">
              An efficient cooling setup is one of the simplest ways to increase the long-term performance of your mining operation.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 shadow-card">
            <Image src="/images/site/hero.png" alt="ASIC miner cooling and ventilation for Bitcoin mining machines" fill className="object-cover" sizes="50vw" />
          </div>
        </div>
      </Section>

      {/* How hot */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Operating temperatures</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">How Hot Do ASIC Miners Get?</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          Most Bitcoin mining machines generate significant heat during normal operation. While the exact operating temperature depends on the
          model, ambient room conditions, and workload, miners are generally designed to run within a manufacturer-specified temperature range.
        </p>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          However, when airflow is restricted or the surrounding environment becomes too hot, internal temperatures can rise rapidly.
        </p>
        <p className="mt-6 font-semibold text-ink-950">Common causes include:</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {HEAT_CAUSES.map((cause) => (
            <div key={cause} className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-ink-700">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
              <span>{cause}</span>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-4xl text-base leading-7 text-ink-600">
          Monitoring temperatures regularly helps identify problems before they affect mining performance.
        </p>
      </Section>

      {/* Overheating signs */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Warning signs</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Common Signs of ASIC Miner Overheating</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          Overheating rarely happens without warning. Your mining machine often shows clear signs before performance begins to decline.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {OVERHEATING_SIGNS.map((sign) => (
            <Card key={sign.title} className="h-full p-5 sm:p-6">
              <h3 className="font-semibold text-ink-950">{sign.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-600">{sign.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Overheat causes */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14" eyebrow="Root causes" title="What Causes ASIC Miners to Overheat?">
        <p className="mb-8 max-w-4xl text-base leading-7 text-ink-600">
          Understanding why miners overheat helps prevent expensive repairs and unnecessary downtime.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {OVERHEAT_CAUSES.map((cause) => (
            <Card key={cause.title} className="p-5 sm:p-6">
              <h3 className="font-semibold text-ink-950">{cause.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-600">{cause.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Airflow + profitability */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Airflow design</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Understanding ASIC Miner Airflow</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Most Bitcoin mining machines use a front-to-back airflow design. Cool air enters through the front intake fans, passes over the
              hash boards, and exits as hot air from the rear.
            </p>
            <div className="mt-6">
              <MinerAirflowDiagram />
            </div>
            <Card className="mt-6 p-5 sm:p-6">
              <p className="text-sm font-semibold text-ink-950">How the cooling system works:</p>
              <ol className="mt-4 grid gap-3">
                {AIRFLOW_STEPS.map((step, index) => (
                  <li key={step} className="flex items-start gap-3 text-sm leading-6 text-ink-600">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-50 text-sm font-bold text-brand-600">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </Card>
            <p className="mt-4 text-sm leading-6 text-ink-600 sm:text-base">
              Maintaining unobstructed airflow is essential for stable mining performance. Never block the intake or exhaust vents, and ensure
              there is enough space around each machine for proper ventilation.
            </p>
          </div>

          <Card className="p-6 sm:p-8 lg:sticky lg:top-24">
            <h2 className="text-xl font-semibold text-ink-950">Why Good Cooling Improves Mining Profitability</h2>
            <p className="mt-3 text-sm leading-6 text-ink-600">
              Many miners focus only on hashrate, but cooling has a direct impact on profitability. Proper ASIC miner cooling helps:
            </p>
            <CardCheckList items={PROFITABILITY_BENEFITS} />
            <p className="mt-4 text-sm leading-6 text-ink-600">
              Even small improvements in cooling efficiency can lead to better long-term mining performance.
            </p>
            <div className="mt-6">
              <Button href="/asic-miner-profitability">Profitability guide</Button>
            </div>
          </Card>
        </div>
      </Section>

      {/* Cooling methods */}
      <div id="cooling-methods">
        <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Cooling systems</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Best ASIC Miner Cooling Systems &amp; Cooling Methods</h2>
          <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
            Keeping your ASIC miner cool is one of the most effective ways to improve mining efficiency and protect your investment. The best
            ASIC miner cooling system depends on your mining setup, available space, budget, and the number of machines you operate.
          </p>
          <p className="mt-4 font-semibold text-ink-950">The most common cooling methods include:</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {COOLING_METHODS.map((method) => (
              <div key={method} className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-ink-800">
                <Thermometer className="h-4 w-4 shrink-0 text-brand-600" />
                {method}
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <InfoCard icon={Fan} title="1. Air Cooling (Most Popular)">
              Air cooling is the most widely used cooling method for ASIC miners. Nearly all modern Bitcoin mining machines come equipped with
              high-speed cooling fans that pull cool air through the miner and push hot air out the back. Affordable, easy to install, and
              suitable for home miners and small mining farms with one to ten ASIC miners.
            </InfoCard>
            <InfoCard icon={Wind} title="2. Exhaust Ventilation">
              Good ventilation is just as important as cooling fans. A proper exhaust system should remove hot air quickly, bring fresh air
              into the room, prevent heat from circulating back into the miners, and maintain a stable room temperature.
            </InfoCard>
            <InfoCard icon={Thermometer} title="3. Air Conditioning">
              Air conditioning helps maintain a consistent room temperature, especially in regions with hot climates. However, air
              conditioning increases electricity consumption, so balance cooling performance with operating costs.
            </InfoCard>
            <InfoCard icon={Droplets} title="4. Evaporative Cooling">
              Evaporative cooling systems use water evaporation to reduce air temperature before it enters the mining room. Effective in dry
              climates and suitable for medium-sized mining operations, but less effective in areas with high humidity.
            </InfoCard>
            <InfoCard icon={Droplets} title="5. Immersion Cooling">
              Immersion cooling submerges ASIC miners in a specially designed, non-conductive dielectric fluid. It offers excellent heat
              dissipation, lower operating temperatures, reduced fan noise, and improved stability for large-scale mining operations.
            </InfoCard>
          </div>
        </Section>
      </div>

      {/* Choosing cooling by setup */}
      <Section className="py-10 sm:py-12 lg:py-14" eyebrow="By operation size" title="Choosing the Right Cooling Method">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {COOLING_BY_SETUP.map((setup) => (
            <Card key={setup.title} className="flex h-full flex-col p-6 sm:p-8">
              <h3 className="text-lg font-semibold text-ink-950">{setup.title}</h3>
              <p className="mt-3 text-sm leading-6 text-ink-600">{setup.intro}</p>
              <CardCheckList items={setup.items} />
              <p className="mt-auto pt-4 text-sm leading-6 text-ink-600">{setup.note}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Airflow + noise */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">How to Improve Airflow Around Your ASIC Miner</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Even the best cooling equipment won&apos;t perform well if airflow is restricted. Follow these best practices:
            </p>
            <div className="mt-4 grid gap-3">
              {AIRFLOW_TIPS.map((tip) => (
                <div key={tip} className="flex items-start gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-ink-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <span>{tip}</span>
                </div>
              ))}
            </div>
          </div>
          <Card className="p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <Volume2 className="h-5 w-5" />
              </span>
              <h2 className="text-xl font-semibold text-ink-950">How to Reduce ASIC Miner Noise</h2>
            </div>
            <p className="mt-4 text-sm leading-6 text-ink-600">
              Cooling fans can make Bitcoin mining machines quite loud, especially under heavy workloads. To reduce noise:
            </p>
            <BulletGrid items={NOISE_TIPS} />
            <p className="mt-4 text-sm leading-6 text-ink-600">
              Never reduce fan speed below the manufacturer&apos;s recommendations, as this can increase the risk of overheating.
            </p>
            <div className="mt-6">
              <Button href="/cooling-noise" variant="secondary">Cooling &amp; noise guide</Button>
            </div>
          </Card>
        </div>
      </Section>

      {/* Mistakes + performance */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <Card className="p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-ink-950">Common Cooling Mistakes to Avoid</h2>
          <p className="mt-3 text-sm leading-6 text-ink-600">Many mining problems can be traced back to poor cooling practices.</p>
          <BulletGrid items={COOLING_MISTAKES} />
          <p className="mt-4 text-sm leading-6 text-ink-600">
            Preventing these issues can improve mining efficiency and reduce the likelihood of hardware failures.
          </p>
        </Card>
      </Section>

      {/* Temperature & maintenance */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Maintenance</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Ideal ASIC Miner Temperature, Maintenance &amp; Overheating Prevention</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          Installing a good cooling system is only the first step. To maximize the lifespan of your ASIC miner and maintain consistent mining
          performance, you also need to monitor temperatures, perform regular maintenance, and identify potential problems before they become
          expensive repairs.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">What Is the Ideal Temperature for an ASIC Miner?</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">
              While the exact operating temperature varies by manufacturer and model, most modern ASIC miners are designed to perform best in
              a cool, well-ventilated environment. Pay attention to room temperature, airflow quality, exhaust air movement, dust levels,
              humidity, and fan performance.
            </p>
          </Card>
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">How to Monitor ASIC Miner Temperature</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">Keep an eye on:</p>
            <BulletGrid items={MONITOR_ITEMS} />
            <p className="mt-4 text-sm leading-6 text-ink-600">
              If you notice sudden temperature increases or unexpected drops in hashrate, inspect your cooling system and airflow immediately.
            </p>
          </Card>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Summer Cooling Tips</h3>
            <BulletGrid items={["Improve room ventilation.", "Use additional exhaust fans.", "Clean dust more frequently.", "Monitor temperatures regularly.", "Avoid direct sunlight.", "Ensure unrestricted airflow around each miner."]} />
          </Card>
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Winter Cooling Tips</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">Cooler temperatures generally improve mining performance, but proper airflow is still essential:</p>
            <BulletGrid items={["Continue regular cleaning.", "Prevent moisture buildup.", "Avoid blocking ventilation.", "Maintain stable room airflow."]} />
          </Card>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { period: "Daily", items: ["Check hashrate", "Review temperature readings", "Verify fan operation", "Monitor error messages"] },
            { period: "Weekly", items: ["Inspect cables", "Clean dust from air vents", "Check airflow around the miner", "Verify power connections"] },
            { period: "Monthly", items: ["Deep clean cooling fans", "Inspect heat sinks", "Check fan bearings", "Review firmware version", "Test overall system stability"] },
            { period: "Every Few Months", items: ["Inspect hash boards", "Examine the power supply", "Replace worn cooling fans if needed", "Schedule professional servicing"] },
          ].map((block) => (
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

      {/* Repair */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink-950">How to Prevent ASIC Miner Overheating</h2>
            <BulletGrid items={["Maintain proper airflow around every miner.", "Install adequate exhaust ventilation.", "Keep the mining area clean and dust-free.", "Monitor operating temperatures regularly.", "Replace damaged cooling fans immediately.", "Avoid placing miners too close together.", "Perform routine maintenance and inspections.", "Use quality electrical components and power supplies."]} />
          </Card>
          <Card className="p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink-950">When Should You Repair an ASIC Miner?</h2>
            <p className="mt-3 text-sm leading-6 text-ink-600">Professional ASIC miner repair may be necessary if you experience:</p>
            <BulletGrid items={REPAIR_SIGNS} />
            <div className="mt-6">
              <Button href="/asic-miner-repair-india">Request repair service</Button>
            </div>
          </Card>
        </div>
      </Section>

      {/* CMH services + ROI */}
      <GuideDarkSection className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-400">Expert support</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">CryptoMineHub&apos;s ASIC Miner Repair &amp; Maintenance Services</h2>
            <p className="mt-4 text-base leading-7 text-white/75">
              At CryptoMineHub, we understand the importance of keeping your mining equipment running efficiently. Our technical services include:
            </p>
            <GuideDarkBulletGrid items={CMH_SERVICES} />
            <p className="mt-4 text-base leading-7 text-white/75">
              Whether you own a single Bitcoin mining machine or manage a large mining farm, our experienced technicians can help maintain
              reliable performance and reduce downtime.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/asic-miner-repair-india">Repair services</Button>
              <Button href="/contact-us" variant="secondary" className={guideDarkSecondaryButtonClass}>Get consultation</Button>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 lg:aspect-auto lg:min-h-[20rem]">
            <Image src={ABOUT_IMAGES.repair} alt="ASIC miner repair and cooling maintenance services by CryptoMineHub" fill className="object-cover" sizes="50vw" />
          </div>
        </div>
      </GuideDarkSection>

      {/* ROI */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Returns</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Why Proper Cooling Improves ROI</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          Many miners underestimate the financial benefits of effective cooling and maintenance. A properly cooled and well-maintained ASIC
          miner offers:
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ROI_BENEFITS.map((benefit) => (
            <div key={benefit} className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-ink-700">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
              <span>{benefit}</span>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-4xl text-base leading-7 text-ink-600">
          Protecting your mining hardware is one of the best ways to maximize long-term profitability.
        </p>
        <div className="mt-6">
          <Button href="/asic-miner-profitability">Explore profitability guide</Button>
        </div>
      </Section>

      {/* Best practices */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14" eyebrow="Long-term performance" title="Best Practices for Long-Term ASIC Miner Performance">
        <p className="mb-8 max-w-4xl text-base leading-7 text-ink-600">
          To keep your mining equipment running at its best, follow these industry-recommended practices:
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BEST_PRACTICES.map((practice) => (
            <Card key={practice.title} className="h-full p-5 sm:p-6">
              <h3 className="font-semibold text-ink-950">{practice.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-600">{practice.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">FAQ</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Frequently Asked Questions</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Find answers to common questions about ASIC miner cooling, overheating prevention, maintenance, and when to seek
              professional repair support.
            </p>
            <ul className="mt-6 grid gap-2">
              {[
                "Why ASIC miners generate heat",
                "Best cooling methods for miners",
                "Preventing overheating damage",
                "Cleaning and maintenance schedules",
              ].map((topic) => (
                <li key={topic} className="flex items-start gap-2 text-sm leading-6 text-ink-600">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-6 text-ink-600">
              Still have questions? Our technicians can help you improve cooling performance and keep your mining equipment running efficiently.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/contact-us">Contact our experts</Button>
              <Button href="/asic-miner-repair-india" variant="secondary">Repair services</Button>
            </div>
          </div>
          <AsicMinerCoolingGuideFaq />
        </div>
      </Section>

      {/* Why choose */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Why Choose CryptoMineHub?</h2>
          <p className="mt-4 text-base leading-7 text-ink-600">
            Powered by Rana Global Traders, CryptoMineHub has over three years of experience in cryptocurrency mining and has been actively
            involved in the buying, selling, and repair of ASIC miners since February 2025.
          </p>
        </div>
        <div className="mx-auto mt-8 grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE.map((item) => (
            <div key={item} className="flex items-start gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-ink-700">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section className="border-t border-slate-200 bg-ink-950 py-14 text-white sm:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Final Thoughts</h2>
          <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
            Effective cooling is not just about preventing overheating—it is a key factor in improving mining efficiency, reducing maintenance
            costs, and maximizing the lifespan of your ASIC miner.
          </p>
          <p className="mt-4 text-base leading-7 text-white/75">
            Whether you&apos;re purchasing your first Bitcoin mining machine or managing a growing mining farm, CryptoMineHub is your trusted
            partner for genuine mining hardware, expert technical support, and professional repair services across India.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/buy-asic-miners">Browse ASIC miners</Button>
            <Button href="/guides" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">Explore guides</Button>
            <Button href="/contact-us" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">Contact our experts</Button>
          </div>
        </div>
      </Section>
    </>
  );
}
