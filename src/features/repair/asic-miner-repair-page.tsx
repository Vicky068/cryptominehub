import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Cpu,
  Fan,
  Headphones,
  Microchip,
  Search,
  ShieldCheck,
  Timer,
  Wrench,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { RepairFaq } from "@/features/repair/repair-faq";
import { RepairRequestForm } from "@/features/repair/repair-request-form";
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

function ServiceCard({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: React.ReactNode }) {
  return (
    <Card className="h-full p-5 sm:p-6">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="mt-4 text-base font-semibold text-ink-950">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-ink-600">{children}</p>
    </Card>
  );
}

const REPAIR_SERVICES = [
  "Complete ASIC Miner Diagnostics",
  "Hash Board Repair",
  "ASIC Chip-Level Repair",
  "Control Board Repair",
  "Power Supply (PSU) Repair",
  "Cooling Fan Replacement",
  "Firmware Installation & Updates",
  "Network & Connectivity Troubleshooting",
  "Overheating Issue Resolution",
  "Preventive Maintenance",
  "Performance Testing & Quality Inspection",
] as const;

const COMMON_PROBLEMS = [
  "Low or No Hashrate",
  "Hash Board Failure",
  "ASIC Chip Errors",
  "Control Board Failure",
  "PSU Failure",
  "Fan Errors",
  "Overheating Problems",
  "Temperature Sensor Faults",
  "Firmware Corruption",
  "Network Connection Issues",
  "Boot Failure",
  "Power Supply Damage",
  "Burnt Components",
  "Loose Connectors",
  "Unstable Mining Performance",
] as const;

const REPAIR_BRANDS = [
  { name: "Bitmain Antminer", href: "/brands/bitmain-antminer" },
  { name: "MicroBT WhatsMiner", href: "/brands/whatsminer" },
  { name: "Avalon Miner", href: "/brands/canaan-avalon" },
  { name: "Goldshell", href: "/brands/goldshell" },
  { name: "Jasminer", href: "/brands/jasminer" },
  { name: "iBeLink", href: "/brands/ibelink" },
] as const;

const REPAIR_SPECIALTIES = [
  "Antminer Repair",
  "WhatsMiner Repair",
  "ASIC Hash Board Repair",
  "ASIC Control Board Repair",
  "ASIC PSU Repair",
] as const;

const DIAGNOSTIC_COMPONENTS = [
  "Hash Boards",
  "ASIC Chips",
  "Control Board",
  "Power Supply Unit",
  "Cooling Fans",
  "Temperature Sensors",
  "Firmware",
  "Network Connectivity",
] as const;

const QUALITY_CHECKS = [
  "Stable Hashrate",
  "Power Consumption",
  "Temperature Stability",
  "Fan Performance",
  "Network Connectivity",
  "Overall Mining Performance",
] as const;

const WHY_CHOOSE = [
  "Experienced Repair Engineers",
  "Professional Diagnostic Equipment",
  "Genuine & Compatible Spare Parts",
  "Transparent Repair Process",
  "Fast Turnaround Time",
  "Competitive Pricing",
  "Pan India Support",
  "Technical Consultation",
  "Customer-Focused Service",
] as const;

const MAINTENANCE_SERVICES = [
  "Internal Cleaning",
  "Cooling Fan Inspection",
  "Thermal Paste & Thermal Pad Replacement",
  "Firmware Updates",
  "Heat Sink Cleaning",
  "Voltage & Power Checks",
  "Performance Optimization",
] as const;

const SPARE_PARTS = [
  "Hash Boards",
  "Control Boards",
  "Cooling Fans",
  "Power Supply Units (PSU)",
  "ASIC Chips",
  "Heat Sinks",
  "Cables & Connectors",
  "Mining Accessories",
] as const;

const MORE_OFFERINGS = [
  { label: "Buy New ASIC Miners", href: "/buy-asic-miners" },
  { label: "Used ASIC Miners", href: "/used-asic-miners" },
  { label: "Sell ASIC Miners", href: "/sell-asic-miner-india" },
  { label: "Crypto Mining Hardware", href: "/mining-hardware-india" },
  { label: "Mining Accessories", href: "/mining-hardware-india" },
  { label: "Cooling & Noise Solutions", href: "/asic-miner-cooling-noise" },
  { label: "ASIC Miner Profitability", href: "/asic-miner-profitability" },
  { label: "Technical Consultation", href: "/contact" },
] as const;

const PROCESS_STEPS = [
  {
    step: 1,
    icon: Search,
    title: "Machine Inspection",
    description:
      "We begin with a detailed inspection of your ASIC miner to identify visible damage, overheating, dust accumulation, loose connections, and hardware faults.",
  },
  {
    step: 2,
    icon: Microchip,
    title: "Advanced Diagnostics",
    description:
      "Our technicians test hash boards, ASIC chips, control board, PSU, cooling fans, sensors, firmware, and network connectivity to pinpoint the failure.",
  },
  {
    step: 3,
    icon: Wrench,
    title: "Professional Repair",
    description:
      "Faulty components are repaired or replaced using quality spare parts. Chip-level repairs are performed wherever possible for cost-effective results.",
  },
  {
    step: 4,
    icon: ClipboardCheck,
    title: "Performance Testing",
    description:
      "Every miner undergoes comprehensive testing for hashrate, power draw, temperature stability, fan performance, and connectivity before return.",
  },
] as const;

export function AsicMinerRepairPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-ink-950">
        <div className="absolute inset-0">
          <Image
            src="/images/site/hero.png"
            alt="ASIC Miner Repair Service in India | CryptoMineHub"
            fill
            className="object-cover opacity-25"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/95 to-ink-950/75" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-300">Repair support</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                ASIC Miner Repair Service in India
              </h1>
              <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
                Looking for a trusted ASIC Miner Repair Service in India? Welcome to CryptoMineHub, powered by Rana Global
                Traders — your reliable destination for professional ASIC Miner Repair, Bitcoin Miner Repair, and Crypto Mining
                Hardware Repair.
              </p>
              <p className="mt-4 text-base leading-7 text-white/75">
                Whether you&apos;re facing hardware failures, reduced hashrate, overheating issues, or damaged hash boards, our
                experienced technicians restore your mining equipment with precision and care.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="#repair-form">Request repair</Button>
                <Button href="/contact" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
                  Contact our team
                </Button>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
              <Image
                src={ABOUT_IMAGES.repair}
                alt="Professional ASIC Miner Repair India"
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
        <div className="mx-auto max-w-4xl space-y-4 text-base leading-7 text-ink-600 sm:text-lg sm:leading-8">
          <p>
            Cryptocurrency mining machines operate continuously under heavy workloads, making them susceptible to wear and tear
            over time. Even minor faults such as cooling fan failures, firmware issues, or unstable power supplies can significantly
            affect mining performance and profitability.
          </p>
          <p>
            At CryptoMineHub, we provide comprehensive repair solutions for individual miners, businesses, and commercial mining
            farms across India, helping customers minimize downtime and maximize the lifespan of their mining hardware.
          </p>
          <p>
            Our expertise covers a wide range of ASIC miners, Bitcoin mining machines, and crypto miners from leading manufacturers
            including Bitmain Antminer, MicroBT WhatsMiner, AvalonMiner, Goldshell, Jasminer, and iBeLink. Every repair begins with
            a detailed diagnostic process to identify the exact cause of the issue before recommending the most effective repair
            solution.
          </p>
        </div>
      </Section>

      {/* Complete repair solutions */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Complete solutions</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Complete ASIC Miner Repair Solutions</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              We understand that every mining machine is a valuable investment. Our goal is to restore your miner to optimal working
              condition while ensuring long-term reliability and stable mining performance.
            </p>
            <p className="mt-4 font-semibold text-ink-950">Our ASIC Repair Services include:</p>
            <BulletGrid items={REPAIR_SERVICES} />
            <p className="mt-6 text-base leading-7 text-ink-600">
              Whether you own a single Bitcoin miner or manage hundreds of mining machines, our technicians use professional
              diagnostic tools and proven repair techniques to ensure dependable results.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 shadow-card">
            <Image
              src={ABOUT_IMAGES.repair}
              alt="Bitcoin Miner Repair Service"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </Section>

      {/* Common problems */}
      <Section className="py-10 sm:py-12 lg:py-14" eyebrow="Issues we fix" title="Common ASIC Miner Problems We Repair">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div>
            <p className="text-base leading-7 text-ink-600">
              ASIC miners can develop various hardware and software issues after continuous operation. Our experienced technicians
              regularly repair machines affected by:
            </p>
            <BulletGrid items={COMMON_PROBLEMS} />
            <p className="mt-6 text-base leading-7 text-ink-600">
              If your Bitcoin mining machine has stopped mining efficiently or your crypto miner is showing error messages, our team
              can quickly diagnose the problem and recommend the best repair solution.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <ServiceCard icon={Cpu} title="Hash board repair">
              Professional ASIC hash board repair with chip-level diagnostics and component replacement.
            </ServiceCard>
            <ServiceCard icon={Zap} title="PSU repair">
              Power supply troubleshooting, replacement, and voltage stability checks for reliable operation.
            </ServiceCard>
            <ServiceCard icon={Fan} title="Cooling repair">
              Fan replacement, overheating resolution, and thermal management optimization.
            </ServiceCard>
            <ServiceCard icon={Microchip} title="Firmware support">
              Firmware installation, updates, and network connectivity troubleshooting.
            </ServiceCard>
          </div>
        </div>
      </Section>

      {/* Brands */}
      <Section className="border-y border-slate-100 bg-white py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Brands we service</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">ASIC Miner Brands We Repair</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              CryptoMineHub provides professional repair services for most major cryptocurrency mining brands.
            </p>
            <p className="mt-4 font-semibold text-ink-950">Our repair expertise includes:</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {REPAIR_BRANDS.map((brand) => (
                <Link
                  key={brand.name}
                  href={brand.href}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-center text-sm font-semibold text-ink-800 transition hover:border-brand-200 hover:bg-brand-50/50 hover:text-brand-700"
                >
                  {brand.name}
                </Link>
              ))}
            </div>
          </div>
          <Card className="border-slate-200 p-5 sm:p-6">
            <p className="text-base leading-7 text-ink-600">
              From the latest generation mining machines to older ASIC models, we have the technical expertise to repair and maintain
              a wide range of cryptocurrency mining equipment.
            </p>
            <p className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Specialized repairs</p>
            <h3 className="mt-2 text-lg font-semibold text-ink-950">Popular repair services</h3>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {REPAIR_SPECIALTIES.slice(0, -1).map((label) => (
                <li
                  key={label}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm font-medium text-ink-800"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-600" />
                  <span className="leading-snug">{label}</span>
                </li>
              ))}
              <li className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm font-medium text-ink-800 sm:col-span-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-600" />
                <span className="leading-snug">{REPAIR_SPECIALTIES[REPAIR_SPECIALTIES.length - 1]}</span>
              </li>
            </ul>
            <Button href="#repair-form" className="mt-6">
              Request repair
            </Button>
          </Card>
        </div>
      </Section>

      {/* Process */}
      <Section className="bg-slate-50/70 py-10 sm:py-12 lg:py-14" eyebrow="How it works" title="Our ASIC Miner Repair Process">
        <p className="mb-8 max-w-3xl text-base leading-7 text-ink-600">
          Every repair follows a systematic process to ensure accuracy and transparency.
        </p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item) => (
            <Card key={item.step} className="h-full p-6">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Step {item.step}</span>
              <span className="mt-4 grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <item.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-base font-semibold text-ink-950">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-600">{item.description}</p>
            </Card>
          ))}
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="font-semibold text-ink-950">Advanced diagnostics cover:</p>
            <BulletGrid items={DIAGNOSTIC_COMPONENTS} />
          </div>
          <div>
            <p className="font-semibold text-ink-950">Quality checks before return:</p>
            <BulletGrid items={QUALITY_CHECKS} />
            <p className="mt-4 text-sm leading-6 text-ink-600">
              Only after successfully passing our quality checks is the miner considered ready for return.
            </p>
          </div>
        </div>
      </Section>

      {/* Repair form */}
      <div id="repair-form">
        <Section
          className="py-10 sm:py-12 lg:py-14"
          eyebrow="Schedule diagnosis"
          title="Request ASIC Miner Repair"
          description="Share your miner details and issue description. Our technicians will review your request and respond with a diagnosis plan and repair estimate."
        >
          <RepairRequestForm />
        </Section>
      </div>

      {/* Why choose */}
      <Section className="border-y border-slate-100 bg-white py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Why CryptoMineHub</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
              Why Choose CryptoMineHub for ASIC Miner Repair?
            </h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              CryptoMineHub is more than just a repair service provider. Powered by Rana Global Traders, we bring over three years
              of experience in the cryptocurrency mining industry and have been actively involved in the buying, selling, and
              repairing of ASIC miners since February 2025.
            </p>
            <p className="mt-4 font-semibold text-ink-950">Customers across India trust us because we offer:</p>
            <BulletGrid items={WHY_CHOOSE} />
            <p className="mt-6 text-base leading-7 text-ink-600">
              Our objective is to help miners reduce downtime, improve mining efficiency, and extend the operational life of their
              equipment through reliable repair and maintenance solutions.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <ServiceCard icon={Timer} title="Fast turnaround">
              Clear diagnosis timelines and efficient repair workflows to minimize mining downtime.
            </ServiceCard>
            <ServiceCard icon={ShieldCheck} title="Transparent process">
              Upfront communication on faults, parts, and repair estimates before work begins.
            </ServiceCard>
            <ServiceCard icon={BadgeCheck} title="Quality parts">
              Genuine and compatible spare parts for dependable long-term performance.
            </ServiceCard>
            <ServiceCard icon={Headphones} title="Pan India support">
              Repair and technical consultation for miners across India.
            </ServiceCard>
          </div>
        </div>
      </Section>

      {/* Maintenance & parts */}
      <Section className="bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Preventive care</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
              Preventive Maintenance &amp; Genuine Spare Parts
            </h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Regular maintenance is one of the best ways to improve the lifespan and performance of your ASIC miner. In addition to
              repair services, we help customers maintain their mining machines with preventive maintenance and quality replacement
              parts.
            </p>
            <p className="mt-4 font-semibold text-ink-950">Our maintenance services include:</p>
            <BulletGrid items={MAINTENANCE_SERVICES} />
          </div>
          <div>
            <p className="font-semibold text-ink-950">We also provide genuine mining spare parts, including:</p>
            <BulletGrid items={SPARE_PARTS} />
            <p className="mt-6 text-base leading-7 text-ink-600">
              Using quality replacement parts helps maintain stable hashrates, reduce hardware failures, and improve overall mining
              performance.
            </p>
            <Button href="/mining-hardware-india" variant="secondary" className="mt-6">
              Browse mining hardware
            </Button>
          </div>
        </div>
      </Section>

      {/* More than repair */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Complete mining partner</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">More Than Just Repair Services</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              CryptoMineHub is your complete cryptocurrency mining partner. Alongside ASIC Miner Repair Services in India, we
              support miners with hardware sourcing, maintenance, profitability planning, and end-to-end technical consultation.
            </p>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Whether you&apos;re upgrading your mining setup, replacing damaged hardware, or building a new mining farm, our experts
              are here to support every stage of your cryptocurrency mining journey.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/buy-asic-miners">Browse new miners</Button>
              <Button href="/contact" variant="secondary">
                Get consultation
              </Button>
            </div>
          </div>
          <Card className="border-slate-200 p-5 sm:p-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">We also provide</p>
            <h3 className="mt-2 text-lg font-semibold text-ink-950">Explore mining services</h3>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {MORE_OFFERINGS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="flex h-full items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm font-semibold text-ink-800 transition hover:border-brand-200 hover:bg-brand-50/40 hover:text-brand-700"
                  >
                    <span className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-600" />
                      <span className="leading-snug">{item.label}</span>
                    </span>
                    <ChevronRight className="h-4 w-4 shrink-0 text-ink-400" />
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      {/* FAQ */}
      <Section className="border-t border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14" eyebrow="FAQ" title="Frequently Asked Questions">
        <RepairFaq />
      </Section>

      {/* CTA */}
      <Section className="border-t border-slate-200 bg-ink-950 py-14 text-white sm:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Restore Your Mining Performance with CryptoMineHub</h2>
          <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
            Don&apos;t let hardware failures reduce your mining profits. Whether your machine requires ASIC Miner Repair, Bitcoin
            Miner Repair, Hash Board Repair, or complete Mining Hardware Repair, CryptoMineHub provides reliable, transparent, and
            professional solutions across India.
          </p>
          <p className="mt-4 text-base leading-7 text-white/75">
            Contact our experts today to schedule a diagnosis, receive a repair estimate, and get your mining equipment back to
            peak performance. With technical expertise, genuine spare parts, and nationwide support, CryptoMineHub is your trusted
            partner for ASIC Miner Repair Services in India.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="#repair-form">Request repair</Button>
            <Button href="/contact" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
              Contact our experts
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
