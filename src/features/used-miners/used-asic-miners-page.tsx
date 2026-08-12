import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  CheckCircle2,
  ClipboardCheck,
  IndianRupee,
  Package,
  ShieldCheck,
  TimerReset,
  Truck,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { UsedMinerListing } from "@/features/used-miners/used-miner-listing";
import { ABOUT_IMAGES } from "@/features/about/about-ui";

function BulletGrid({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-sm leading-6 text-ink-600 sm:text-base">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function BenefitCard({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: React.ReactNode }) {
  return (
    <Card className="h-full border-amber-100/80 p-5 sm:p-6">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-amber-50 text-amber-700">
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="mt-4 text-base font-semibold text-ink-950">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-ink-600">{children}</p>
    </Card>
  );
}

const WHY_BUY = [
  "Fully Tested Used ASIC Miners",
  "Genuine Used Bitcoin Mining Machines",
  "Affordable Crypto Miner Machines",
  "Performance-Verified Hardware",
  "Competitive Pricing",
  "Pan India Delivery",
  "Technical Consultation",
  "Professional ASIC Miner Repair Support",
  "After-Sales Assistance",
] as const;

const TRUSTED_BRANDS = [
  { name: "Bitmain Antminer", href: "/brands/bitmain-antminer" },
  { name: "MicroBT WhatsMiner", href: "/brands/whatsminer" },
  { name: "AvalonMiner", href: "/brands/canaan-avalon" },
  { name: "Goldshell", href: "/brands/goldshell" },
  { name: "Jasminer", href: "/brands/jasminer" },
  { name: "iBeLink", href: "/brands/ibelink" },
] as const;

const USED_BENEFITS = [
  "Lower Purchase Cost",
  "Faster Return on Investment",
  "Professionally Tested Machines",
  "Reliable Mining Performance",
  "Energy-Efficient Models Available",
  "Ideal for Beginners and Mining Farms",
  "Access to Premium Mining Hardware at Affordable Prices",
] as const;

const QUALITY_CHECKS = [
  "Hashrate Testing",
  "Power Consumption Verification",
  "Cooling Fan Inspection",
  "Control Board Testing",
  "Hashboard Performance Check",
  "Firmware Verification",
  "Physical Condition Assessment",
  "Stable Mining Performance Testing",
] as const;

const MORE_OFFERINGS = [
  "New ASIC Miners",
  "Bitcoin Miners",
  "Crypto Mining Hardware",
  "Mining Accessories",
  "Power Supplies (PSU)",
  "Hash Boards",
  "Control Boards",
  "Cooling Fans",
  "ASIC Miner Repair Services",
  "Technical Consultation",
] as const;

const WHY_CHOOSE = [
  "Genuine Used ASIC Miners",
  "Affordable Used Crypto Mining Machines",
  "Transparent Pricing",
  "Expert Product Guidance",
  "Nationwide Delivery",
  "Reliable After-Sales Support",
] as const;

export function UsedAsicMinersPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-ink-950">
        <div className="absolute inset-0">
          <Image
            src="/images/site/hero.png"
            alt="Used ASIC Miners in India - CryptoMineHub"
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
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">Used ASIC miner marketplace</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Used ASIC Miners in India
              </h1>
              <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
                Looking for used ASIC miners in India at competitive prices? Welcome to CryptoMineHub, your trusted destination
                for high-quality used ASIC miners, used crypto mining machines, and used Bitcoin mining machines. Powered by Rana
                Global Traders, we help miners across India purchase reliable pre-owned mining hardware that delivers excellent
                performance while keeping investment costs under control.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="#used-miner-listing" className="bg-amber-600 hover:bg-amber-700">
                  Browse used miners
                </Button>
                <Button href="/contact" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
                  Get a free quote
                </Button>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
              <Image
                src="/images/site/hero.png"
                alt="Used Crypto Mining Machine for Sale in India"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <Section className="py-8 sm:py-10 lg:py-12">
        <p className="mx-auto max-w-4xl text-center text-base leading-7 text-ink-600 sm:text-lg sm:leading-8 lg:text-left">
          Our collection of used crypto mining machines is ideal for beginners, experienced miners, and commercial mining farms
          looking for cost-effective cryptocurrency mining solutions. Every miner is thoroughly inspected, tested, and verified
          before being listed for sale, ensuring dependable performance and long-term reliability. Professionally tested and
          refurbished miners are commonly promoted by established ASIC suppliers as a cost-effective entry point into mining.
        </p>
      </Section>

      {/* Why Buy Used */}
      <Section className="border-y border-amber-100/80 bg-amber-50/30 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">Why Buy Used ASIC Miners from CryptoMineHub?</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
              Smart mining starts with verified pre-owned hardware
            </h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Purchasing a used ASIC miner is one of the smartest ways to start or expand your mining operation without paying the
              price of brand-new hardware. Our experienced team carefully checks every machine for hashrate performance, power
              efficiency, cooling performance, and overall operational stability before it reaches our customers.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <BenefitCard icon={ClipboardCheck} title="Fully tested">
              Every used miner is inspected for hashrate, cooling, and stability before listing.
            </BenefitCard>
            <BenefitCard icon={IndianRupee} title="Affordable entry">
              Reduce upfront investment while accessing professional-grade mining hardware.
            </BenefitCard>
            <BenefitCard icon={Truck} title="Pan-India delivery">
              Secure nationwide shipping for used miners across India.
            </BenefitCard>
            <BenefitCard icon={Wrench} title="Repair support">
              Professional ASIC miner repair and after-sales technical assistance.
            </BenefitCard>
          </div>
        </div>
        <div className="mt-10 rounded-2xl border border-amber-100 bg-white p-5 sm:p-6">
          <p className="font-semibold text-ink-950">When you buy from CryptoMineHub, you receive:</p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_BUY.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm leading-6 text-ink-600 sm:text-base">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-8 max-w-4xl text-base leading-7 text-ink-600">
          Whether you&apos;re searching for a used crypto mining machine for sale or planning to upgrade your existing mining setup,
          our team helps you select equipment based on your mining goals, electricity costs, and expected return on investment.
        </p>
      </Section>

      {/* Product listing */}
      <Section className="border-y border-amber-100/80 bg-amber-50/30 py-10 sm:py-12 lg:py-14" eyebrow="Explore Our Used Crypto Mining Machines" title="Verified used miners from trusted brands">
        <div className="mb-8 grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div className="space-y-4 text-base leading-7 text-ink-600">
            <p>
              Browse our growing collection of used crypto mining machines in India from globally trusted manufacturers.
            </p>
            <p>
              Our inventory includes reliable used Bitcoin mining machines and second-hand ASIC miners suitable for mining Bitcoin
              and several other cryptocurrencies. Each product page provides important details such as hashrate, power consumption,
              mining algorithm, condition, and performance specifications to help you make an informed purchase.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {TRUSTED_BRANDS.map((brand) => (
              <Link
                key={brand.name}
                href={brand.href}
                className="rounded-xl border border-amber-100 bg-white px-4 py-3 text-center text-sm font-semibold text-ink-800 transition hover:border-amber-200 hover:bg-amber-50/60 hover:text-amber-800"
              >
                {brand.name}
              </Link>
            ))}
          </div>
        </div>
        <UsedMinerListing id="used-miner-listing" />
      </Section>

      {/* Why choose used */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 shadow-card">
            <Image
              src="/images/site/hero.png"
              alt="Refurbished ASIC Miner in India"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">Why Choose a Used Crypto Mining Machine?</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
              Lower cost, faster ROI, proven performance
            </h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              A used crypto mining machine is an excellent choice for miners who want to reduce their initial investment while still
              benefiting from professional mining hardware.
            </p>
            <p className="mt-4 font-semibold text-ink-950">Benefits include:</p>
            <BulletGrid items={[...USED_BENEFITS]} />
            <p className="mt-6 text-base leading-7 text-ink-600">
              If you&apos;re comparing the used crypto mining machine price with new models, you&apos;ll often find that refurbished
              and well-maintained ASIC miners provide excellent value while maintaining stable mining performance.
            </p>
          </div>
        </div>
      </Section>

      {/* Quality checked */}
      <Section className="border-y border-slate-800 bg-ink-950 py-10 sm:py-12 lg:py-14">
        <div className="mb-8 sm:mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-400">Quality Checked &amp; Ready to Mine</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.08]">
            Every miner inspected before it ships
          </h2>
        </div>
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="text-base leading-7 text-white/75 sm:text-lg">
              At CryptoMineHub, quality comes first. Every used ASIC miner undergoes a detailed inspection before being offered for
              sale.
            </p>
            <p className="mt-4 font-semibold text-white">Our quality check includes:</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {QUALITY_CHECKS.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm leading-6 text-white/75 sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-base leading-7 text-white/75">
              This process helps ensure that every used Bitcoin mining machine and used crypto miner meets our quality standards
              before reaching customers.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {(
              [
                [TimerReset, "Runtime verified"],
                [ShieldCheck, "Condition graded"],
                [BadgeCheck, "Performance tested"],
                [Package, "Ready to deploy"],
              ] as const
            ).map(([Icon, label]) => (
              <div key={label} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-amber-400">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-semibold text-white">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* More offerings */}
      <Section className="bg-slate-50/70 py-10 sm:py-12 lg:py-14" eyebrow="More Than Just Used ASIC Miners" title="Complete cryptocurrency mining solutions">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <p className="text-base leading-7 text-ink-600">
              CryptoMineHub provides complete cryptocurrency mining solutions across India.
            </p>
            <p className="mt-4 font-semibold text-ink-950">Along with used ASIC miners, we also offer:</p>
            <BulletGrid items={[...MORE_OFFERINGS]} />
          </div>
          <div className="space-y-4 text-base leading-7 text-ink-600">
            <p>
              Whether you&apos;re purchasing your first used crypto mining machine in India or expanding a commercial mining
              operation, our experts are here to help you choose the right equipment.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button href="/buy-asic-miners" variant="secondary">
                New ASIC miners
              </Button>
              <Button href="/mining-hardware-india" variant="secondary">
                Mining hardware
              </Button>
              <Button href="/asic-miner-repair-india" variant="secondary">
                Repair services
              </Button>
            </div>
          </div>
        </div>
      </Section>

      {/* Why CryptoMineHub */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <Card className="overflow-hidden border-amber-100">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
            <div className="p-8 sm:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">Why Choose CryptoMineHub?</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
                Powered by Rana Global Traders
              </h2>
              <p className="mt-4 text-base leading-7 text-ink-600">
                Powered by Rana Global Traders, CryptoMineHub brings over three years of cryptocurrency mining industry experience.
                Since February 2025, we have specialized in the buy, sell, exchange, and repair of ASIC miners, serving customers
                throughout India.
              </p>
              <p className="mt-4 font-semibold text-ink-950">Our focus is to provide:</p>
              <BulletGrid items={[...WHY_CHOOSE]} />
              <p className="mt-6 text-base leading-7 text-ink-600">
                Whether you&apos;re looking for a used crypto mining machine, a used Bitcoin mining machine, or a second-hand ASIC
                miner, CryptoMineHub is committed to helping you build a reliable and profitable mining operation.
              </p>
            </div>
            <div className="relative min-h-[16rem] bg-slate-100 lg:min-h-full">
              <Image
                src={ABOUT_IMAGES.repair}
                alt="Tested Used Crypto Miner Machine - CryptoMineHub"
                fill
                className="object-cover"
                sizes="50vw"
              />
            </div>
          </div>
        </Card>
      </Section>

      {/* CTA */}
      <Section className="border-t border-amber-100 bg-ink-950 py-14 text-white sm:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Start Mining for Less</h2>
          <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
            Explore our latest collection of used ASIC miners in India and discover affordable mining hardware that delivers
            dependable performance. Compare specifications, choose the right machine for your budget, and let our experts guide you
            toward the best solution for your mining requirements.
          </p>
          <p className="mt-4 text-base leading-7 text-white/75">
            Browse our Used ASIC Miners today and start your cryptocurrency mining journey with CryptoMineHub.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="#used-miner-listing" className="bg-amber-600 hover:bg-amber-700">
              Browse used ASIC miners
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
