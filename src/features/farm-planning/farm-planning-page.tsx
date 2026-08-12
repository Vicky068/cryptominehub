import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  Cpu,
  DollarSign,
  LayoutGrid,
  Network,
  Plug,
  ShieldCheck,
  Thermometer,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { FarmPlanningConsultationForm } from "@/features/farm-planning/farm-planning-consultation-form";
import { FarmPlanningFaq } from "@/features/farm-planning/farm-planning-faq";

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
    <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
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

const PLANNING_PROBLEMS = [
  "High electricity bills",
  "Frequent miner shutdowns",
  "Overheating issues",
  "Reduced hashrate",
  "Hardware failures",
  "Poor ventilation",
  "Limited expansion capability",
  "Higher maintenance costs",
] as const;

const PLANNING_SERVICES = [
  {
    icon: Cpu,
    title: "ASIC Miner Selection",
    description:
      "Selecting the right mining hardware is one of the most important decisions. We help you choose miners based on cryptocurrency, hashrate, power efficiency, budget, ROI, mining algorithm, and future scalability.",
    items: [
      "Cryptocurrency to be mined",
      "Hashrate requirements",
      "Power efficiency",
      "Budget",
      "Return on Investment (ROI)",
      "Mining algorithm",
      "Future scalability",
    ],
    footer:
      "Whether you're purchasing Bitmain Antminer, MicroBT WhatsMiner, AvalonMiner, Goldshell, or Jasminer, we recommend the best solution for your goals.",
    href: "/buy-asic-miners",
    linkLabel: "Browse ASIC miners",
  },
  {
    icon: Plug,
    title: "Electrical Infrastructure Planning",
    description: "Power is the backbone of every mining farm. A properly designed electrical system improves safety and keeps miners running efficiently.",
    items: [
      "Load calculation",
      "Power distribution design",
      "Circuit breaker selection",
      "Industrial wiring recommendations",
      "Power supply compatibility",
      "Surge protection",
      "Earthing recommendations",
      "Future expansion planning",
    ],
    href: "/guides/mining-power-supply-guide",
    linkLabel: "Power supply guide",
  },
  {
    icon: Thermometer,
    title: "Cooling & Ventilation Design",
    description:
      "ASIC miners operate continuously and generate significant heat. Without proper airflow, mining performance decreases and hardware lifespan is reduced.",
    items: [
      "Air cooling systems",
      "Exhaust fan placement",
      "Fresh air intake",
      "Hot air management",
      "Industrial ventilation",
      "Dust control",
      "Temperature monitoring",
      "Noise reduction strategies",
    ],
    footer: "Efficient cooling improves miner stability while reducing maintenance costs.",
    href: "/guides/asic-miner-cooling-guide",
    linkLabel: "Cooling guide",
  },
  {
    icon: LayoutGrid,
    title: "Mining Farm Layout Design",
    description:
      "A well-organized mining farm improves airflow, maintenance, and future expansion. Proper layout planning helps maximize available space while improving cooling efficiency.",
    items: [
      "Rack positioning",
      "Cable management",
      "Maintenance pathways",
      "Equipment spacing",
      "Airflow direction",
      "Network equipment placement",
      "Security considerations",
    ],
    href: "/guides/mining-room-ventilation",
    linkLabel: "Ventilation guide",
  },
  {
    icon: Network,
    title: "Network & Internet Planning",
    description: "Reliable internet connectivity is essential for uninterrupted cryptocurrency mining.",
    items: [
      "High-speed broadband",
      "Enterprise-grade routers",
      "Network switches",
      "Ethernet infrastructure",
      "Backup internet options",
      "Remote monitoring solutions",
    ],
  },
  {
    icon: DollarSign,
    title: "Mining Farm Cost Estimation",
    description:
      "Before investing, it's important to understand the total cost of ownership. This allows you to plan your investment with greater confidence.",
    items: [
      "ASIC miner investment",
      "Electrical infrastructure",
      "Cooling equipment",
      "Mining racks",
      "Networking equipment",
      "Installation expenses",
      "Maintenance costs",
      "Operating expenses",
      "Expansion budget",
    ],
    href: "/guides/mining-farm-cost-india",
    linkLabel: "Mining farm cost guide",
  },
] as const;

const FARM_TYPES = [
  {
    icon: Building2,
    title: "Home Mining Setup",
    description: "Perfect for beginners starting with 1–5 ASIC miners.",
  },
  {
    icon: Building2,
    title: "Small Mining Farms",
    description: "Ideal for investors operating 5–20 miners.",
  },
  {
    icon: Building2,
    title: "Medium Commercial Mining Farms",
    description: "Designed for businesses managing 20–100 ASIC miners.",
  },
  {
    icon: Building2,
    title: "Large Industrial Mining Farms",
    description: "Custom planning for high-capacity cryptocurrency mining facilities.",
  },
] as const;

const PLANNING_STEPS = [
  {
    step: "Step 1",
    title: "Requirement Analysis",
    description: "We understand your mining goals, investment budget, and expansion plans.",
  },
  {
    step: "Step 2",
    title: "Hardware Selection",
    description: "We recommend the most suitable ASIC miners and supporting equipment.",
  },
  {
    step: "Step 3",
    title: "Infrastructure Planning",
    description: "We design electrical, cooling, networking, and rack layouts.",
  },
  {
    step: "Step 4",
    title: "Cost & ROI Estimation",
    description: "We estimate setup costs, operational expenses, and profitability.",
  },
  {
    step: "Step 5",
    title: "Installation Guidance",
    description: "Our team provides technical guidance during setup and deployment.",
  },
  {
    step: "Step 6",
    title: "Ongoing Support",
    description: "We continue assisting with upgrades, maintenance, troubleshooting, and expansion.",
  },
] as const;

const TRUST_POINTS = [
  "Expert Mining Farm Planning",
  "Genuine ASIC Miners",
  "Used ASIC Miners",
  "Crypto Mining Hardware",
  "Bitcoin Mining Machines",
  "Professional ASIC Miner Repair Services",
  "Mining Farm Consultation",
  "Power & Cooling Recommendations",
  "Pan-India Delivery",
  "Technical Support",
  "Transparent Guidance",
  "Scalable Solutions",
] as const;

const RESOURCE_LINKS = [
  { label: "Buy ASIC Miners in India", href: "/buy-asic-miners" },
  { label: "Used ASIC Miners", href: "/used-asic-miners" },
  { label: "Crypto Mining Hardware", href: "/mining-hardware-india" },
  { label: "Mining Farm Cost in India", href: "/guides/mining-farm-cost-india" },
  { label: "ASIC Miner Profitability", href: "/asic-miner-profitability" },
  { label: "ASIC Miner Repair Service", href: "/asic-miner-repair-india" },
  { label: "Mining Power Supply Guide", href: "/guides/mining-power-supply-guide" },
  { label: "ASIC Miner Cooling Guide", href: "/guides/asic-miner-cooling-guide" },
  { label: "Mining Room Ventilation Guide", href: "/guides/mining-room-ventilation" },
  { label: "Contact Us", href: "/contact" },
] as const;

export function FarmPlanningPage() {
  return (
    <div className="min-h-screen bg-slate-50/50">
      <section className="relative overflow-hidden border-b border-slate-200 bg-ink-950">
        <div className="absolute inset-0">
          <Image
            src="/images/site/hero.png"
            alt="Professional crypto mining farm planning with ASIC miners, electrical infrastructure, cooling systems, mining racks, and Bitcoin mining farm layout in India"
            fill
            className="object-cover opacity-30"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/95 to-ink-950/75" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-300">Mining Farm Planning</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Professional Crypto Mining Farm Planning &amp; Setup Services in India
          </h1>
          <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
            Building a successful cryptocurrency mining farm requires much more than purchasing ASIC miners. Proper mining farm
            planning ensures your investment delivers maximum performance, higher profitability, lower operating costs, and
            long-term scalability.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#consultation">Book consultation</Button>
            <Button href="/guides/mining-farm-cost-india" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
              Mining farm cost guide
            </Button>
          </div>
        </div>
      </section>

      <Section className="border-b border-slate-200/80 bg-white py-10 sm:py-12 lg:py-14">
        <p className="text-base leading-7 text-ink-600">
          At CryptoMineHub, we provide end-to-end crypto mining farm planning services for individuals, startups, businesses, and
          large-scale investors across India. Whether you&apos;re planning a small Bitcoin mining setup with a few ASIC miners or a
          commercial mining facility with hundreds of machines, our experts help you design an efficient, reliable, and future-ready
          mining infrastructure.
        </p>
        <p className="mt-4 text-base leading-7 text-ink-600">
          From selecting the right ASIC miners and calculating power requirements to designing cooling systems, ventilation,
          electrical layouts, and mining rack configurations, we provide complete consultation tailored to your mining goals. Proper
          planning significantly improves uptime, hardware lifespan, and mining profitability. Large-scale mining farms rely on
          careful planning for power, cooling, monitoring, and infrastructure to maintain efficiency and uptime.
        </p>
      </Section>

      <Section className="border-b border-slate-200/80 bg-slate-50/70 py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Why planning matters</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Why Is Mining Farm Planning Important?</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">A poorly planned mining farm can lead to:</p>
        <ProblemGrid items={PLANNING_PROBLEMS} />
        <p className="mt-6 text-base leading-7 text-ink-600">
          Professional planning helps eliminate these challenges before your mining operation begins.
        </p>
      </Section>

      <Section className="border-b border-slate-200/80 bg-white py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Services</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Our Mining Farm Planning Services</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          We provide complete planning and consultation services for every stage of your cryptocurrency mining project.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {PLANNING_SERVICES.map((service) => (
            <Card key={service.title} className="flex h-full flex-col p-6 sm:p-8">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <service.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-xl font-semibold text-ink-950">{service.title}</h3>
              <p className="mt-3 text-base leading-7 text-ink-600">{service.description}</p>
              <BulletGrid items={service.items} className="mt-4 grid gap-2" />
              {"footer" in service && service.footer ? (
                <p className="mt-4 text-base leading-7 text-ink-600">{service.footer}</p>
              ) : null}
              {"href" in service && service.href ? (
                <Link href={service.href} className="mt-4 text-sm font-semibold text-brand-600 hover:underline">
                  {service.linkLabel} →
                </Link>
              ) : null}
            </Card>
          ))}
        </div>
      </Section>

      <Section className="border-b border-slate-200/80 bg-slate-50/70 py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Farm types</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Mining Farms We Help Plan</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">We provide planning services for projects of all sizes.</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {FARM_TYPES.map((farm) => (
            <Card key={farm.title} className="p-6 sm:p-8">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <farm.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-xl font-semibold text-ink-950">{farm.title}</h3>
              <p className="mt-3 text-base leading-7 text-ink-600">{farm.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="border-b border-slate-200/80 bg-white py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Process</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Our Mining Farm Planning Process</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          Our consultation follows a structured process to ensure every aspect of your mining operation is optimized.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PLANNING_STEPS.map((step) => (
            <Card key={step.title} className="p-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">{step.step}</p>
              <h3 className="mt-2 text-lg font-semibold text-ink-950">{step.title}</h3>
              <p className="mt-3 text-base leading-7 text-ink-600">{step.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="border-b border-slate-200/80 bg-slate-50/70 py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Why us</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Why Choose CryptoMineHub?</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          Powered by Rana Global Traders, CryptoMineHub combines industry knowledge with practical experience to help miners across
          India build efficient cryptocurrency mining operations.
        </p>
        <p className="mt-4 text-base font-semibold text-ink-950">Why Customers Trust Us</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_POINTS.map((point) => (
            <div
              key={point}
              className="flex items-start gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-base leading-6 text-ink-700"
            >
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
              <span>{point}</span>
            </div>
          ))}
        </div>
        <p className="mt-6 text-base leading-7 text-ink-600">
          Whether you&apos;re investing in your first ASIC miner or developing a commercial mining facility, we help you make
          informed decisions that support long-term success.
        </p>
      </Section>

      <Section className="border-b border-slate-200/80 bg-white py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">FAQ</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Frequently Asked Questions</h2>
        <div className="mt-8">
          <FarmPlanningFaq />
        </div>
      </Section>

      <Section className="border-b border-slate-200/80 bg-slate-50/70 py-12 sm:py-16 lg:py-20">
        <Card className="border-slate-200 bg-white p-6 sm:p-8 lg:p-10">
          <h2 className="text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Start Planning Your Mining Farm Today</h2>
          <p className="mt-4 text-base leading-7 text-ink-600">
            A successful mining operation begins with proper planning. Whether you&apos;re building a Bitcoin mining farm for personal
            investment or launching a commercial cryptocurrency mining business, CryptoMineHub provides the expertise needed to design
            a reliable and profitable setup.
          </p>
          <p className="mt-4 text-base leading-7 text-ink-600">
            Contact our team today to discuss your mining project and receive a customized mining farm planning consultation.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#consultation">Book consultation</Button>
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
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Request a Mining Farm Planning Consultation</h2>
          <p className="mt-4 text-base leading-7 text-ink-600">
            Share your location, available power, and planned miner models. Our team will advise on electrical infrastructure, cooling,
            layout, and cost planning.
          </p>
          <div className="mt-8">
            <FarmPlanningConsultationForm />
          </div>
        </Section>
      </div>
    </div>
  );
}
