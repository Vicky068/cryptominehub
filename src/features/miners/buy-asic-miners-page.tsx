import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  CheckCircle2,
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
import { NewMinerListing } from "@/features/miners/new-miner-listing";
import { ABOUT_IMAGES } from "@/features/about/about-ui";

function BulletGrid({ items }: { items: string[] }) {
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

const WHY_BUY = [
  "Genuine New ASIC Miners",
  "High-Performance Bitcoin Mining Machines",
  "Energy-Efficient Crypto Miner Machines",
  "Competitive Pricing",
  "Secure Pan-India Delivery",
  "Expert Product Consultation",
  "Professional ASIC Miner Repair Services",
  "Mining Accessories & Spare Parts",
  "Reliable Customer Support",
] as const;

const TRUSTED_BRANDS = [
  { name: "Bitmain Antminer", href: "/brands/bitmain-antminer" },
  { name: "MicroBT WhatsMiner", href: "/brands/whatsminer" },
  { name: "Canaan AvalonMiner", href: "/brands/canaan-avalon" },
  { name: "Goldshell Miners", href: "/brands/goldshell" },
  { name: "Jasminer", href: "/brands/jasminer" },
  { name: "iBeLink", href: "/brands/ibelink" },
] as const;

const NEW_MINER_BENEFITS = [
  "Higher Hashrate Performance",
  "Improved Power Efficiency",
  "Longer Operational Lifespan",
  "Lower Maintenance Requirements",
  "Better Reliability",
  "Latest Mining Technology",
  "Consistent Mining Performance",
] as const;

const MORE_OFFERINGS = [
  "Used ASIC Miners",
  "Bitcoin Miners",
  "Crypto Mining Hardware",
  "Mining Accessories",
  "Power Supplies",
  "Cooling Solutions",
  "Hash Boards",
  "Control Boards",
  "ASIC Miner Repair Services",
  "Technical Consultation",
] as const;

export function BuyAsicMinersPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-ink-950">
        <div className="absolute inset-0">
          <Image
            src="/images/site/hero.png"
            alt="Buy ASIC Miners in India - Genuine Bitcoin Mining Machines | CryptoMineHub"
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
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-300">New ASIC miner marketplace</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Buy ASIC Miners in India
              </h1>
              <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
                Looking to buy ASIC miners in India from a trusted and reliable supplier? Welcome to CryptoMineHub, your
                one-stop destination for genuine ASIC miners, Bitcoin miners, crypto miner machines, and complete crypto mining
                hardware. Whether you&apos;re a beginner exploring cryptocurrency mining or a professional miner expanding a
                large-scale mining farm, we provide high-performance mining equipment designed to deliver reliability, energy
                efficiency, and long-term profitability.
              </p>
              <p className="mt-4 text-base leading-7 text-white/75">
                If you&apos;re searching for a crypto miner machine, crypto miner machine for home, or a powerful Bitcoin mining
                machine, CryptoMineHub offers genuine mining hardware from globally recognized brands. We help customers across
                India choose the right mining equipment based on performance, power efficiency, and return on investment.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="#new-miner-listing">Browse miners</Button>
                <Button href="/contact" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
                  Get a free quote
                </Button>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
              <Image
                src="/images/site/hero.png"
                alt="Buy ASIC Miner in India - Bitmain Antminer"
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
            At CryptoMineHub, we understand that investing in mining hardware is an important decision. That&apos;s why we carefully
            source our products from globally recognized manufacturers known for innovation and performance. Our inventory includes
            the latest ASIC mining machines from leading brands such as Bitmain Antminer, MicroBT WhatsMiner, Canaan AvalonMiner,
            Goldshell, and Jasminer, giving you access to some of the most trusted mining equipment available in the market.
          </p>
          <p className="mt-4">
            Every crypto miner machine listed on our platform is selected to help customers achieve optimal mining performance while
            maintaining efficient power consumption. Whether you&apos;re mining Bitcoin or other supported cryptocurrencies, we help
            you find the right hardware for your mining goals and budget.
          </p>
        </div>
      </Section>

      {/* Why Buy */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Why Buy ASIC Miners from CryptoMineHub?</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
          Genuine products, expert guidance, reliable support
        </h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          Choosing the right mining hardware supplier is just as important as choosing the right machine. At CryptoMineHub, we focus
          on delivering genuine products, expert guidance, and reliable customer support that help miners make informed decisions.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <BenefitCard icon={BadgeCheck} title="Genuine equipment">
            Authentic ASIC miners and Bitcoin mining machines from trusted global brands.
          </BenefitCard>
          <BenefitCard icon={Cpu} title="Expert consultation">
            Compare hashrate, efficiency, and ROI before you commit to a purchase.
          </BenefitCard>
          <BenefitCard icon={Truck} title="Pan-India delivery">
            Secure nationwide shipping for miners, parts, and mining accessories.
          </BenefitCard>
          <BenefitCard icon={Wrench} title="Repair & support">
            Professional ASIC miner repair and after-sales technical assistance.
          </BenefitCard>
        </div>
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <p className="font-semibold text-ink-950">When you purchase from CryptoMineHub, you benefit from:</p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_BUY.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm leading-6 text-ink-600 sm:text-base">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-8 max-w-4xl space-y-4 text-base leading-7 text-ink-600">
          <p>
            Whether you&apos;re looking for a Bitcoin mining machine, a crypto miner machine, or planning to buy an ASIC miner in
            India, our experienced team helps you select equipment that matches your mining requirements.
          </p>
          <p>
            Our experienced team helps customers compare mining machines based on hashrate, power efficiency, mining algorithm,
            profitability, and operational requirements, ensuring you invest in the equipment best suited to your mining operation.
          </p>
        </div>
      </Section>

      {/* Product listing */}
      <div id="new-miner-listing" className="scroll-mt-24">
        <Section className="py-10 sm:py-12 lg:py-14">
          <div className="mb-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Explore our collection</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">New ASIC Miners in India</h2>
              <p className="mt-4 text-base leading-7 text-ink-600">
                Browse our extensive range of new ASIC miners in India designed for consistent and efficient cryptocurrency mining.
                Whether you need an entry-level crypto miner machine for home or enterprise-grade hardware for commercial mining
                operations, our collection includes models suitable for every type of miner.
              </p>
              <p className="mt-4 text-base leading-7 text-ink-600">
                Our inventory features powerful Bitcoin miners, crypto miners, and advanced crypto miner machines built to support
                high-performance mining while maintaining stable operation.
              </p>
            </div>
            <div className="space-y-4 text-base leading-7 text-ink-600">
              <p>
                Each product page includes detailed specifications such as hashrate, power consumption, supported algorithm, and
                expected performance, helping you make an informed purchasing decision.
              </p>
              <p>
                Whether you are upgrading your existing setup or planning to buy an ASIC miner in India for the first time,
                CryptoMineHub offers reliable mining equipment backed by expert guidance and after-sales support.
              </p>
            </div>
          </div>
          <NewMinerListing />
        </Section>
      </div>

      {/* Trusted brands */}
      <Section className="border-y border-slate-100 bg-white py-10 sm:py-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Trusted ASIC Mining Brands</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
              Partnered with world-leading manufacturers
            </h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              We partner with some of the world&apos;s leading mining hardware manufacturers to provide reliable and efficient
              cryptocurrency mining solutions.
            </p>
            <p className="mt-4 text-base leading-7 text-ink-600">
              These brands are trusted by mining professionals worldwide for their performance, durability, and energy efficiency.
              Whether you&apos;re searching for a Bitcoin mining machine, crypto miner machine, or specialized ASIC mining machine,
              you&apos;ll find a wide selection of genuine products at CryptoMineHub.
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
      </Section>

      {/* Why new */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 shadow-card">
            <Image
              src="/images/site/hero.png"
              alt="New ASIC Miner for Cryptocurrency Mining"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Why Choose a New ASIC Miner?</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
              Latest technology for maximum performance
            </h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Purchasing a new ASIC miner offers several advantages over pre-owned equipment. New mining machines are equipped with
              the latest technology, improved energy efficiency, enhanced cooling systems, and manufacturer-grade components that
              help maximize mining performance and reduce maintenance requirements.
            </p>
            <p className="mt-4 font-semibold text-ink-950">A new Bitcoin mining machine or crypto miner machine typically provides:</p>
            <BulletGrid items={[...NEW_MINER_BENEFITS]} />
            <p className="mt-6 text-base leading-7 text-ink-600">
              Whether you&apos;re searching for a crypto mining machine at a low price or investing in premium mining hardware,
              choosing a genuine ASIC miner ensures long-term performance and better profitability.
            </p>
          </div>
        </div>
      </Section>

      {/* More than miners */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">More Than Just ASIC Miners</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
              Complete cryptocurrency mining solutions
            </h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              CryptoMineHub is more than an online mining equipment store. We provide complete cryptocurrency mining solutions to
              customers across India.
            </p>
          </div>
          <div className="space-y-4 text-base leading-7 text-ink-600">
            <p>
              If you&apos;re planning your crypto mining setup in India, our experts can help you select the right mining equipment,
              accessories, and support services to build an efficient and reliable mining operation.
            </p>
            <p>
              Our goal is to support miners throughout every stage of their mining journey, from selecting the right machine to
              maintaining peak performance over time.
            </p>
          </div>
        </div>
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <p className="font-semibold text-ink-950">In addition to new ASIC miners, we also offer:</p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {MORE_OFFERINGS.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm leading-6 text-ink-600 sm:text-base">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/used-asic-miners" variant="secondary">
            Used ASIC miners
          </Button>
          <Button href="/mining-hardware-india" variant="secondary">
            Mining hardware
          </Button>
          <Button href="/asic-miner-repair-india" variant="secondary">
            Repair services
          </Button>
        </div>
      </Section>

      {/* Why CryptoMineHub */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <Card className="overflow-hidden">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
            <div className="p-8 sm:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Why CryptoMineHub?</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
                Powered by Rana Global Traders
              </h2>
              <p className="mt-4 text-base leading-7 text-ink-600">
                Powered by Rana Global Traders, CryptoMineHub combines over three years of cryptocurrency mining industry experience
                with a customer-first approach. Since February 2025, we have been actively involved in the buy, sell, and repair of
                ASIC miners, helping customers across India build reliable and profitable mining operations.
              </p>
              <p className="mt-4 text-base leading-7 text-ink-600">
                With transparent pricing, genuine products, technical expertise, and nationwide delivery, we have become a trusted
                destination for customers looking to buy ASIC miners in India, invest in Bitcoin miners, purchase quality crypto
                miner machines, and source complete crypto mining hardware.
              </p>
              <p className="mt-4 text-base leading-7 text-ink-600">
                Our experts can also guide customers who want to understand crypto mining setup costs in India, machine selection, and
                mining profitability before making a purchase.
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
                src={ABOUT_IMAGES.repair}
                alt="Professional Crypto Miner Machine support in India"
                fill
                className="object-cover"
                sizes="50vw"
              />
            </div>
          </div>
        </Card>
      </Section>

      {/* CTA */}
      <Section className="border-t border-slate-200 bg-ink-950 py-14 text-white sm:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Start Your Mining Journey Today</h2>
          <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
            Whether you&apos;re searching for a powerful ASIC miner in India, a reliable Bitcoin mining machine, or a high-performance
            crypto miner machine, CryptoMineHub has the products and expertise to help you succeed.
          </p>
          <p className="mt-4 text-base leading-7 text-white/75">
            Browse our latest collection of new ASIC miners, compare specifications, and choose the ideal mining equipment for your
            requirements. If you need assistance selecting the right machine, our experts are ready to provide personalized
            recommendations and technical guidance.
          </p>
          <p className="mt-4 text-base leading-7 text-white/75">
            Start exploring our collection today and power your cryptocurrency mining journey with CryptoMineHub.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="#new-miner-listing">Browse new ASIC miners</Button>
            <Button href="/contact" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
              Contact our experts
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
