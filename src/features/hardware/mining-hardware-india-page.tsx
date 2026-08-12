import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Headphones,
  Package,
  ShieldCheck,
  Truck,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { PartsListing } from "@/features/parts/parts-listing";
import { ABOUT_IMAGES } from "@/features/about/about-ui";

function BulletGrid({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-sm leading-6 text-ink-600 sm:text-base">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function BenefitCard({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: React.ReactNode }) {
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

const HARDWARE_COLLECTION = [
  "ASIC Miners",
  "Bitcoin Mining Machines",
  "Crypto Miner Machines",
  "Used ASIC Miners",
  "Power Supply Units (PSU)",
  "Hash Boards",
  "Control Boards",
  "Cooling Fans",
  "Heatsinks",
  "Cables & Connectors",
  "Mining Accessories",
  "Replacement Parts",
] as const;

const TRUSTED_BRANDS = [
  { name: "Bitmain Antminer", href: "/brands/bitmain-antminer" },
  { name: "MicroBT WhatsMiner", href: "/brands/whatsminer" },
  { name: "AvalonMiner", href: "/brands/canaan-avalon" },
  { name: "Goldshell", href: "/brands/goldshell" },
  { name: "Jasminer", href: "/brands/jasminer" },
  { name: "iBeLink", href: "/brands/ibelink" },
] as const;

const WHY_CHOOSE = [
  "Genuine Mining Hardware",
  "Latest ASIC Mining Machines",
  "Competitive Prices",
  "Technical Consultation",
  "Pan India Delivery",
  "Professional ASIC Miner Repair",
  "Genuine Spare Parts",
  "Trusted Customer Support",
  "Secure Transactions",
] as const;

const SETUP_TYPES = [
  "Home Mining Setups",
  "Commercial Mining Farms",
  "Bitcoin Mining",
  "Litecoin Mining",
  "Dogecoin Mining",
  "Kaspa Mining",
  "Alephium Mining",
  "Cryptocurrency Mining Businesses",
] as const;

const MORE_OFFERINGS = [
  { label: "New ASIC Miners", href: "/buy-asic-miners" },
  { label: "Used ASIC Miners", href: "/used-asic-miners" },
  { label: "Bitcoin Miners", href: "/buy-asic-miners" },
  { label: "Crypto Mining Machines", href: "/buy-asic-miners" },
  { label: "Mining Accessories", href: "#hardware-catalog" },
  { label: "ASIC Miner Repair Services", href: "/asic-miner-repair-india" },
  { label: "Buy & Sell ASIC Miners", href: "/sell-asic-miner-india" },
  { label: "Technical Consultation", href: "/contact" },
] as const;

const INTERNAL_LINKS = [
  { label: "Buy ASIC Miners", href: "/buy-asic-miners" },
  { label: "Used ASIC Miners", href: "/used-asic-miners" },
  { label: "Sell ASIC Miner", href: "/sell-asic-miner-india" },
  { label: "ASIC Miner Repair Services", href: "/asic-miner-repair-india" },
  { label: "Mining Accessories", href: "#hardware-catalog" },
  { label: "About CryptoMineHub", href: "/about-cryptominehub" },
  { label: "Contact Us", href: "/contact" },
] as const;

export function MiningHardwareIndiaPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-ink-950">
        <div className="absolute inset-0">
          <Image
            src="/images/site/hero.png"
            alt="Mining Hardware in India | Crypto Mining Hardware by CryptoMineHub"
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
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-300">Parts & accessories</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Mining Hardware in India
              </h1>
              <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
                Looking for premium mining hardware in India? Welcome to CryptoMineHub, your trusted destination for
                high-performance crypto mining hardware, ASIC mining hardware, Bitcoin mining hardware, and professional
                cryptocurrency mining equipment. Powered by Rana Global Traders, we provide genuine mining hardware solutions for
                beginners, professional miners, and commercial mining farms across India.
              </p>
              <p className="mt-4 text-base leading-7 text-white/75">
                Whether you&apos;re planning to build your first mining setup or expand an existing operation, our collection
                includes everything you need—from ASIC miners and Bitcoin mining machines to power supplies, cooling systems,
                control boards, hash boards, and other essential mining accessories.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="#hardware-catalog">Browse hardware</Button>
                <Button href="/contact" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
                  Get expert advice
                </Button>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
              <Image
                src={ABOUT_IMAGES.hardware}
                alt="ASIC Mining Hardware Collection"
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
            At CryptoMineHub, we focus on delivering reliable products, expert guidance, and dependable after-sales support to help
            you build an efficient and profitable mining operation.
          </p>
        </div>
      </Section>

      {/* Complete solutions */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Complete solutions</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
              Complete Crypto Mining Hardware Solutions
            </h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              A successful mining operation depends on more than just an ASIC miner. Reliable crypto mining hardware includes the
              components that keep your mining equipment operating efficiently and consistently.
            </p>
            <p className="mt-4 font-semibold text-ink-950">Our mining hardware collection includes:</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {HARDWARE_COLLECTION.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm leading-6 text-ink-600 sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-base leading-7 text-ink-600">
              Whether you need a complete mining solution or replacement hardware, CryptoMineHub provides quality products sourced
              from trusted manufacturers.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 shadow-card lg:sticky lg:top-24">
            <Image
              src={ABOUT_IMAGES.repair}
              alt="ASIC Miner Parts and Accessories"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </Section>

      {/* Brands + product catalog */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="mb-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Industry-leading brands</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
              High-Performance ASIC Mining Hardware
            </h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Our inventory includes industry-leading ASIC mining hardware designed for high hashrates, energy efficiency, and
              long-term performance.
            </p>
            <p className="mt-4 text-base leading-7 text-ink-600">
              We supply mining hardware from globally recognized brands trusted by cryptocurrency miners worldwide for their
              durability, reliability, and consistent mining performance.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {TRUSTED_BRANDS.map((brand) => (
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
        <PartsListing id="hardware-catalog" />
      </Section>

      {/* Why choose */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Trusted supplier</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
              Why Choose CryptoMineHub for Mining Hardware?
            </h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Choosing the right mining hardware supplier is essential for long-term mining success. At CryptoMineHub, we focus on
              delivering genuine products, expert guidance, and dependable support that help miners build reliable operations.
            </p>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Whether you&apos;re searching for a miner machine, crypto mining hardware, or a complete mining solution, our experts
              help you choose equipment that matches your mining goals and budget.
            </p>
            <p className="mt-6 font-semibold text-ink-950">We offer:</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {WHY_CHOOSE.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm leading-6 text-ink-600 sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:sticky lg:top-24 lg:self-start">
            <BenefitCard icon={BadgeCheck} title="Genuine hardware">
              Authentic ASIC mining machines, spare parts, and accessories from trusted manufacturers.
            </BenefitCard>
            <BenefitCard icon={Cpu} title="Expert consultation">
              Compare hashrate, efficiency, and compatibility before you invest in mining equipment.
            </BenefitCard>
            <BenefitCard icon={Truck} title="Pan-India delivery">
              Secure nationwide shipping for miners, PSUs, hash boards, fans, and mining accessories.
            </BenefitCard>
            <BenefitCard icon={Wrench} title="Repair & spare parts">
              Professional ASIC miner repair with genuine replacement parts and after-sales support.
            </BenefitCard>
          </div>
        </div>
        <p className="mt-8 max-w-4xl text-base leading-7 text-ink-600">
          Our experienced team helps customers compare mining hardware based on hashrate, power efficiency, supported algorithms,
          compatibility, and expected return on investment — ensuring you invest in equipment best suited to your mining operation.
        </p>
      </Section>

      {/* Every mining setup */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 shadow-card">
            <Image
              src={ABOUT_IMAGES.miningFarm}
              alt="Professional Mining Hardware"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Every setup</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
              Complete Hardware for Every Mining Setup
            </h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              CryptoMineHub provides hardware suitable for home miners, commercial farms, and cryptocurrency mining businesses
              across multiple algorithms and coin types.
            </p>
            <p className="mt-4 font-semibold text-ink-950">CryptoMineHub provides hardware suitable for:</p>
            <BulletGrid items={SETUP_TYPES} />
            <p className="mt-6 text-base leading-7 text-ink-600">
              If you&apos;re comparing miner hardware prices or planning to invest in new mining equipment, our experienced team
              can recommend hardware based on hashrate, power efficiency, supported algorithms, and expected return on
              investment.
            </p>
          </div>
        </div>
      </Section>

      {/* More than hardware */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">More than hardware</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">More Than Mining Hardware</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              CryptoMineHub is your complete cryptocurrency mining partner. Along with mining hardware, we also provide a full
              range of services to support your operation from purchase through maintenance and upgrades.
            </p>
            <p className="mt-4 text-base leading-7 text-ink-600">
              This allows customers to purchase hardware, maintain their machines, upgrade equipment, and source replacement parts
              from a single trusted supplier.
            </p>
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

      {/* Why CryptoMineHub */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <Card className="overflow-hidden border-slate-200">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
            <div className="p-8 sm:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Why CryptoMineHub?</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
                Powered by Rana Global Traders
              </h2>
              <p className="mt-4 text-base leading-7 text-ink-600">
                Powered by Rana Global Traders, CryptoMineHub brings over three years of experience in the cryptocurrency mining
                industry. Since February 2025, we have specialized in the buying, selling, and repairing of ASIC miners while
                supplying reliable mining hardware to customers across India.
              </p>
              <p className="mt-4 text-base leading-7 text-ink-600">
                From individual miners to commercial mining farms, we are committed to providing quality products, transparent
                pricing, and professional support.
              </p>
              <p className="mt-4 text-base leading-7 text-ink-600">
                Whether you&apos;re looking for crypto mining hardware, Bitcoin mining hardware, or ASIC mining hardware,
                CryptoMineHub offers dependable solutions backed by technical expertise and nationwide service.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {(
                  [
                    [ShieldCheck, "3+ years experience"],
                    [Package, "Genuine products"],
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
                src={ABOUT_IMAGES.india}
                alt="CryptoMineHub Mining Hardware Solutions"
                fill
                className="object-cover"
                sizes="50vw"
              />
            </div>
          </div>
        </Card>

        <Card className="mt-8 border-slate-200 p-5 sm:p-6">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Related pages</p>
          <h3 className="mt-2 text-lg font-semibold text-ink-950">Explore CryptoMineHub</h3>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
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
      </Section>

      {/* CTA */}
      <Section className="border-t border-slate-200 bg-ink-950 py-14 text-white sm:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Start Building Your Mining Setup</h2>
          <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
            Browse our collection of mining hardware, compare specifications, and choose the right equipment for your mining
            operation.
          </p>
          <p className="mt-4 text-base leading-7 text-white/75">
            Whether you need a powerful ASIC miner, reliable Bitcoin mining hardware, or essential mining accessories,
            CryptoMineHub has everything required to help you build an efficient cryptocurrency mining setup.
          </p>
          <p className="mt-4 text-base leading-7 text-white/75">
            Explore our Mining Hardware collection today and power your mining journey with CryptoMineHub.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="#hardware-catalog">Browse hardware catalog</Button>
            <Button href="/buy-asic-miners" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
              Buy ASIC miners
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
