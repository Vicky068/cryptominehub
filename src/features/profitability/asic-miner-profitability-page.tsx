import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Gauge,
  Headphones,
  Home,
  IndianRupee,
  Network,
  Package,
  ShieldCheck,
  TrendingUp,
  Users,
  Wrench,
  Zap,
} from "lucide-react";
import { ComparisonWidget } from "@/components/marketplace/comparison-widget";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { ProfitabilityCalculator } from "@/features/profitability/profitability-calculator";
import { ProfitabilityFaq } from "@/features/profitability/profitability-faq";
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

function FactorCard({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: React.ReactNode }) {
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

const PROFITABILITY_FACTORS = [
  "Hashrate",
  "Power Consumption",
  "Electricity Cost",
  "Mining Difficulty",
  "Cryptocurrency Price",
  "Mining Pool Fees",
  "Hardware Cost",
  "Maintenance Cost",
  "Cooling Requirements",
  "Expected ROI",
] as const;

const BITCOIN_PROFIT_VARIABLES = [
  "Bitcoin Price",
  "Network Difficulty",
  "Electricity Cost",
  "Mining Pool Rewards",
  "ASIC Miner Efficiency",
  "Machine Uptime",
] as const;

const SETUP_COSTS = [
  "ASIC Miner",
  "Power Supply",
  "Electrical Installation",
  "Cooling System",
  "Internet Connection",
  "Mining Rack",
  "Mining Accessories",
  "Maintenance",
] as const;

const HOME_MINING_CHECKS = [
  "Electricity Availability",
  "Noise Levels",
  "Heat Generation",
  "Ventilation",
  "Stable Internet Connection",
  "Power Backup",
] as const;

const BEST_MINER_TRAITS = [
  "High Hashrate",
  "Low Power Consumption",
  "Better Energy Efficiency",
  "Reliable Cooling",
  "Long Operational Life",
  "Strong Resale Value",
  "Lower Maintenance Cost",
] as const;

const IMPROVE_PROFITABILITY = [
  "Choosing energy-efficient ASIC miners",
  "Using reliable power infrastructure",
  "Maintaining proper cooling",
  "Updating firmware",
  "Joining reputable mining pools",
  "Monitoring machine performance",
  "Performing regular maintenance",
] as const;

const WHY_CHOOSE = [
  "New ASIC Miners",
  "Used ASIC Miners",
  "Bitcoin Mining Machines",
  "Crypto Mining Hardware",
  "Mining Accessories",
  "ASIC Miner Repair Services",
  "Mining Consultation",
  "Buy & Sell ASIC Miners",
] as const;

const INTERNAL_LINKS = [
  { label: "Buy ASIC Miners", href: "/buy-asic-miners" },
  { label: "Used ASIC Miners", href: "/used-asic-miners" },
  { label: "Mining Hardware", href: "/mining-hardware-india" },
  { label: "ASIC Miner Repair Services", href: "/asic-miner-repair-india" },
  { label: "Sell ASIC Miner", href: "/sell-asic-miner-india" },
  { label: "Contact Us", href: "/contact" },
] as const;

export function AsicMinerProfitabilityPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-ink-950">
        <div className="absolute inset-0">
          <Image
            src="/images/site/hero.png"
            alt="ASIC Miner Profitability Guide | CryptoMineHub India"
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
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-300">Mining economics guide</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                ASIC Miner Profitability Calculator &amp; Guide
              </h1>
              <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
                Wondering whether an ASIC miner is profitable? Welcome to CryptoMineHub, your trusted source for understanding
                ASIC miner profitability, Bitcoin mining machine profit, and the factors that influence cryptocurrency mining
                returns.
              </p>
              <p className="mt-4 text-base leading-7 text-white/75">
                Whether you&apos;re planning to buy your first ASIC miner, upgrade to a newer Bitcoin mining machine, or compare
                different crypto miner machines, understanding profitability is the most important step before making an investment.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="#profitability-calculator">Open calculator</Button>
                <Button href="/buy-asic-miners" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
                  Browse ASIC miners
                </Button>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
              <Image
                src="/images/site/hero.png"
                alt="ASIC Miner Profitability Calculator and Bitcoin Mining Guide"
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
        <div className="mx-auto max-w-4xl text-base leading-7 text-ink-600 sm:text-lg sm:leading-8">
          <p>
            Our profitability guide helps miners estimate potential earnings by considering real-world variables such as hashrate,
            electricity costs, mining difficulty, cryptocurrency prices, pool fees, hardware efficiency, and operating expenses.
            Mining profitability is dynamic and changes with network conditions and market prices, so any estimate should be treated
            as a projection rather than a guarantee.
          </p>
        </div>
      </Section>

      {/* What is profitability */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Understanding returns</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">What is ASIC Miner Profitability?</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              ASIC miner profitability refers to the estimated income a mining machine can generate after considering operational
              costs. A miner that produces higher hashrates while consuming less electricity generally offers better long-term
              profitability.
            </p>
            <p className="mt-4 font-semibold text-ink-950">When evaluating a mining machine, don&apos;t focus only on daily earnings. Consider:</p>
            <BulletGrid items={PROFITABILITY_FACTORS} />
            <p className="mt-6 text-base leading-7 text-ink-600">
              These factors determine whether a Bitcoin mining machine or crypto miner machine remains profitable over time.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 shadow-card">
            <Image
              src="/images/site/hero.png"
              alt="Bitcoin Mining Machine Profitability in India"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </Section>

      {/* Factors */}
      <Section className="py-10 sm:py-12 lg:py-14" eyebrow="Key variables" title="Factors That Affect Mining Profitability">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <FactorCard icon={Zap} title="1. Electricity Cost">
            Electricity is one of the largest operating expenses in cryptocurrency mining. Lower electricity costs generally improve
            mining profitability and shorten the return on investment period.
          </FactorCard>
          <FactorCard icon={Cpu} title="2. Hashrate">
            Higher hashrates allow mining machines to perform more calculations every second, increasing the likelihood of earning
            mining rewards.
          </FactorCard>
          <FactorCard icon={Gauge} title="3. Machine Efficiency">
            Modern ASIC miners deliver significantly better energy efficiency than older models, allowing miners to generate more
            hashing power while consuming less electricity.
          </FactorCard>
          <FactorCard icon={TrendingUp} title="4. Cryptocurrency Market Price">
            Mining revenue changes with cryptocurrency prices. When Bitcoin or other mineable cryptocurrencies increase in value,
            mining profitability may improve. Conversely, falling market prices can reduce profitability.
          </FactorCard>
          <FactorCard icon={Network} title="5. Network Difficulty">
            As more miners join the blockchain network, mining difficulty increases, which can reduce expected earnings from the
            same machine.
          </FactorCard>
          <FactorCard icon={Users} title="6. Mining Pool Performance">
            Joining an efficient mining pool can improve consistency of rewards compared with solo mining, although pool fees also
            affect net returns.
          </FactorCard>
        </div>
      </Section>

      {/* Calculator */}
      <Section
        className="border-y border-slate-100 bg-white py-10 sm:py-12 lg:py-14"
        eyebrow="Profit estimation"
        title="ASIC Miner Profitability Calculator"
        description="Use our Bitcoin mining profit calculator to compare ASIC miners, estimate crypto mining profit, and model electricity costs before you invest."
      >
        <ProfitabilityCalculator />
      </Section>

      {/* Bitcoin profit */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Daily & monthly returns</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Bitcoin Mining Machine Profit</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">Many users search for:</p>
            <ul className="mt-3 space-y-2 text-base leading-7 text-ink-600">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-brand-600" />
                Bitcoin mining machine profit per day
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-brand-600" />
                Bitcoin mining machine profit per month
              </li>
            </ul>
            <p className="mt-4 text-base leading-7 text-ink-600">
              There is no fixed answer because profitability changes daily based on:
            </p>
            <BulletGrid items={BITCOIN_PROFIT_VARIABLES} />
            <p className="mt-6 text-base leading-7 text-ink-600">
              For this reason, miners should use current profitability calculations instead of relying on fixed earning estimates.
            </p>
            <Button href="#profitability-calculator" className="mt-6">
              Calculate mining profit
            </Button>
          </div>
          <Card className="border-brand-100 bg-gradient-to-br from-brand-50/70 to-white p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">Crypto mining profit estimation tool</p>
            <p className="mt-3 text-base leading-7 text-ink-600">
              Compare revenue, electricity cost, and ROI across popular ASIC miners. Adjust your electricity rate to see how power
              pricing affects net profit per day and payback period.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {["Revenue/day", "Electricity/day", "Net profit/day", "Estimated ROI"].map((label) => (
                <div key={label} className="rounded-xl border border-brand-100 bg-white px-4 py-3 text-sm font-medium text-ink-800">
                  {label}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </Section>

      {/* Setup cost India */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 shadow-card lg:order-2">
            <Image
              src={ABOUT_IMAGES.hardware}
              alt="Crypto Miner Machine Profitability Analysis by CryptoMineHub"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="lg:order-1">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">India setup planning</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Crypto Mining Setup Cost in India</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              If you&apos;re planning a crypto mining setup in India, your investment typically includes:
            </p>
            <BulletGrid items={SETUP_COSTS} />
            <p className="mt-6 text-base leading-7 text-ink-600">
              Choosing efficient hardware and planning your setup carefully can have a major impact on long-term profitability.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/mining-hardware-india" variant="secondary">
                Mining hardware
              </Button>
              <Button href="/mining/farm-planning" variant="secondary">
                Farm planning
              </Button>
            </div>
          </div>
        </div>
      </Section>

      {/* Home mining */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Home mining</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Crypto Miner Machine for Home</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Many beginners search for a crypto miner machine for home before starting cryptocurrency mining.
            </p>
            <p className="mt-4 font-semibold text-ink-950">Before installing a miner at home, consider:</p>
            <BulletGrid items={HOME_MINING_CHECKS} />
            <p className="mt-6 text-base leading-7 text-ink-600">
              Entry-level and lower-power ASIC miners may be more suitable for home environments than industrial mining machines.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <FactorCard icon={Home} title="Home-friendly planning">
              Evaluate noise, heat, and ventilation before placing a miner in a residential space.
            </FactorCard>
            <FactorCard icon={Zap} title="Power readiness">
              Stable electricity and backup power are essential for consistent mining uptime and profitability.
            </FactorCard>
            <FactorCard icon={Gauge} title="Efficiency matters">
              Lower-power, efficient models often deliver better home mining economics than high-wattage farm units.
            </FactorCard>
            <FactorCard icon={Headphones} title="Expert guidance">
              Our team can help you choose hardware suited to home mining conditions in India.
            </FactorCard>
          </div>
        </div>
      </Section>

      {/* Best miner */}
      <Section className="border-y border-slate-100 bg-white py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Hardware selection</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
              Best ASIC Miner for Maximum Profitability
            </h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              The best ASIC miner is not necessarily the one with the highest hashrate.
            </p>
            <p className="mt-4 font-semibold text-ink-950">A profitable miner should offer:</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {BEST_MINER_TRAITS.slice(0, -1).map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm leading-6 text-ink-600 sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <span>{item}</span>
                </li>
              ))}
              <li className="flex items-start gap-2 text-sm leading-6 text-ink-600 sm:col-span-2 sm:text-base">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                <span>{BEST_MINER_TRAITS[BEST_MINER_TRAITS.length - 1]}</span>
              </li>
            </ul>
            <p className="mt-6 text-base leading-7 text-ink-600">
              At CryptoMineHub, we help customers compare mining machines based on both performance and expected operating costs,
              enabling smarter purchasing decisions.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/buy-asic-miners">Browse new miners</Button>
              <Button href="/used-asic-miners" variant="secondary">
                Browse used miners
              </Button>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <FactorCard icon={BadgeCheck} title="Performance vs cost">
              Compare hashrate and efficiency together — not in isolation.
            </FactorCard>
            <FactorCard icon={IndianRupee} title="Operating economics">
              Factor in electricity, cooling, and maintenance when estimating ROI.
            </FactorCard>
            <FactorCard icon={Package} title="New or used">
              Explore new and verified used ASIC miners to match your budget and goals.
            </FactorCard>
            <FactorCard icon={Wrench} title="Lifecycle support">
              Repair and maintenance services help protect long-term mining returns.
            </FactorCard>
          </div>
        </div>
      </Section>

      {/* Improve profitability */}
      <Section className="bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Optimize returns</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Improve Your Mining Profitability</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">You can increase your mining returns by:</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {IMPROVE_PROFITABILITY.slice(0, -1).map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm leading-6 text-ink-600 sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <span>{item}</span>
                </li>
              ))}
              <li className="flex items-start gap-2 text-sm leading-6 text-ink-600 sm:col-span-2 sm:text-base">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                <span>{IMPROVE_PROFITABILITY[IMPROVE_PROFITABILITY.length - 1]}</span>
              </li>
            </ul>
            <p className="mt-6 text-base leading-7 text-ink-600">
              These practices can improve uptime and reduce operating costs over the long term.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#profitability-calculator">Open calculator</Button>
              <Button href="/buy-asic-miners" variant="secondary">
                Browse ASIC miners
              </Button>
            </div>
          </div>
          <Card className="border-slate-200 p-5 sm:p-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Explore next steps</p>
            <h3 className="mt-2 text-lg font-semibold text-ink-950">Related mining services</h3>
            <p className="mt-2 text-sm leading-6 text-ink-600">
              Browse hardware, compare used inventory, get repairs, or sell your existing miners.
            </p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {INTERNAL_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="flex h-full items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm font-semibold text-ink-800 transition hover:border-brand-200 hover:bg-brand-50/40 hover:text-brand-700"
                  >
                    <span className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-600" />
                      <span className="leading-snug">{link.label}</span>
                    </span>
                    <ChevronRight className="h-4 w-4 shrink-0 text-ink-400" />
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      {/* Comparison widget */}
      <Section className="py-10 sm:py-12 lg:py-14" eyebrow="Compare models" title="Side-by-side mining profit comparison">
        <ComparisonWidget />
      </Section>

      {/* Why CryptoMineHub */}
      <Section className="border-y border-slate-100 bg-white py-10 sm:py-12 lg:py-14">
        <Card className="overflow-hidden">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
            <div className="p-8 sm:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Why Choose CryptoMineHub?</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Powered by Rana Global Traders</h2>
              <p className="mt-4 text-base leading-7 text-ink-600">
                Powered by Rana Global Traders, CryptoMineHub has more than three years of experience in the cryptocurrency mining
                industry.
              </p>
              <p className="mt-4 font-semibold text-ink-950">We help customers across India with:</p>
              <BulletGrid items={WHY_CHOOSE} />
              <p className="mt-6 text-base leading-7 text-ink-600">
                Whether you&apos;re purchasing your first miner or expanding a commercial mining operation, our experts help you
                select hardware based on efficiency, performance, and profitability.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {(
                  [
                    [ShieldCheck, "3+ years experience"],
                    [Gauge, "Efficiency focus"],
                    [Headphones, "Expert support"],
                  ] as const
                ).map(([Icon, label]) => (
                  <div key={label} className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-3 text-sm font-medium text-ink-700">
                    <Icon className="h-4 w-4 text-brand-600" />
                    {label}
                  </div>
                ))}
              </div>
            </div>
            <div className="relative min-h-[16rem] bg-slate-100 lg:min-h-full">
              <Image
                src={ABOUT_IMAGES.repair}
                alt="Mining Profit Calculator for ASIC Miners"
                fill
                className="object-cover"
                sizes="50vw"
              />
            </div>
          </div>
        </Card>
      </Section>

      {/* FAQ */}
      <Section className="py-10 sm:py-12 lg:py-14" eyebrow="FAQ" title="Frequently Asked Questions">
        <ProfitabilityFaq />
      </Section>

      {/* CTA */}
      <Section className="border-t border-slate-200 bg-ink-950 py-14 text-white sm:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Start Your Mining Journey</h2>
          <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
            Understanding ASIC miner profitability is the first step toward building a successful mining operation.
          </p>
          <p className="mt-4 text-base leading-7 text-white/75">
            Browse our collection of ASIC miners, compare machine specifications, and get expert guidance from CryptoMineHub to
            choose mining hardware that fits your goals and budget.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/buy-asic-miners">Browse ASIC miners</Button>
            <Button href="#profitability-calculator" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
              Open calculator
            </Button>
            <Button href="/contact" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
              Contact our experts
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
