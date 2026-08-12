import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  CheckCircle2,
  Cpu,
  DollarSign,
  Gauge,
  Headphones,
  Package,
  ShieldCheck,
  Thermometer,
  Wrench,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { BuyAsicMinersInIndiaFaq } from "@/features/guides/buy-asic-miners-in-india-faq";
import { GuideBackLink } from "@/features/guides/guide-back-link";
import { GuideDarkBulletGrid, GuideDarkSection } from "@/features/guides/guide-dark-section";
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

const ASIC_BENEFITS = [
  "High Hashrate Performance",
  "Better Energy Efficiency",
  "Continuous 24/7 Mining",
  "Lower Cost per Hash",
  "Higher Long-Term Profitability",
  "Professional-Grade Mining Performance",
  "Reliable Hardware for Large Mining Farms",
] as const;

const COMPARISON_ROWS = [
  ["Purpose-built for mining", "General-purpose graphics card"],
  ["Higher Hashrate", "Lower Hashrate"],
  ["Better Power Efficiency", "Higher Power Consumption"],
  ["Lower Cost per TH/s", "Higher Operating Cost"],
  ["Ideal for Bitcoin Mining", "Better for selected altcoins"],
  ["Designed for Continuous Operation", "Less efficient for large-scale mining"],
] as const;

const INDIA_TRENDS = [
  {
    title: "Growing Cryptocurrency Adoption",
    description:
      "As Bitcoin and other digital assets gain wider acceptance, more investors are exploring cryptocurrency mining as a long-term opportunity.",
  },
  {
    title: "Improved Mining Hardware",
    description:
      "Modern Bitcoin mining machines deliver higher hashrates while consuming less electricity than older models, making mining more efficient.",
  },
  {
    title: "Better Availability of Mining Equipment",
    description:
      "Reliable suppliers like CryptoMineHub now make it easier for customers across India to purchase genuine ASIC miners, mining accessories, and replacement parts.",
  },
  {
    title: "Expanding Mining Community",
    description:
      "The cryptocurrency mining ecosystem in India continues to grow, with more educational resources, mining pools, and technical support available for beginners.",
  },
] as const;

const SHA256_MINERS = ["Bitmain Antminer Series", "MicroBT WhatsMiner Series", "AvalonMiner Series"] as const;
const SCRYPT_MINERS = ["Goldshell Miners", "Bitmain Antminer L-Series"] as const;

const BUYING_FACTORS = [
  {
    icon: Gauge,
    title: "1. Hashrate",
    description:
      "Hashrate measures the computing power of a mining machine. A higher hashrate generally increases the machine's ability to solve mining calculations and earn rewards.",
  },
  {
    icon: Zap,
    title: "2. Power Consumption",
    description:
      "Electricity costs are one of the biggest operating expenses for cryptocurrency mining. Machines with lower power consumption while maintaining high hashrates generally provide better long-term value.",
  },
  {
    icon: Cpu,
    title: "3. Energy Efficiency",
    description:
      "Instead of focusing only on speed, compare each machine's efficiency using Joules per Terahash (J/TH). Lower J/TH values indicate better efficiency and lower electricity costs.",
  },
  {
    icon: DollarSign,
    title: "4. Budget",
    description:
      "Choose hardware based on your mining goals, available budget, electricity cost, expected ROI, and expansion plans. Many beginners start with one machine before scaling their mining operations.",
  },
  {
    icon: ShieldCheck,
    title: "5. Warranty & Support",
    description:
      "Buying from a trusted supplier ensures access to genuine products, technical support, warranty assistance, spare parts, repair services, and expert consultation.",
  },
] as const;

const BRANDS = [
  {
    name: "Bitmain Antminer",
    description:
      "Bitmain is one of the world's leading manufacturers of ASIC miners and Bitcoin mining machines. The Antminer series is trusted by mining farms and individual miners worldwide because of its high hashrate, energy efficiency, and long operational life.",
  },
  {
    name: "MicroBT WhatsMiner",
    description:
      "The WhatsMiner series from MicroBT is another popular choice for miners across the globe. These machines are designed to deliver stable performance under continuous operation while maintaining excellent energy efficiency.",
  },
  {
    name: "Canaan AvalonMiner",
    description:
      "AvalonMiner is recognized for producing dependable Bitcoin mining machines that are easy to operate and maintain. These miners are often preferred by users looking for stable long-term performance and simple deployment.",
  },
  {
    name: "Goldshell",
    description:
      "Goldshell manufactures ASIC miners for several cryptocurrencies, including Litecoin and Dogecoin. Their machines are known for compact designs, efficient cooling, and user-friendly operation.",
  },
  {
    name: "Jasminer",
    description:
      "Jasminer specializes in high-efficiency mining hardware for selected blockchain algorithms. Their miners focus on delivering strong performance while minimizing electricity consumption.",
  },
] as const;

const COMPARE_SPECS = [
  {
    title: "1. Hashrate Performance",
    description:
      "Hashrate is one of the most important factors when choosing a mining machine. Generally, a higher hashrate increases your mining capability. However, a higher hashrate should always be evaluated alongside electricity consumption.",
  },
  {
    title: "2. Power Efficiency",
    description:
      "Power efficiency has a direct impact on mining profitability. When comparing models, always review the Joules per Terahash (J/TH) rating. Lower values indicate better efficiency and lower electricity costs over time.",
  },
  {
    title: "3. Supported Mining Algorithm",
    description:
      "SHA-256 miners are primarily used for Bitcoin. Scrypt miners are commonly used for Litecoin and Dogecoin. kHeavyHash miners are designed for Kaspa. Confirm that your machine supports the cryptocurrency you intend to mine.",
  },
  {
    title: "4. Cooling System",
    description:
      "Efficient cooling is essential for maintaining stable mining performance. Machines with high-quality cooling systems offer better thermal management, lower risk of overheating, and improved hardware lifespan.",
  },
  {
    title: "5. Noise Level",
    description:
      "ASIC miners can produce considerable noise during operation because of their high-speed cooling fans. If you're planning a home mining setup, consider the machine's noise output and ensure adequate ventilation.",
  },
] as const;

const BEGINNER_PRIORITIES = [
  "High energy efficiency",
  "Reliable performance",
  "Easy installation",
  "Stable firmware",
  "Good cooling system",
  "Strong manufacturer support",
  "Availability of spare parts",
] as const;

const NEW_MINER_BENEFITS = [
  "Latest mining technology",
  "Higher energy efficiency",
  "Manufacturer warranty",
  "Longer expected lifespan",
  "Lower maintenance requirements",
] as const;

const USED_INSPECTION = [
  "Overall physical condition",
  "Hashrate performance",
  "Operating temperature",
  "Fan condition",
  "Power supply",
  "Previous repair history",
  "Firmware version",
] as const;

const BUYING_MISTAKES = [
  "Buying without checking electricity consumption",
  "Ignoring energy efficiency ratings",
  "Choosing outdated mining hardware",
  "Purchasing from unauthorized sellers",
  "Failing to compare warranty and support",
  "Overlooking cooling and ventilation requirements",
  "Not calculating expected ROI before purchasing",
] as const;

const CMH_BENEFITS = [
  "Genuine ASIC Miners",
  "Latest Bitcoin Mining Machines",
  "Trusted Global Brands",
  "Competitive Pricing",
  "Pan-India Delivery",
  "Expert Technical Consultation",
  "Professional ASIC Miner Repair Services",
  "Mining Accessories and Spare Parts",
  "Reliable After-Sales Support",
] as const;

const PRICING_FACTORS = [
  "Machine Performance (Hashrate)",
  "Power Consumption",
  "Mining Algorithm",
  "Manufacturer",
  "Hardware Generation",
  "Product Availability",
  "Import Costs",
  "Market Demand",
] as const;

const PROFITABLE_TRAITS = [
  "High Hashrate",
  "Low Power Consumption",
  "Excellent Energy Efficiency",
  "Reliable Cooling",
  "Stable Performance",
  "Lower Maintenance Costs",
  "Good Market Value",
] as const;

const PROFITABILITY_FACTORS = [
  {
    title: "1. Hashrate",
    description:
      "Hashrate determines how much computational power your mining machine contributes to the blockchain network. Generally, machines with higher hashrates have greater earning potential, provided electricity costs remain under control.",
  },
  {
    title: "2. Power Efficiency",
    description:
      "Electricity is one of the largest ongoing expenses in cryptocurrency mining. Comparing efficiency ratings (J/TH) helps identify machines that provide better long-term value.",
  },
  {
    title: "3. Electricity Costs",
    description:
      "Your electricity rate directly affects your mining profits. Before purchasing a miner, estimate daily electricity usage, monthly power costs, expected mining rewards, and return on investment.",
  },
  {
    title: "4. Cryptocurrency Market Conditions",
    description:
      "Mining rewards are affected by cryptocurrency prices. When Bitcoin prices rise, mining income generally increases. During market corrections, energy-efficient hardware becomes even more important.",
  },
  {
    title: "5. Network Difficulty",
    description:
      "Blockchain networks automatically adjust mining difficulty as more miners join. Using modern ASIC miners with high efficiency helps maintain competitiveness as mining difficulty changes over time.",
  },
] as const;

const ROI_FACTORS = [
  "Machine Purchase Cost",
  "Electricity Expenses",
  "Internet Costs",
  "Maintenance Costs",
  "Expected Daily Earnings",
  "Mining Pool Fees",
  "Hardware Lifespan",
] as const;

const SETUP_ITEMS = [
  "ASIC Miner",
  "Reliable Power Supply Unit (PSU)",
  "Stable Internet Connection",
  "High-Quality Power Distribution",
  "Cooling Fans",
  "Ventilation System",
  "Mining Rack",
  "Surge Protection",
  "Temperature Monitoring",
  "Backup Power (Optional)",
] as const;

const COOLING_RISKS = [
  "Reduced Hashrate",
  "Higher Power Consumption",
  "Unexpected Shutdowns",
  "Fan Failure",
  "Hash Board Damage",
  "Shortened Equipment Lifespan",
] as const;

const COOLING_TIPS = [
  "Maintain good airflow around the machine.",
  "Keep mining rooms clean and dust-free.",
  "Monitor operating temperatures regularly.",
  "Avoid enclosed spaces with poor ventilation.",
  "Clean fans and air filters periodically.",
] as const;

const MAINTENANCE_TIPS = [
  { title: "Clean Your Miner Regularly", description: "Dust buildup reduces airflow and increases operating temperatures." },
  { title: "Monitor Machine Temperature", description: "Use monitoring software to detect abnormal temperature increases before they cause hardware failures." },
  { title: "Check Cooling Fans", description: "Replace damaged or noisy fans promptly to maintain proper airflow." },
  { title: "Update Firmware", description: "Manufacturers often release firmware updates that improve stability, security, and mining efficiency." },
  { title: "Inspect Power Connections", description: "Loose electrical connections can reduce stability and increase safety risks." },
  { title: "Schedule Professional Servicing", description: "If your miner experiences overheating, reduced hashrate, or hardware errors, professional ASIC miner repair services can help restore optimal performance." },
] as const;

const PROFIT_MISTAKES = [
  "Buying outdated mining hardware without comparing efficiency.",
  "Ignoring electricity costs before purchasing.",
  "Installing miners in poorly ventilated areas.",
  "Choosing machines based only on price.",
  "Delaying maintenance and repairs.",
  "Using low-quality power supplies.",
  "Purchasing equipment from unreliable sellers.",
  "Failing to monitor machine performance.",
] as const;

const WHY_CHOOSE_ITEMS = [
  {
    title: "Genuine Mining Equipment",
    description:
      "We supply genuine ASIC miners, Bitcoin miners, and mining hardware sourced from trusted global manufacturers. Every machine is carefully selected to deliver reliable performance, high efficiency, and long-term value.",
  },
  {
    title: "Wide Range of Mining Machines",
    description:
      "Our inventory includes new ASIC miners, used ASIC miners, Bitcoin mining machines, crypto miners, mining accessories, power supply units, hash boards, control boards, cooling components, and spare parts.",
  },
  {
    title: "Expert Consultation",
    description:
      "Our experts help you choose mining equipment based on budget, electricity cost, hashrate requirements, mining algorithm, available space, expansion plans, and expected ROI.",
  },
  {
    title: "Professional Repair & Technical Support",
    description:
      "CryptoMineHub provides professional ASIC miner repair, hash board repair, control board repair, PSU diagnostics, fan replacement, thermal maintenance, and performance testing.",
  },
  {
    title: "Pan-India Delivery",
    description:
      "We provide reliable delivery of ASIC miners, Bitcoin mining machines, and crypto mining hardware to customers across India — from Lucknow and Delhi to Mumbai, Bengaluru, Hyderabad, Chennai, Kolkata, Pune, Ahmedabad, and beyond.",
  },
] as const;

const PRODUCT_LINKS = [
  { label: "Buy ASIC Miners", href: "/buy-asic-miners" },
  { label: "Used ASIC Miners", href: "/used-asic-miners" },
  { label: "Sell ASIC Miner", href: "/sell-miner" },
  { label: "Crypto Mining Hardware", href: "/mining/hardware" },
  { label: "Mining Accessories", href: "/mining/hardware" },
] as const;

const SERVICE_LINKS = [
  { label: "ASIC Miner Repair", href: "/asic-miner-repair-india" },
  { label: "Mining Consultation", href: "/contact-us" },
  { label: "Hardware Diagnostics", href: "/asic-miner-repair-india" },
] as const;

const LEARNING_LINKS = [
  { label: "Crypto Mining for Beginners", href: "/guides/crypto-mining-for-beginners" },
  { label: "ASIC Miner Profitability Guide", href: "/guides/asic-miner-profitability-guide" },
  { label: "Cooling & Noise Guide", href: "/cooling-noise" },
  { label: "What Is an ASIC Miner?", href: "/guides/buy-asic-miners-in-india" },
  { label: "Mining Hardware Guide", href: "/mining/hardware" },
] as const;

export function BuyAsicMinersInIndiaPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-ink-950">
        <div className="absolute inset-0">
          <Image
            src="/images/site/hero.png"
            alt="Buy ASIC Miners in India guide showing Bitcoin mining machines, ASIC miners, and crypto mining hardware available at CryptoMineHub"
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
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-300">Buying guide · 2026</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Buy ASIC Miners in India: The Complete Guide to Choosing the Right Bitcoin Mining Machine
              </h1>
              <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
                Learn how to buy genuine ASIC miners in India, compare Bitcoin mining machines, understand mining hardware, and choose the
                best crypto miner for your mining goals.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/buy-asic-miners">Browse ASIC miners</Button>
                <Button href="#how-to-choose" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
                  How to choose
                </Button>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
              <Image
                src="/images/site/hero.png"
                alt="Buy ASIC Miners in India guide showing Bitcoin mining machines, ASIC miners, and crypto mining hardware available at CryptoMineHub"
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
            As cryptocurrency adoption continues to grow, more individuals and businesses are looking to buy ASIC miners in India to
            participate in Bitcoin mining and other cryptocurrency mining operations. Choosing the right mining machine is one of the most
            important decisions you will make because it directly affects your mining profitability, electricity costs, and long-term return
            on investment.
          </p>
          <p>
            Whether you&apos;re purchasing your first Bitcoin mining machine or expanding an existing mining farm, understanding how to select
            the right ASIC miner can save you money and help you avoid costly mistakes.
          </p>
          <p>
            At CryptoMineHub, powered by Rana Global Traders, we provide genuine ASIC miners, Bitcoin miners,{" "}
            <Link href="/used-asic-miners" className="font-semibold text-brand-600 hover:underline">used ASIC miners</Link>,{" "}
            <Link href="/mining/hardware" className="font-semibold text-brand-600 hover:underline">crypto mining hardware</Link>, and
            professional guidance to customers across India. With more than three years of experience in cryptocurrency mining and active
            involvement in the buying, selling, and repair of ASIC miners since February 2025, we help miners invest in reliable equipment
            with confidence.
          </p>
          <p>
            This guide explains everything you need to know before purchasing an ASIC miner, including different machine types, key
            specifications, trusted brands, and important factors that influence mining performance.
          </p>
        </div>
      </Section>

      {/* What is ASIC */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Hardware basics</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">What Is an ASIC Miner?</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              An ASIC Miner (Application-Specific Integrated Circuit) is a specialized computer designed exclusively for cryptocurrency
              mining. Unlike general-purpose computers or graphics cards, ASIC miners are built to perform one specific mining algorithm with
              maximum speed and energy efficiency.
            </p>
            <p className="mt-4 text-base leading-7 text-ink-600">
              For cryptocurrencies such as Bitcoin, ASIC miners have become the industry standard because they offer significantly higher
              hashrates and lower power consumption compared to GPU or CPU mining.
            </p>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Today, nearly all professional Bitcoin mining machines use ASIC technology, making them the preferred choice for miners who
              want reliable and profitable mining operations.
            </p>
            <p className="mt-4 font-semibold text-ink-950">Benefits of ASIC Miners</p>
            <BulletGrid items={ASIC_BENEFITS} />
            <p className="mt-4 text-base leading-7 text-ink-600">
              Whether you&apos;re mining at home or operating multiple machines, choosing a genuine ASIC miner in India ensures better efficiency
              and stable long-term performance.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 shadow-card">
            <Image src="/images/site/hero.png" alt="ASIC miner hardware for Bitcoin mining in India" fill className="object-cover" sizes="50vw" />
          </div>
        </div>
      </Section>

      {/* ASIC vs GPU */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Comparison</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Why Buy ASIC Miners Instead of GPU Mining?</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          Many beginners compare ASIC miners with GPU mining systems before making a purchase. While GPU mining offers flexibility for
          certain cryptocurrencies, ASIC miners provide several advantages for Bitcoin mining.
        </p>
        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="grid grid-cols-2 border-b border-slate-200 bg-slate-50 text-sm font-semibold text-ink-950">
            <div className="px-5 py-4">ASIC Miner</div>
            <div className="border-l border-slate-200 px-5 py-4">GPU Mining</div>
          </div>
          {COMPARISON_ROWS.map(([asic, gpu]) => (
            <div key={asic} className="grid grid-cols-2 border-b border-slate-100 last:border-b-0">
              <div className="px-5 py-4 text-sm leading-6 text-ink-600">{asic}</div>
              <div className="border-l border-slate-100 px-5 py-4 text-sm leading-6 text-ink-600">{gpu}</div>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-4xl text-base leading-7 text-ink-600">
          If your primary goal is Bitcoin mining, investing in an ASIC miner is generally the more efficient and cost-effective option.
        </p>
      </Section>

      {/* Why India */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14" eyebrow="Market trends" title="Why More People Are Buying ASIC Miners in India">
        <p className="mb-8 max-w-4xl text-base leading-7 text-ink-600">
          The demand for ASIC miners in India has increased significantly as cryptocurrency mining becomes more accessible and awareness of
          blockchain technology grows.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {INDIA_TRENDS.map((item) => (
            <Card key={item.title} className="p-5 sm:p-6">
              <h3 className="font-semibold text-ink-950">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-600">{item.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Types of miners */}
      <Section className="py-10 sm:py-12 lg:py-14" eyebrow="Machine types" title="Types of ASIC Miners Available">
        <p className="mb-8 max-w-4xl text-base leading-7 text-ink-600">
          Different cryptocurrencies require different mining algorithms. Choosing the right ASIC miner depends on the cryptocurrency you plan
          to mine.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">SHA-256 ASIC Miners</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">These miners are designed primarily for Bitcoin mining. Popular examples include:</p>
            <BulletGrid items={SHA256_MINERS} />
            <p className="mt-4 text-sm leading-6 text-ink-600">
              These machines are widely used for mining Bitcoin because of their high performance and proven reliability.
            </p>
          </Card>
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Scrypt ASIC Miners</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">Scrypt miners are designed for cryptocurrencies such as Litecoin and Dogecoin. Popular models include:</p>
            <BulletGrid items={SCRYPT_MINERS} />
            <p className="mt-4 text-sm leading-6 text-ink-600">
              These machines support Scrypt-based cryptocurrencies and are suitable for miners looking to diversify beyond Bitcoin.
            </p>
          </Card>
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Specialized ASIC Miners</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">
              Some manufacturers produce miners for algorithms used by other cryptocurrencies, including Kaspa and Ethereum Classic.
            </p>
            <p className="mt-4 text-sm leading-6 text-ink-600">
              Before purchasing any machine, verify that it supports the cryptocurrency you intend to mine.
            </p>
          </Card>
        </div>
      </Section>

      {/* Things to consider */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14" eyebrow="Before you buy" title="Things to Consider Before Buying an ASIC Miner">
        <p className="mb-8 max-w-4xl text-base leading-7 text-ink-600">
          Choosing the right mining machine involves more than comparing prices. Here are the most important factors to evaluate:
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BUYING_FACTORS.map((factor) => (
            <InfoCard key={factor.title} icon={factor.icon} title={factor.title}>
              {factor.description}
            </InfoCard>
          ))}
        </div>
      </Section>

      {/* How to choose */}
      <div id="how-to-choose">
        <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Selection guide</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">How to Choose the Best ASIC Miner in India</h2>
              <p className="mt-4 text-base leading-7 text-ink-600">
                After understanding the basics of ASIC miners, the next step is choosing the right mining machine for your goals. With dozens of
                models available from different manufacturers, selecting the best ASIC miner in India requires comparing more than just the price.
                You should evaluate hashrate, power consumption, efficiency, supported algorithm, warranty, and long-term profitability.
              </p>
              <p className="mt-4 text-base leading-7 text-ink-600">
                Whether you&apos;re buying your first Bitcoin mining machine or upgrading your mining farm, making the right choice today can improve
                your mining performance for years to come.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="/buy-asic-miners">Browse ASIC miners</Button>
                <Button href="/asic-miner-profitability" variant="secondary">Check profitability</Button>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 shadow-card">
              <Image
                src="/images/site/hero.png"
                alt="How to choose the best ASIC miner in India for Bitcoin mining"
                fill
                className="object-cover"
                sizes="50vw"
              />
            </div>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Gauge, label: "Hashrate", description: "Compare computing power and mining performance across models." },
              { icon: Zap, label: "Power Consumption", description: "Review electricity usage to estimate ongoing operating costs." },
              { icon: Cpu, label: "Energy Efficiency", description: "Look for lower J/TH ratings for better long-term value." },
              { icon: ShieldCheck, label: "Supported Algorithm", description: "Confirm the miner supports the cryptocurrency you plan to mine." },
              { icon: Package, label: "Warranty & Support", description: "Buy from trusted suppliers with genuine warranty coverage." },
              { icon: DollarSign, label: "Long-Term Profitability", description: "Evaluate ROI based on efficiency, costs, and market conditions." },
            ].map((item) => (
              <Card key={item.label} className="p-5 sm:p-6">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <item.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-semibold text-ink-950">{item.label}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-600">{item.description}</p>
              </Card>
            ))}
          </div>
        </Section>
      </div>

      {/* Brands */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14" eyebrow="Trusted manufacturers" title="Best ASIC Miner Brands in India">
        <p className="mb-8 max-w-4xl text-base leading-7 text-ink-600">
          When you plan to buy ASIC miners in India, always choose machines from trusted manufacturers. Reputable brands are known for better
          build quality, stable firmware, reliable performance, and easier access to spare parts.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {BRANDS.map((brand) => (
            <Card key={brand.name} className="p-5 sm:p-6">
              <h3 className="font-semibold text-ink-950">{brand.name}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-600">{brand.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Compare specs */}
      <Section className="py-10 sm:py-12 lg:py-14" eyebrow="Specifications" title="How to Compare ASIC Miners Before Buying">
        <p className="mb-8 max-w-4xl text-base leading-7 text-ink-600">
          Not every mining machine is suitable for every user. Before investing in an ASIC miner, compare the following specifications
          carefully.
        </p>
        <div className="grid gap-4 lg:grid-cols-2">
          {COMPARE_SPECS.map((spec) => (
            <Card key={spec.title} className="p-5 sm:p-6">
              <h3 className="font-semibold text-ink-950">{spec.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-600">{spec.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Beginners */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Buyer advice</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Choosing the Best ASIC Miner for Beginners</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          If you&apos;re new to cryptocurrency mining, purchasing the most powerful machine isn&apos;t always the best decision. Instead,
          beginners should prioritize reliability, efficiency, and ease of maintenance over raw hashrate alone.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BEGINNER_PRIORITIES.map((item) => (
            <Card key={item} className="flex items-start gap-3 p-4 sm:p-5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
              <span className="text-sm font-medium leading-6 text-ink-800 sm:text-base">{item}</span>
            </Card>
          ))}
        </div>
        <p className="mt-6 max-w-4xl text-base leading-7 text-ink-600">
          Choosing a reliable ASIC miner for beginners makes learning easier while reducing maintenance and operating challenges.
        </p>
        <div className="mt-6">
          <Button href="/buy-asic-miners">Browse beginner-friendly miners</Button>
        </div>
      </Section>

      {/* New vs Used */}
      <Section className="py-10 sm:py-12 lg:py-14" eyebrow="New or used?" title="Should You Buy a New or Used ASIC Miner?">
        <p className="mb-8 max-w-4xl text-base leading-7 text-ink-600">
          One of the most common questions from new miners is whether to buy a new ASIC miner or a used ASIC miner. Both options can work
          well depending on your budget, mining goals, and how long you plan to operate your equipment.
        </p>
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="flex h-full flex-col p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-ink-950">New ASIC Miners</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">New mining machines offer several advantages:</p>
            <BulletGrid items={NEW_MINER_BENEFITS} />
            <p className="mt-4 text-sm leading-6 text-ink-600">They are ideal for miners planning long-term operations.</p>
            <div className="mt-6">
              <Button href="/buy-asic-miners">Browse new ASIC miners</Button>
            </div>
          </Card>
          <Card className="flex h-full flex-col p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-ink-950">Used ASIC Miners</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">
              A used ASIC miner can be a cost-effective option for miners with limited budgets. However, before purchasing, you should
              inspect:
            </p>
            <BulletGrid items={USED_INSPECTION} />
            <p className="mt-4 text-sm leading-6 text-ink-600">
              Buying used equipment from a trusted supplier reduces the risk of unexpected failures.
            </p>
            <div className="mt-6">
              <Button href="/used-asic-miners" variant="secondary">Browse used ASIC miners</Button>
            </div>
          </Card>
        </div>
      </Section>

      {/* Mistakes + Why CMH */}
      <GuideDarkSection className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-xl font-semibold text-white sm:text-2xl">Common Mistakes to Avoid When Buying ASIC Miners</h2>
            <p className="mt-3 text-sm leading-6 text-white/75">
              Many buyers focus only on the purchase price and overlook factors that significantly impact long-term profitability.
            </p>
            <GuideDarkBulletGrid items={BUYING_MISTAKES} />
            <p className="mt-4 text-sm leading-6 text-white/75">
              Taking the time to compare mining machines thoroughly helps you make a smarter investment and avoid unnecessary expenses.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-white sm:text-2xl">Why Buy ASIC Miners from CryptoMineHub?</h2>
            <p className="mt-3 text-sm leading-6 text-white/75">
              Choosing the right supplier is just as important as choosing the right machine. Our customers benefit from:
            </p>
            <GuideDarkBulletGrid items={CMH_BENEFITS} />
            <p className="mt-4 text-sm leading-6 text-white/75">
              Our mission is to help miners across India build efficient and profitable cryptocurrency mining operations using quality hardware
              and industry expertise.
            </p>
            <div className="mt-6">
              <Button href="/buy-asic-miners">Shop ASIC miners</Button>
            </div>
          </div>
        </div>
      </GuideDarkSection>

      {/* Cost & Profitability */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Investment &amp; returns</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">ASIC Miner Cost, Profitability &amp; Maintenance Guide</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Choosing the right ASIC miner in India is only one part of building a successful mining operation. Before you buy an ASIC miner in
              India, it&apos;s important to understand the total investment, expected mining profitability, electricity costs, and how proper
              maintenance affects the lifespan of your mining equipment.
            </p>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Many beginners focus only on the purchase price of a Bitcoin mining machine, but experienced miners know that long-term
              profitability depends on selecting efficient hardware, managing operating costs, and keeping mining equipment in excellent condition.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/asic-miner-profitability">Profitability guide</Button>
              <Button href="/buy-asic-miners" variant="secondary">Browse ASIC miners</Button>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 shadow-card">
            <Image
              src="/images/site/hero.png"
              alt="ASIC miner cost, profitability and maintenance guide for Bitcoin mining in India"
              fill
              className="object-cover"
              sizes="50vw"
            />
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Card className="flex h-full flex-col p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-ink-950">How Much Does an ASIC Miner Cost in India?</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">
              The cost of an ASIC miner varies depending on several factors, including the brand, model, hashrate, energy efficiency, and
              current market demand.
            </p>
            <p className="mt-4 text-sm font-semibold text-ink-950">Factors that affect pricing include:</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {PRICING_FACTORS.map((factor) => (
                <div key={factor} className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm leading-6 text-ink-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <span>{factor}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm leading-6 text-ink-600">
              Premium Bitcoin mining machines generally offer better efficiency and higher long-term returns, while entry-level models are ideal
              for beginners looking to start mining with a lower initial investment. Instead of purchasing the cheapest machine available,
              consider the overall value, reliability, and expected return over its lifespan.
            </p>
          </Card>
          <Card className="flex h-full flex-col p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-ink-950">What Makes an ASIC Miner Profitable?</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">
              One of the biggest questions miners ask is: &ldquo;Which ASIC miner is the most profitable?&rdquo; The answer depends on multiple
              variables rather than one single machine.
            </p>
            <p className="mt-4 text-sm font-semibold text-ink-950">The most profitable ASIC miner balances:</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {PROFITABLE_TRAITS.map((trait) => (
                <div key={trait} className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm leading-6 text-ink-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <span>{trait}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm leading-6 text-ink-600">
              Choosing an energy-efficient miner often generates better long-term returns than simply choosing the machine with the highest
              hashrate.
            </p>
            <div className="mt-6">
              <Button href="/asic-miner-profitability" variant="secondary">Open profitability calculator</Button>
            </div>
          </Card>
        </div>
      </Section>

      {/* Profitability factors */}
      <Section className="py-10 sm:py-12 lg:py-14" eyebrow="Returns" title="Understanding Mining Profitability">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROFITABILITY_FACTORS.map((factor) => (
            <Card key={factor.title} className="p-5 sm:p-6">
              <h3 className="font-semibold text-ink-950">{factor.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-600">{factor.description}</p>
            </Card>
          ))}
        </div>
        <Card className="mt-8 p-6 sm:p-8">
          <h3 className="text-lg font-semibold text-ink-950">How to Calculate Mining ROI</h3>
          <p className="mt-3 text-sm leading-6 text-ink-600">
            Before you buy an ASIC miner in India, calculate your expected Return on Investment (ROI). Consider the following:
          </p>
          <BulletGrid items={ROI_FACTORS} />
          <p className="mt-4 text-sm leading-6 text-ink-600">
            A proper ROI calculation helps you compare different mining machines and identify the best investment based on your budget and
            mining goals.
          </p>
        </Card>
      </Section>

      {/* Setup */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Infrastructure</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Building an Efficient Mining Setup</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          Buying the right machine is only part of the process. A professional mining setup should include reliable power, cooling,
          ventilation, and monitoring to improve stability, safety, and long-term performance.
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SETUP_ITEMS.map((item) => (
            <div key={item} className="flex items-start gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-ink-700">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
              <span>{item}</span>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-4xl text-base leading-7 text-ink-600">
          Investing in quality{" "}
          <Link href="/mining/hardware" className="font-semibold text-brand-600 hover:underline">crypto mining hardware</Link> helps
          minimize downtime and improve mining efficiency.
        </p>
        <div className="mt-6">
          <Button href="/mining/hardware">Browse mining hardware</Button>
        </div>
      </Section>

      {/* Cooling */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Performance</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Why Cooling Is Essential for ASIC Miners</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          ASIC miners operate continuously and generate significant heat. A proper cooling system not only protects your investment but
          also helps maintain consistent mining profitability.
        </p>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Without proper cooling, miners may experience:</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {COOLING_RISKS.map((risk) => (
                <div key={risk} className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm leading-6 text-ink-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <span>{risk}</span>
                </div>
              ))}
            </div>
          </Card>
          <Card className="flex h-full flex-col p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">To improve performance:</h3>
            <div className="mt-4 grid gap-3">
              {COOLING_TIPS.map((tip) => (
                <div key={tip} className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm leading-6 text-ink-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <span>{tip}</span>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <Button href="/cooling-noise">Cooling guide</Button>
            </div>
          </Card>
        </div>
      </Section>

      {/* Maintenance */}
      <Section className="py-10 sm:py-12 lg:py-14" eyebrow="Upkeep" title="ASIC Miner Maintenance Tips">
        <p className="mb-8 max-w-4xl text-base leading-7 text-ink-600">
          Regular maintenance ensures your Bitcoin mining machine continues to perform efficiently.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MAINTENANCE_TIPS.map((tip) => (
            <Card key={tip.title} className="p-5 sm:p-6">
              <h3 className="font-semibold text-ink-950">{tip.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-600">{tip.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Profit mistakes */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <Card className="p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-ink-950">Common Mistakes That Reduce Mining Profitability</h2>
          <p className="mt-3 text-sm leading-6 text-ink-600">Many miners unknowingly reduce their profits by making avoidable mistakes.</p>
          <BulletGrid items={PROFIT_MISTAKES} />
          <p className="mt-4 text-sm leading-6 text-ink-600">
            By avoiding these mistakes, you can improve equipment reliability and maximize long-term mining returns.
          </p>
        </Card>
      </Section>

      {/* Why Choose CryptoMineHub */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="mx-auto mb-10 max-w-4xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Your mining partner</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Why Choose CryptoMineHub</h2>
          <p className="mt-4 text-base leading-7 text-ink-600">
            Choosing the right ASIC miner is only the beginning of your cryptocurrency mining journey. At CryptoMineHub, we go beyond simply
            selling mining machines. We aim to become your trusted cryptocurrency mining partner by providing quality products, technical
            expertise, and educational resources that help miners across India make informed decisions.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <Card key={item.title} className="p-5 sm:p-6">
              <h3 className="font-semibold text-ink-950">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-600">{item.description}</p>
            </Card>
          ))}
        </div>
        <Card className="mt-8 overflow-hidden">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
            <div className="p-8 sm:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Powered by Rana Global Traders</p>
              <p className="mt-4 text-base leading-7 text-ink-600">
                CryptoMineHub has over three years of experience in the cryptocurrency mining industry and has been actively involved in the
                buying, selling, and repair of ASIC miners since February 2025. From first-time buyers to commercial mining farms, we provide
                complete mining solutions designed to support every stage of your mining journey.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {(
                  [
                    [ShieldCheck, "Genuine hardware"],
                    [Package, "Pan-India delivery"],
                    [Headphones, "Expert support"],
                  ] as const
                ).map(([Icon, label]) => (
                  <div key={label} className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-3 text-sm font-medium text-ink-700">
                    <Icon className="h-4 w-4 text-brand-600" />
                    {label}
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="/buy-asic-miners">Browse miners</Button>
                <Button href="/contact-us" variant="secondary">Get consultation</Button>
              </div>
            </div>
            <div className="relative min-h-[16rem] bg-slate-100 lg:min-h-full">
              <Image src={ABOUT_IMAGES.repair} alt="CryptoMineHub ASIC miner buying guide and support in India" fill className="object-cover" sizes="50vw" />
            </div>
          </div>
        </Card>
      </Section>

      {/* FAQ */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">FAQ</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Frequently Asked Questions</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Find answers to the most common questions about buying ASIC miners in India, choosing Bitcoin mining machines, and
              understanding profitability before you invest.
            </p>
            <ul className="mt-6 grid gap-2">
              {[
                "Choosing the right mining machine",
                "New vs used ASIC miners",
                "Mining profitability in India",
                "Home mining requirements",
              ].map((topic) => (
                <li key={topic} className="flex items-start gap-2 text-sm leading-6 text-ink-600">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-6 text-ink-600">
              Still have questions? Our mining experts can help you compare models and choose the best ASIC miner for your goals.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/contact-us">Contact our experts</Button>
              <Button href="/buy-asic-miners" variant="secondary">Browse ASIC miners</Button>
            </div>
          </div>
          <BuyAsicMinersInIndiaFaq />
        </div>
      </Section>

      {/* Explore more */}
      <Section className="py-10 sm:py-12 lg:py-14" eyebrow="Keep exploring" title="Explore More from CryptoMineHub">
        <p className="mb-8 max-w-3xl text-base leading-7 text-ink-600">
          Continue learning and discover the right products for your mining needs.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Card className="p-6">
            <h3 className="font-semibold text-ink-950">Mining Products</h3>
            <ul className="mt-4 grid gap-2">
              {PRODUCT_LINKS.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm font-medium text-brand-600 hover:underline">{item.label}</Link>
                </li>
              ))}
            </ul>
          </Card>
          <Card className="p-6">
            <h3 className="font-semibold text-ink-950">Services</h3>
            <ul className="mt-4 grid gap-2">
              {SERVICE_LINKS.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm font-medium text-brand-600 hover:underline">{item.label}</Link>
                </li>
              ))}
            </ul>
          </Card>
          <Card className="p-6">
            <h3 className="font-semibold text-ink-950">Learning Resources</h3>
            <ul className="mt-4 grid gap-2">
              {LEARNING_LINKS.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm font-medium text-brand-600 hover:underline">{item.label}</Link>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      {/* CTA */}
      <Section className="border-t border-slate-200 bg-ink-950 py-14 text-white sm:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Start Your Mining Journey Today</h2>
          <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
            Investing in cryptocurrency mining begins with the right knowledge and the right equipment. Whether you&apos;re purchasing your first
            ASIC miner, expanding your mining farm, or upgrading your existing Bitcoin mining machine, selecting genuine hardware and
            understanding key factors like efficiency, profitability, and maintenance are essential for long-term success.
          </p>
          <p className="mt-4 text-base leading-7 text-white/75">
            At CryptoMineHub, we&apos;re committed to helping miners across India succeed by providing trusted mining solutions, expert guidance,
            and reliable after-sales support.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/buy-asic-miners">Browse ASIC miners</Button>
            <Button href="/guides" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
              Explore guides
            </Button>
            <Button href="/contact-us" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
              Contact our experts
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
