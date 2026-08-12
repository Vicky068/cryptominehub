import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BadgeCheck,
  Bitcoin,
  Building2,
  CheckCircle2,
  Cpu,
  Factory,
  Headphones,
  Package,
  ShieldCheck,
  Truck,
  Wrench,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { ComparisonWidget } from "@/components/marketplace/comparison-widget";
import { FeaturedNewMiners, FeaturedUsedMiners } from "@/features/marketplace/featured-inventory";
import { HomeFaq } from "@/features/home/home-faq";
import { ABOUT_IMAGES } from "@/features/about/about-ui";
import { cn } from "@/lib/utils";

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

function CategoryCard({
  title,
  image,
  imageAlt,
  href,
  description,
  bullets,
  bulletLabel,
  icon: Icon,
  accent = "brand",
}: {
  title: string;
  image: string;
  imageAlt: string;
  href: string;
  description: string;
  bullets: string[];
  bulletLabel?: string;
  icon: LucideIcon;
  accent?: "brand" | "amber" | "profit";
}) {
  const accentStyles = {
    brand: "from-brand-600/90 to-brand-800/80",
    amber: "from-amber-600/90 to-amber-800/80",
    profit: "from-profit-600/90 to-profit-800/80",
  } as const;

  return (
    <Link
      href={href}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md"
    >
      <div className="relative h-36 overflow-hidden sm:h-32">
        <Image
          src={image}
          alt={imageAlt}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 25vw"
        />
        <div className={cn("absolute inset-0 bg-gradient-to-t", accentStyles[accent])} />
        <div className="absolute inset-0 flex items-end justify-between gap-3 p-4">
          <div className="min-w-0">
            <span className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 text-white backdrop-blur">
              <Icon className="h-4 w-4" />
            </span>
            <h3 className="text-base font-semibold leading-snug text-white sm:text-lg">{title}</h3>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-white/80 transition group-hover:translate-x-0.5 group-hover:text-white" />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="line-clamp-3 text-sm leading-6 text-ink-600">{description}</p>
        {bullets.length > 0 && (
          <div className="mt-3">
            {bulletLabel && <p className="text-[11px] font-bold uppercase tracking-wider text-ink-400">{bulletLabel}</p>}
            <div className="mt-2 flex flex-wrap gap-1.5">
              {bullets.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-ink-700 sm:text-xs"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}
        <span className="mt-auto pt-4 text-sm font-semibold text-brand-600 group-hover:underline">
          Explore {title}
        </span>
      </div>
    </Link>
  );
}

function WhyCard({
  icon: Icon,
  title,
  children,
  className,
}: {
  icon: LucideIcon;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Card className={cn("h-full p-5 sm:p-6", className)}>
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600">
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="mt-4 text-lg font-semibold text-ink-950">{title}</h3>
      <p className="mt-2 text-sm leading-7 text-ink-600 sm:text-base">{children}</p>
    </Card>
  );
}

const TRUSTED_BRANDS = [
  { name: "Antminer", href: "/brands/bitmain-antminer" },
  { name: "WhatsMiner", href: "/brands/whatsminer" },
  { name: "AvalonMiner", href: "/brands/canaan-avalon" },
  { name: "Goldshell", href: "/brands/goldshell" },
  { name: "Jasminer", href: "/brands/jasminer" },
  { name: "iBeLink", href: "/brands/ibelink" },
] as const;

const HARDWARE_ITEMS = [
  "ASIC Miners",
  "Bitcoin Miners",
  "Crypto Miners",
  "Mining Power Supplies",
  "Cooling Fans",
  "Hash Boards",
  "Controller Boards",
  "Network Accessories",
  "Thermal Paste",
  "Mining Cables",
  "Replacement Parts",
] as const;

const INDUSTRIES = [
  "Individual Crypto Miners",
  "Commercial Mining Farms",
  "Blockchain Startups",
  "Cryptocurrency Investors",
  "Data Centers",
  "Hosting Providers",
  "Technology Companies",
  "Mining Consultants",
] as const;

const REPAIR_SERVICES = [
  "Hashboard Repair",
  "PSU Replacement",
  "Control Board Repair",
  "Firmware Installation",
  "Performance Optimization",
  "Fan Replacement",
  "Thermal Maintenance",
  "Complete Diagnostics",
] as const;

export function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="premium-grid overflow-hidden border-b border-slate-200 bg-white px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-8 sm:gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
          <div className="min-w-0 text-center lg:text-left">
            <div className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-brand-100 bg-white/80 px-3 py-1.5 text-xs font-semibold text-brand-700 shadow-sm backdrop-blur sm:mb-6 sm:text-sm">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
              <span className="truncate">Buy ASIC Miner in India | New &amp; Used ASIC Miners</span>
            </div>
            <h1 className="mx-auto max-w-4xl text-[1.65rem] font-semibold leading-[1.12] tracking-tight text-ink-950 min-[400px]:text-[1.85rem] sm:text-4xl sm:leading-[1.1] md:text-5xl lg:mx-0 lg:text-6xl xl:text-[3.2rem] xl:leading-[1.08]">
              India&apos;s Trusted Supplier of ASIC Miners, Bitcoin Miners &amp; Crypto Mining Machines
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-ink-600 sm:mt-6 sm:text-lg sm:leading-8 lg:mx-0">
              Looking for a reliable ASIC Miner in India? Welcome to CryptoMineHub, your trusted destination for new and
              used ASIC miners, Bitcoin miners, and premium crypto mining machines in India. Whether you are an individual
              miner, crypto investor, mining farm operator, or business, we provide genuine mining hardware from globally
              recognized brands at competitive prices.
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:justify-center sm:gap-3 lg:justify-start">
              <Button href="/buy-asic-miners" className="h-12 w-full gap-2 sm:h-11 sm:w-auto">
                <CheckCircle2 className="h-4 w-4" />
                Shop ASIC Miners
              </Button>
              <Button href="/contact" variant="secondary" className="h-12 w-full sm:h-11 sm:w-auto">
                <CheckCircle2 className="h-4 w-4" />
                Get a Free Quote
              </Button>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-2 min-[420px]:grid-cols-3 sm:mt-10 sm:gap-3 lg:max-w-2xl">
              {[
                ["Genuine", "Hardware"],
                ["Pan India", "Delivery"],
                ["Expert", "Support"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="rounded-xl border border-white bg-white/72 px-2.5 py-3 text-center shadow-sm backdrop-blur sm:px-4 sm:py-4 sm:text-left"
                >
                  <p className="text-base font-semibold text-ink-950 sm:text-2xl">{value}</p>
                  <p className="mt-0.5 text-[10px] font-medium leading-snug text-ink-500 sm:mt-1 sm:text-sm">{label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative order-first mx-auto aspect-[16/10] w-full max-w-lg overflow-hidden rounded-2xl shadow-card sm:aspect-[5/4] sm:max-w-none lg:order-none lg:aspect-[1.14]">
            <Image
              src="/images/site/hero.png"
              alt="Buy ASIC Miner in India from CryptoMineHub"
              fill
              className="object-cover object-center"
              priority
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 50vw"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/25 via-transparent to-transparent sm:from-slate-950/10" />
          </div>
        </div>
      </section>

      {/* Intro */}
      <Section className="py-12 sm:py-16 lg:py-20">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Why CryptoMineHub</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink-950 sm:text-4xl">
            Buy ASIC Miners in India with Confidence
          </h2>
          <p className="mt-4 text-base leading-7 text-ink-600 sm:text-lg">
            At CryptoMineHub, we believe that successful cryptocurrency mining starts with reliable equipment. From beginners
            entering the mining industry to experienced professionals expanding their operations, we help every customer choose the
            right mining solution based on budget, power consumption, and profitability.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-2">
          <WhyCard icon={Cpu} title="High-Performance Mining Hardware">
            We supply high-performance Bitcoin miners, advanced crypto miners, and efficient ASIC mining hardware designed to
            deliver maximum hashrate, better energy efficiency, and long-term mining performance.
          </WhyCard>
          <WhyCard icon={Truck} title="Nationwide Delivery & Support">
            With secure nationwide delivery, expert technical guidance, and after-sales support, CryptoMineHub has become a
            preferred destination for buying ASIC miners in India.
          </WhyCard>
          <WhyCard icon={BadgeCheck} title="Genuine ASIC Miners">
            CryptoMineHub offers one of India&apos;s most comprehensive collections of ASIC miners for Bitcoin and cryptocurrency
            mining — genuine products that deliver reliable performance while helping customers maximize their mining returns.
          </WhyCard>
          <WhyCard icon={Building2} title="Solutions for Every Mining Setup">
            Whether you need the latest generation mining hardware or affordable used ASIC miners, our team recommends machines
            based on hashrate, electricity consumption, cooling requirements, and ROI — from home enthusiasts to commercial farms.
          </WhyCard>
        </div>
      </Section>

      <Section className="border-y border-slate-100 bg-slate-50/60 py-12 sm:py-16" eyebrow="Featured inventory" title="Latest ASIC miners ready to ship">
        <FeaturedNewMiners />
      </Section>

      {/* Product Categories */}
      <Section className="py-10 sm:py-12 lg:py-14" eyebrow="Explore Our Product Categories" title="Mining hardware for every operation">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <CategoryCard
            title="New ASIC Miners"
            image="/images/site/hero.png"
            imageAlt="New ASIC Miners in India"
            href="/buy-asic-miners"
            icon={Factory}
            accent="brand"
            bulletLabel="Perfect for"
            bullets={["Home Mining", "Professional Mining", "Commercial Farms", "Blockchain Businesses"]}
            description="Browse the latest ASIC miners for sale in India from globally trusted manufacturers. Our collection includes energy-efficient machines capable of delivering exceptional mining performance for Bitcoin and other cryptocurrencies."
          />

          <CategoryCard
            title="Used ASIC Miners"
            image={ABOUT_IMAGES.miningFarm}
            imageAlt="Used ASIC Miners in India"
            href="/used-asic-miners"
            icon={Truck}
            accent="amber"
            bulletLabel="Benefits"
            bullets={["Performance Tested", "Budget Friendly", "Ready to Mine", "Pan-India Delivery"]}
            description="Professionally tested, inspected, and verified used ASIC miners for miners who want dependable equipment at a lower investment — backed by expert assistance across India."
          />

          <CategoryCard
            title="Bitcoin Miners"
            image="/images/site/hero.png"
            imageAlt="Bitcoin Miner for Sale in India"
            href="/buy-asic-miners"
            icon={Bitcoin}
            accent="profit"
            bulletLabel="Highlights"
            bullets={["SHA-256 Mining", "High Hashrate", "Power Efficient", "Home & Farm Use"]}
            description="Genuine Bitcoin miners built for efficient SHA-256 mining with industry-leading hashrates, improved power efficiency, and long operational life for home and enterprise setups."
          />

          <CategoryCard
            title="Crypto Miners"
            image={ABOUT_IMAGES.miningFarm}
            imageAlt="Crypto Mining Machine India"
            href="/buy-asic-miners"
            icon={Cpu}
            accent="brand"
            bulletLabel="Supports"
            bullets={["Litecoin", "Dogecoin", "Kaspa", "Alephium"]}
            description="Advanced crypto miners in India for Litecoin, Dogecoin, Kaspa, Alephium, and more — helping you diversify operations with reliable multi-algorithm hardware."
          />
        </div>
      </Section>

      <Section eyebrow="Used ASIC miners" title="Verified pre-owned mining hardware">
        <FeaturedUsedMiners />
      </Section>

      {/* Trusted Brands */}
      <Section className="border-y border-slate-100 bg-white py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Trusted Mining Brands</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink-950 sm:text-4xl">
              Genuine hardware from world-leading manufacturers
            </h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              We supply genuine mining hardware from some of the world&apos;s leading manufacturers, ensuring quality, performance,
              and long-term reliability.
            </p>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Our popular brands include Antminer, WhatsMiner, AvalonMiner, Goldshell, Jasminer, and iBeLink. Every product is
              sourced from trusted manufacturers to ensure authenticity and dependable mining performance.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {TRUSTED_BRANDS.map((brand) => (
              <Link
                key={brand.name}
                href={brand.href}
                className="flex items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 px-4 py-5 text-center font-semibold text-ink-800 transition hover:border-brand-200 hover:bg-brand-50/50 hover:text-brand-700"
              >
                {brand.name}
              </Link>
            ))}
          </div>
        </div>
      </Section>

      {/* Complete Hardware */}
      <Section className="py-12 sm:py-16 lg:py-20" eyebrow="Complete Solutions" title="Complete Crypto Mining Hardware Solutions">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="text-base leading-7 text-ink-600">
              CryptoMineHub is more than just an online store for ASIC miners. We provide complete crypto mining hardware in India
              to help customers build efficient mining operations.
            </p>
            <p className="mt-4 text-base leading-7 text-ink-600">Our range includes:</p>
            <BulletGrid items={[...HARDWARE_ITEMS]} />
            <p className="mt-6 text-base leading-7 text-ink-600">
              Whether you&apos;re building a new mining setup or upgrading an existing one, we offer everything needed to keep your
              mining operation running efficiently.
            </p>
            <Button href="/mining-hardware-india" className="mt-6">
              Browse mining hardware
            </Button>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 shadow-card">
            <Image
              src={ABOUT_IMAGES.hardware}
              alt="ASIC Mining Hardware India"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
          </div>
        </div>
      </Section>

      {/* Why Choose */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-12 sm:py-16 lg:py-20" eyebrow="Why Choose CryptoMineHub?" title="Quality products, transparent pricing, reliable support">
        <p className="text-base leading-7 text-ink-600 sm:text-lg">
          Choosing the right supplier is just as important as choosing the right mining machine. At CryptoMineHub, we focus on
          providing quality products, transparent pricing, and reliable customer support.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <WhyCard icon={BadgeCheck} title="Genuine Mining Equipment">
            We supply authentic mining hardware from globally recognized brands.
          </WhyCard>
          <WhyCard icon={Cpu} title="Expert Consultation">
            Our experienced team helps customers select the right ASIC miner based on their mining goals and budget.
          </WhyCard>
          <WhyCard icon={Zap} title="Competitive Pricing">
            We offer fair and transparent pricing on new and used ASIC miners.
          </WhyCard>
          <WhyCard icon={Truck} title="Nationwide Delivery">
            Fast and secure shipping across India.
          </WhyCard>
          <WhyCard icon={Headphones} title="Technical Support">
            From installation guidance to troubleshooting, our experts are here to help.
          </WhyCard>
          <WhyCard icon={Package} title="Bulk Orders">
            Special pricing and support for mining farms, resellers, and enterprise customers.
          </WhyCard>
          <WhyCard icon={ShieldCheck} title="Reliable After-Sales Service" className="sm:col-span-2 xl:col-span-2">
            Our relationship with customers continues long after the purchase through dedicated technical assistance and
            maintenance support.
          </WhyCard>
        </div>
      </Section>

      {/* Repair */}
      <Section className="py-12 sm:py-16 lg:py-20">
        <div className="overflow-hidden rounded-3xl border border-slate-800 shadow-card">
          <div className="grid lg:grid-cols-2">
            <div className="relative min-h-[18rem] lg:min-h-full">
              <Image src={ABOUT_IMAGES.repair} alt="ASIC Miner repair in India" fill className="object-cover" sizes="50vw" />
            </div>
            <div className="bg-ink-950 p-8 text-white sm:p-10 lg:p-12">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-400">Repair &amp; Maintenance</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white">ASIC Miner Repair &amp; Maintenance</h2>
              <p className="mt-4 text-base leading-7 text-white/75">
                In addition to supplying mining equipment, CryptoMineHub provides professional ASIC miner repair in India.
              </p>
              <p className="mt-4 text-base font-semibold text-white">Our repair services include:</p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {REPAIR_SERVICES.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm leading-6 text-white/75 sm:text-base">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-base leading-7 text-white/75">
                Our experienced technicians help extend the lifespan of your mining equipment while maintaining peak performance.
              </p>
              <Button href="/asic-miner-repair-india" variant="secondary" className="mt-6 gap-2 border-white/20 bg-white/10 text-white hover:bg-white/20">
                <Wrench className="h-4 w-4" />
                ASIC repair services
              </Button>
            </div>
          </div>
        </div>
      </Section>

      {/* Industries */}
      <Section className="border-y border-slate-100 bg-white py-12 sm:py-16" eyebrow="Industries We Serve" title="Hardware solutions for every scale">
        <p className="text-base leading-7 text-ink-600 sm:text-lg">
          CryptoMineHub supports customers across multiple industries, including individual crypto miners, commercial mining farms,
          blockchain startups, cryptocurrency investors, data centers, hosting providers, technology companies, and mining
          consultants. No matter the scale of your mining operation, we provide reliable hardware solutions tailored to your
          requirements.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((item) => (
            <Card key={item} className="flex h-full items-start gap-3 p-5 sm:p-6">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <Building2 className="h-5 w-5" />
              </span>
              <h3 className="text-sm font-semibold leading-6 text-ink-950 sm:text-base">{item}</h3>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="soft-panel border-y border-slate-100/80" eyebrow="Compare hardware" title="Evaluate profitability before you buy">
        <ComparisonWidget />
      </Section>

      {/* FAQ */}
      <Section className="py-12 sm:py-16 lg:py-20" eyebrow="FAQ" title="Frequently Asked Questions">
        <HomeFaq />
      </Section>

      {/* Final CTA */}
      <Section className="border-t border-slate-200 bg-ink-950 py-14 text-white sm:py-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Start Your Crypto Mining Journey with CryptoMineHub
            </h2>
            <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
              Whether you&apos;re searching for a new ASIC Miner in India, a reliable Bitcoin miner, a cost-effective used ASIC miner,
              or high-performance crypto mining hardware, CryptoMineHub is committed to delivering genuine products, expert
              guidance, and dependable customer support.
            </p>
            <p className="mt-4 text-base leading-7 text-white/75">
              Explore our latest collection of ASIC miners, Bitcoin mining machines, and crypto miners in India, and build your
              mining operation with confidence. Contact our team today for product recommendations, competitive pricing, and secure
              delivery anywhere in India.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/buy-asic-miners">Shop ASIC Miners</Button>
              <Button href="/contact" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
                Get a Free Quote
              </Button>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10">
            <Image
              src={ABOUT_IMAGES.miningFarm}
              alt="Genuine Crypto Miner India"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
        </div>
      </Section>
    </>
  );
}
