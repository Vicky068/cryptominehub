import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  CheckCircle2,
  Cpu,
  DollarSign,
  Headphones,
  ShieldCheck,
  Thermometer,
  Wrench,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { CryptoMiningForBeginnersFaq } from "@/features/guides/crypto-mining-for-beginners-faq";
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

const MINING_STEPS = [
  "Users make cryptocurrency transactions.",
  "Transactions are collected into a new block.",
  "Miners compete to solve a complex cryptographic puzzle.",
  "The first miner to solve the puzzle validates the block.",
  "The verified block is added to the blockchain.",
  "The successful miner receives mining rewards and transaction fees.",
] as const;

const BLOCKCHAIN_BLOCK_ITEMS = [
  "Verified transaction data",
  "A timestamp",
  "A cryptographic hash",
  "The previous block's hash",
] as const;

const ASIC_ADVANTAGES = [
  "Extremely high hashrates",
  "Better energy efficiency",
  "Lower operating costs per unit of computing power",
  "Reliable 24/7 performance",
  "Higher long-term profitability",
] as const;

const POPULAR_COINS = [
  "Bitcoin (BTC) – Mined using the SHA-256 algorithm with ASIC miners.",
  "Litecoin (LTC) – Uses the Scrypt algorithm and requires compatible ASIC miners.",
  "Dogecoin (DOGE) – Often merge-mined with Litecoin using Scrypt ASIC miners.",
  "Kaspa (KAS) – Uses the kHeavyHash algorithm with compatible ASIC hardware.",
] as const;

const MINING_BRANDS = ["Bitmain Antminer", "MicroBT WhatsMiner", "Canaan AvalonMiner", "Goldshell", "Jasminer"] as const;

const MINING_SETUP_ITEMS = [
  "ASIC Miner",
  "Stable Internet Connection",
  "Reliable Electrical Supply",
  "High-Quality Power Distribution",
  "Cooling System",
  "Ventilation",
  "Mining Rack or Shelf",
  "Surge Protection",
  "Cryptocurrency Wallet",
] as const;

const POOL_BENEFITS = [
  "More consistent payouts",
  "Lower income fluctuations",
  "Easier setup for beginners",
  "Better long-term stability",
  "Access to performance monitoring tools",
] as const;

const IDEAL_MINER_TRAITS = [
  "High Energy Efficiency",
  "Reliable Performance",
  "Easy Setup",
  "Stable Firmware",
  "Good Cooling Design",
  "Strong Manufacturer Support",
  "Readily Available Spare Parts",
] as const;

const BEGINNER_MISTAKES = [
  "Buying outdated mining machines without checking efficiency",
  "Ignoring electricity costs before purchasing hardware",
  "Installing miners in poorly ventilated areas",
  "Choosing hardware based only on price instead of performance",
  "Failing to monitor temperature and machine health",
  "Skipping regular maintenance and cleaning",
  "Purchasing mining equipment from unverified sellers",
] as const;

const STARTUP_COSTS = [
  "ASIC Miner or Bitcoin Mining Machine",
  "Power Supply Unit (PSU)",
  "Electrical Installation",
  "Cooling Equipment",
  "Network Setup",
  "Mining Rack",
  "Cables and Accessories",
  "Internet Connection",
  "Maintenance Tools",
] as const;

const MINING_HARDWARE = [
  "ASIC Miners",
  "Power Supply Units (PSUs)",
  "Cooling Fans",
  "Heat Sinks",
  "Network Switches",
  "Ethernet Cables",
  "Surge Protectors",
  "Voltage Stabilizers",
  "Mining Racks",
  "Control Boards",
  "Hash Boards",
  "Replacement Fans",
] as const;

const COOLING_RISKS = [
  "Lower Hashrate",
  "Increased Power Consumption",
  "Unexpected Shutdowns",
  "Fan Failures",
  "Hash Board Damage",
  "Reduced Equipment Lifespan",
] as const;

const COOLING_TIPS = [
  "Ensure proper airflow around each miner.",
  "Keep the mining environment clean and dust-free.",
  "Monitor machine temperatures regularly.",
  "Clean fans and heat sinks periodically.",
  "Avoid placing miners in enclosed spaces with poor ventilation.",
] as const;

const MAINTENANCE_TIPS = [
  "Inspect cooling fans regularly.",
  "Remove dust using compressed air.",
  "Monitor operating temperatures.",
  "Check cables and power connections.",
  "Update firmware when recommended by the manufacturer.",
  "Replace damaged components promptly.",
  "Schedule professional servicing if performance declines.",
] as const;

const PROFIT_MISTAKES = [
  "Buying mining hardware without comparing efficiency.",
  "Ignoring electricity costs.",
  "Installing miners in poorly ventilated areas.",
  "Delaying maintenance and repairs.",
  "Purchasing equipment from unreliable sellers.",
  "Running outdated firmware.",
  "Expanding too quickly without planning operational costs.",
] as const;

const LEGAL_CHECKLIST = [
  "Follow local electricity regulations.",
  "Maintain proper financial records.",
  "Understand applicable tax obligations.",
  "Stay updated on regulatory developments.",
] as const;

const WHY_CHOOSE = [
  "Buy ASIC miners in India",
  "Upgrade your existing Bitcoin mining machine",
  "Purchase used ASIC miners",
  "Find reliable crypto mining hardware",
] as const;

const BEGINNER_RESOURCES = [
  { label: "What Is an ASIC Miner?", href: "/guides/crypto-mining-for-beginners" },
  { label: "How Bitcoin Mining Works", href: "/guides/crypto-mining-for-beginners" },
  { label: "Bitcoin Mining for Beginners", href: "/guides/crypto-mining-for-beginners" },
  { label: "ASIC Miner vs GPU Mining", href: "/guides/crypto-mining-for-beginners" },
] as const;

const BUYING_RESOURCES = [
  { label: "Buy ASIC Miners in India", href: "/guides/buy-asic-miners-in-india" },
  { label: "New vs Used ASIC Miners", href: "/used-asic-miners" },
  { label: "Best Bitcoin Mining Machine", href: "/buy-asic-miners" },
  { label: "Best ASIC Miner for Beginners", href: "/buy-asic-miners" },
] as const;

const MINING_RESOURCES = [
  { label: "ASIC Miner Profitability Guide", href: "/guides/asic-miner-profitability-guide" },
  { label: "Crypto Mining Hardware", href: "/mining/hardware" },
  { label: "ASIC Miner Repair Services", href: "/asic-miner-repair-india" },
  { label: "Cooling & Noise Solutions", href: "/cooling-noise" },
] as const;

export function CryptoMiningForBeginnersPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-ink-950">
        <div className="absolute inset-0">
          <Image
            src="/images/site/hero.png"
            alt="Crypto Mining for Beginners Guide showing ASIC miners, Bitcoin mining machines, blockchain mining process, and crypto mining hardware in India"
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
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-300">Beginner guide · 2026</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Crypto Mining for Beginners: The Complete Guide to Getting Started in 2026
              </h1>
              <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
                Learn How Cryptocurrency Mining Works, Choose the Right ASIC Miner, and Start Your Mining Journey with Confidence.
              </p>
              <p className="mt-4 text-base leading-7 text-white/75">
                Cryptocurrency mining has transformed from a niche technology into a global industry that powers blockchain networks
                and creates opportunities for individuals and businesses to earn digital assets. If you&apos;re searching for crypto mining
                for beginners, you&apos;re likely wondering how mining works, what equipment you need, and whether it is still profitable in 2026.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="#how-to-start">How to start mining</Button>
                <Button href="/buy-asic-miners" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
                  Browse ASIC miners
                </Button>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
              <Image
                src="/images/site/hero.png"
                alt="Crypto Mining for Beginners Guide showing ASIC miners, Bitcoin mining machines, blockchain mining process, and crypto mining hardware in India"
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
            This comprehensive guide will help you understand the fundamentals of cryptocurrency mining, explain how Bitcoin mining
            works, and show you how to choose the right ASIC miner for your goals. Whether you&apos;re planning to mine from home or build a
            larger mining setup, learning the basics is the first step toward making informed decisions.
          </p>
          <p>
            At CryptoMineHub, we help miners across India find genuine{" "}
            <Link href="/buy-asic-miners" className="font-semibold text-brand-600 hover:underline">
              ASIC miners
            </Link>
            , Bitcoin mining machines,{" "}
            <Link href="/mining/hardware" className="font-semibold text-brand-600 hover:underline">
              crypto mining hardware
            </Link>
            , and expert guidance to build reliable and efficient mining operations. Through this guide, you&apos;ll gain practical
            knowledge that will help you avoid common beginner mistakes and better understand the world of cryptocurrency mining.
          </p>
        </div>
      </Section>

      {/* What is crypto mining */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Fundamentals</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">What Is Crypto Mining?</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Crypto mining is the process of verifying cryptocurrency transactions and adding them to a blockchain network. Instead of a
              central authority approving transactions, thousands of specialized computers around the world work together to validate them
              through complex mathematical calculations.
            </p>
            <p className="mt-4 text-base leading-7 text-ink-600">
              When a miner successfully validates a block of transactions, they receive cryptocurrency rewards. This decentralized process
              helps keep blockchain networks secure, transparent, and resistant to fraud.
            </p>
            <p className="mt-4 text-base leading-7 text-ink-600">
              While many cryptocurrencies use different consensus mechanisms, Bitcoin relies on Proof of Work (PoW), which requires powerful
              mining hardware to solve cryptographic puzzles. As competition has increased, mining has evolved from using personal computers
              to highly specialized ASIC miners designed specifically for cryptocurrency mining.
            </p>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Today, if you&apos;re planning to start Bitcoin mining in India, using a dedicated Bitcoin mining machine is the most efficient
              way to participate in the network.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 shadow-card">
            <Image src="/images/site/hero.png" alt="How cryptocurrency mining works with ASIC miners" fill className="object-cover" sizes="50vw" />
          </div>
        </div>
      </Section>

      {/* How mining works */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">The process</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">How Does Cryptocurrency Mining Work?</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          To understand cryptocurrency mining, imagine thousands of computers competing to solve a mathematical puzzle. Every time users
          send cryptocurrency, those transactions are grouped into a block. Before the block can be added to the blockchain, miners must
          verify it.
        </p>
        <p className="mt-4 font-semibold text-ink-950">The mining process generally follows these steps:</p>
        <ol className="mt-4 grid gap-3 sm:grid-cols-2">
          {MINING_STEPS.map((step, index) => (
            <li key={step} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm leading-6 text-ink-600 sm:text-base">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-50 text-sm font-bold text-brand-600">{index + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-4xl text-base leading-7 text-ink-600">
          This process repeats continuously, allowing blockchain networks to remain secure while rewarding miners for contributing computing
          power. For beginners, understanding this workflow is important because it explains why mining hardware performance, hashrate, and
          electricity efficiency have such a significant impact on profitability.
        </p>
      </Section>

      {/* Blockchain */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Technology</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Understanding Blockchain and Mining</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              A blockchain is a digital ledger that records every cryptocurrency transaction in chronological order. Unlike traditional
              banking systems, no single company or government controls the blockchain. Instead, it is maintained by a distributed network
              of miners and nodes.
            </p>
            <p className="mt-4 font-semibold text-ink-950">Each block contains:</p>
            <BulletGrid items={BLOCKCHAIN_BLOCK_ITEMS} />
            <p className="mt-6 text-base leading-7 text-ink-600">
              Because each block is connected to the one before it, altering past transactions becomes extremely difficult. This is one of
              the main reasons blockchain technology is considered secure.
            </p>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Mining plays a crucial role in this system by validating new transactions and protecting the network against fraudulent
              activity. Without miners, blockchain networks like Bitcoin would not be able to function efficiently.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 shadow-card">
            <Image
              src="/images/site/hero.png"
              alt="Blockchain and cryptocurrency mining explained for beginners"
              fill
              className="object-cover"
              sizes="50vw"
            />
          </div>
        </div>
      </Section>

      {/* Mining types */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Mining methods</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Different Types of Crypto Mining</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          Before purchasing mining equipment, it&apos;s important to understand the different methods available. Each type of mining has its
          own advantages, costs, and technical requirements.
        </p>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">ASIC Mining</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">
              ASIC (Application-Specific Integrated Circuit) mining is the most efficient method for mining cryptocurrencies like Bitcoin.
              ASIC miners are purpose-built machines designed to perform one specific task—mining using a particular algorithm.
            </p>
            <p className="mt-4 text-sm font-semibold text-ink-950">Compared to other mining methods, ASIC miners offer:</p>
            <BulletGrid items={ASIC_ADVANTAGES} />
            <p className="mt-4 text-sm leading-6 text-ink-600">
              If you&apos;re serious about Bitcoin mining for beginners, an ASIC miner is the recommended choice.
            </p>
          </Card>
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">GPU Mining</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">
              GPU mining uses graphics cards to mine cryptocurrencies. While GPUs remain useful for certain coins, they are significantly
              less efficient than ASIC miners for Bitcoin mining.
            </p>
            <p className="mt-4 text-sm leading-6 text-ink-600">
              GPU mining offers flexibility because a single graphics card can mine different cryptocurrencies, but it typically consumes
              more electricity relative to the mining power produced.
            </p>
          </Card>
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">CPU Mining</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">
              CPU mining uses a computer&apos;s processor to mine cryptocurrency. Although it was common in the early days of cryptocurrency,
              it is no longer practical for most major coins due to its low performance and profitability.
            </p>
            <p className="mt-4 text-sm leading-6 text-ink-600">
              For most beginners, CPU mining is best viewed as a learning tool rather than a profitable mining method.
            </p>
          </Card>
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Cloud Mining</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">
              Cloud mining allows users to rent mining power from remote data centers instead of owning physical hardware. While it
              removes the need to manage equipment, profitability depends on contract terms, provider reliability, and market conditions.
            </p>
            <p className="mt-4 text-sm leading-6 text-ink-600">
              Before investing in cloud mining, beginners should carefully evaluate the provider and understand all associated costs.
            </p>
          </Card>
        </div>
      </Section>

      {/* Why ASIC */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Recommended approach</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Why ASIC Mining Is the Best Choice for Beginners</h2>
          <p className="mt-4 text-base leading-7 text-ink-600">
            For anyone planning to build a long-term cryptocurrency mining operation, ASIC mining remains the most practical and profitable
            solution. Modern ASIC miners are specifically designed for high-performance cryptocurrency mining and provide significant
            advantages over GPUs and CPUs. They deliver better hashrates, lower energy consumption per terahash, and more consistent
            performance, making them ideal for beginners who want reliable results.
          </p>
          <p className="mt-4 text-base leading-7 text-ink-600">
            Whether you&apos;re looking to{" "}
            <Link href="/buy-asic-miners" className="font-semibold text-brand-600 hover:underline">
              buy an ASIC miner in India
            </Link>
            , compare the latest Bitcoin mining machines, or understand crypto mining hardware, starting with the right equipment is one of
            the most important decisions you&apos;ll make.
          </p>
          <p className="mt-4 text-base leading-7 text-ink-600">
            In the next section, we&apos;ll explore how to start crypto mining in India, the equipment you&apos;ll need, how to choose the best ASIC
            miner for your budget, and the key factors that affect mining profitability.
          </p>
        </div>
      </Section>

      {/* How to start */}
      <div id="how-to-start">
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Getting started</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">How to Start Crypto Mining in India</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          Once you understand how cryptocurrency mining works, the next step is setting up your mining operation. While crypto mining may seem
          technical at first, getting started becomes much easier when you follow a structured approach. Whether you&apos;re mining as a hobby
          or planning to build a commercial mining farm, choosing the right ASIC miner, reliable crypto mining hardware, and understanding
          your operating costs are the keys to long-term success.
        </p>
        <p className="mt-4 text-base leading-7 text-ink-600">
          If you&apos;re planning to start crypto mining in India, pay close attention to your electricity costs, machine efficiency, and the
          quality of your mining equipment. These factors directly impact your{" "}
          <Link href="/asic-miner-profitability" className="font-semibold text-brand-600 hover:underline">
            mining profitability
          </Link>
          .
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <Card className="h-full p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950 sm:text-xl">Step 1: Choose the Cryptocurrency You Want to Mine</h3>
            <p className="mt-3 text-base leading-6 text-ink-600">
              Before purchasing any mining hardware, decide which cryptocurrency you want to mine. Different cryptocurrencies use different
              mining algorithms, meaning not every mining machine can mine every coin.
            </p>
            <p className="mt-4 font-semibold text-ink-950">Some of the most popular mineable cryptocurrencies include:</p>
            <CardCheckList items={POPULAR_COINS} />
            <p className="mt-4 text-base leading-6 text-ink-600">
              Among these, Bitcoin mining remains the most popular because of its strong ecosystem, high liquidity, and wide availability of
              mining hardware.
            </p>
            <p className="mt-3 text-base leading-6 text-ink-600">
              <strong>Tip:</strong> If you&apos;re a beginner, it&apos;s generally easier to start with Bitcoin mining using a reliable Bitcoin mining
              machine from a trusted manufacturer.
            </p>
          </Card>

          <Card className="h-full p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950 sm:text-xl">Step 2: Select the Right ASIC Miner</h3>
            <p className="mt-3 text-base leading-6 text-ink-600">
              Your mining machine is the foundation of your entire mining operation. Choosing the wrong hardware can lead to high electricity
              costs, low profitability, and frequent maintenance issues.
            </p>
            <div className="mt-4 space-y-3 text-base leading-6 text-ink-600">
              <p><strong className="text-ink-950">Hashrate</strong> — Measures how many calculations a mining machine can perform every second. A higher hashrate generally means better mining performance.</p>
              <p><strong className="text-ink-950">Power Consumption</strong> — Electricity is one of the biggest ongoing expenses. Machines with lower power consumption while maintaining a high hashrate are usually more profitable.</p>
              <p><strong className="text-ink-950">Energy Efficiency</strong> — Evaluate efficiency in Joules per Terahash (J/TH). Lower J/TH values indicate better energy efficiency.</p>
              <p><strong className="text-ink-950">Reliability</strong> — Choose miners from well-known manufacturers with a proven track record for performance and durability.</p>
            </div>
            <p className="mt-4 font-semibold text-ink-950">Leading brands include:</p>
            <CardCheckList items={MINING_BRANDS} />
            <p className="mt-4 text-base leading-6 text-ink-600">
              At CryptoMineHub, you can explore a wide range of{" "}
              <Link href="/buy-asic-miners" className="font-semibold text-brand-600 hover:underline">ASIC miners</Link>, Bitcoin miners, and crypto mining hardware suitable for beginners and professional miners alike.
            </p>
          </Card>

          <Card className="h-full p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950 sm:text-xl">Step 3: Prepare Your Mining Setup</h3>
            <p className="mt-3 text-base leading-6 text-ink-600">
              A successful mining operation requires more than just a mining machine. Proper installation and infrastructure help maximize
              uptime and protect your investment.
            </p>
            <p className="mt-4 font-semibold text-ink-950">A typical mining setup includes:</p>
            <CardCheckList items={MINING_SETUP_ITEMS} />
            <p className="mt-4 text-base leading-6 text-ink-600">
              Good airflow is especially important because ASIC miners generate significant heat during continuous operation. Installing your
              equipment in a cool, dust-free, and well-ventilated area helps improve efficiency and extend the lifespan of your hardware.
            </p>
          </Card>

          <Card className="h-full p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950 sm:text-xl">Step 4: Join a Mining Pool</h3>
            <p className="mt-3 text-base leading-6 text-ink-600">
              Mining independently can be difficult because competition on blockchain networks is extremely high. Most beginners choose to
              join a mining pool, where thousands of miners combine their computing power. When the pool successfully mines a block, rewards
              are distributed among participants based on the amount of computing power they contribute.
            </p>
            <p className="mt-4 font-semibold text-ink-950">Benefits of joining a mining pool include:</p>
            <CardCheckList items={POOL_BENEFITS} />
            <p className="mt-4 text-base leading-6 text-ink-600">
              Choosing a reputable mining pool can significantly improve your overall mining experience.
            </p>
          </Card>
        </div>
      </Section>
      </div>

      {/* Mining terms */}
      <Section className="py-10 sm:py-12 lg:py-14" eyebrow="Key concepts" title="Understanding Important Mining Terms">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <InfoCard icon={Zap} title="Hashrate">
            Hashrate represents the processing power of your mining machine. It determines how quickly your miner can solve cryptographic
            calculations. A higher hashrate generally improves your mining potential, but it should always be considered alongside electricity
            consumption.
          </InfoCard>
          <InfoCard icon={Cpu} title="Power Consumption">
            Power consumption is measured in watts (W) and indicates how much electricity your mining machine uses while operating. Lower
            power consumption combined with a strong hashrate results in better efficiency and improved profitability.
          </InfoCard>
          <InfoCard icon={DollarSign} title="Mining Difficulty">
            Mining difficulty refers to how challenging it is to validate new blocks on a blockchain network. As more miners join the network,
            the difficulty increases, making it harder to earn rewards with less powerful equipment.
          </InfoCard>
          <InfoCard icon={ShieldCheck} title="Mining Rewards">
            Mining rewards consist of block rewards and transaction fees. These rewards are distributed when new blocks are successfully mined
            and validated.
          </InfoCard>
        </div>
      </Section>

      {/* Best ASIC for beginners */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Hardware selection</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Choosing the Best ASIC Miner for Beginners</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              If you&apos;re buying your first mining machine, focus on finding a balance between performance, efficiency, and budget instead of
              simply choosing the most powerful model.
            </p>
            <p className="mt-4 font-semibold text-ink-950">The ideal ASIC miner for beginners should offer:</p>
            <BulletGrid items={IDEAL_MINER_TRAITS} />
            <p className="mt-6 text-base leading-7 text-ink-600">
              It&apos;s also worth considering future maintenance and repair availability. Purchasing from a trusted supplier ensures access to
              technical support, genuine replacement parts, and after-sales service.
            </p>
            <div className="mt-6">
              <Button href="/buy-asic-miners">Browse ASIC miners</Button>
            </div>
          </div>
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Common Mistakes New Miners Should Avoid</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">
              Many beginners lose money because they overlook important aspects of cryptocurrency mining. Avoiding these mistakes can save both
              time and investment.
            </p>
            <BulletGrid items={BEGINNER_MISTAKES} />
            <p className="mt-4 text-sm leading-6 text-ink-600">
              Taking time to research your options and buying genuine equipment from a trusted supplier can help you avoid unnecessary
              problems and improve your overall mining experience.
            </p>
          </Card>
        </div>
      </Section>

      {/* Profitability */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Returns</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Is Crypto Mining Profitable in India?</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          One of the most common questions beginners ask is, &ldquo;Is crypto mining profitable in India?&rdquo; The answer is yes—but profitability
          depends on choosing the right mining hardware, managing electricity costs, and maintaining efficient mining operations.
        </p>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          Successful mining isn&apos;t just about purchasing the most expensive Bitcoin mining machine. Profitability is influenced by several
          factors, including the cryptocurrency you&apos;re mining, network difficulty, electricity rates, machine efficiency, and overall
          operational costs. If these factors are managed properly, ASIC miners can provide consistent performance and long-term returns.
        </p>

        <h3 className="mt-10 text-xl font-semibold text-ink-950">Factors That Affect Mining Profitability</h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <InfoCard icon={Cpu} title="1. ASIC Miner Efficiency">
            Modern ASIC miners produce more computing power while consuming less electricity. When comparing machines, pay attention to energy
            efficiency (J/TH). A miner with better efficiency can often generate better returns over time.
          </InfoCard>
          <InfoCard icon={Zap} title="2. Electricity Cost">
            Electricity is typically the largest ongoing expense. Since ASIC miners run 24/7, even small differences in electricity rates can
            significantly impact profitability. Calculate your estimated monthly power costs before buying.
          </InfoCard>
          <InfoCard icon={DollarSign} title="3. Bitcoin Price">
            The value of Bitcoin directly affects mining revenue. When Bitcoin prices increase, mining rewards become more valuable. During
            market downturns, efficient mining hardware becomes even more important.
          </InfoCard>
          <InfoCard icon={ShieldCheck} title="4. Mining Difficulty">
            Mining difficulty adjusts automatically as more miners join the blockchain network. Higher difficulty means your machine has to
            perform more calculations to earn rewards.
          </InfoCard>
          <InfoCard icon={Wrench} title="5. Machine Uptime">
            A mining machine only generates revenue while it&apos;s running. Frequent downtime caused by overheating, hardware failures, or poor
            maintenance reduces overall earnings.
          </InfoCard>
        </div>
        <div className="mt-8">
          <Button href="/asic-miner-profitability">Explore profitability guide</Button>
        </div>
      </Section>

      {/* Costs & hardware */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">How Much Does It Cost to Start Crypto Mining?</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              The investment required depends on the size of your mining operation and the type of equipment you choose.
            </p>
            <p className="mt-4 font-semibold text-ink-950">Your initial costs may include:</p>
            <BulletGrid items={STARTUP_COSTS} />
            <p className="mt-6 text-base leading-7 text-ink-600">
              Many beginners start with a single ASIC miner and expand their setup as they gain experience. This allows them to understand
              mining operations before investing in additional hardware.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Essential Crypto Mining Hardware</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              A successful mining operation depends on more than just the mining machine itself. Supporting hardware plays a major role in
              maintaining performance and reducing downtime.
            </p>
            <BulletGrid items={MINING_HARDWARE} />
            <p className="mt-6 text-base leading-7 text-ink-600">
              Choosing reliable{" "}
              <Link href="/mining/hardware" className="font-semibold text-brand-600 hover:underline">crypto mining hardware</Link> helps ensure
              stable operation and extends the lifespan of your mining equipment.
            </p>
          </div>
        </div>
      </Section>

      {/* Cooling & maintenance */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="flex h-full flex-col p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Performance</p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-ink-950 sm:text-2xl">Why Cooling Is Important for ASIC Miners</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              ASIC miners generate significant heat while operating continuously. Without proper cooling, excessive temperatures can lead to:
            </p>
            <CardCheckList items={COOLING_RISKS} />
            <p className="mt-4 font-semibold text-ink-950">To maintain optimal performance:</p>
            <CardCheckList items={COOLING_TIPS} />
            <p className="mt-4 text-base leading-7 text-ink-600">
              A well-designed cooling system improves both machine reliability and mining profitability.
            </p>
            <div className="mt-6">
              <Button href="/cooling-noise" variant="secondary">Cooling &amp; noise guide</Button>
            </div>
          </Card>
          <Card className="flex h-full flex-col p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Upkeep</p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-ink-950 sm:text-2xl">Routine Maintenance Tips</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Preventive maintenance is one of the easiest ways to maximize the life of your mining equipment.
            </p>
            <p className="mt-4 font-semibold text-ink-950">Follow these best practices:</p>
            <CardCheckList items={MAINTENANCE_TIPS} />
            <p className="mt-4 text-base leading-7 text-ink-600">
              Routine maintenance helps reduce downtime and protects your investment.
            </p>
            <div className="mt-6">
              <Button href="/asic-miner-repair-india" variant="secondary">Repair services</Button>
            </div>
          </Card>
        </div>
      </Section>

      {/* Mistakes & legal */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink-950">Common Mistakes That Reduce Mining Profits</h2>
            <p className="mt-3 text-sm leading-6 text-ink-600">Even experienced miners can make mistakes that affect performance.</p>
            <BulletGrid items={PROFIT_MISTAKES} />
            <p className="mt-4 text-sm leading-6 text-ink-600">
              By avoiding these mistakes, miners can improve stability and increase long-term profitability.
            </p>
          </Card>
          <Card className="p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink-950">Is Crypto Mining Legal in India?</h2>
            <p className="mt-3 text-sm leading-6 text-ink-600">
              Many beginners wonder whether cryptocurrency mining is legal. As of now, there is no law in India that specifically prohibits
              cryptocurrency mining. Individuals and businesses can operate mining equipment, provided they comply with applicable laws and
              regulations, including taxation, electricity usage, and other legal requirements.
            </p>
            <p className="mt-3 text-sm leading-6 text-ink-600">
              However, regulations related to cryptocurrencies can evolve over time, so it&apos;s important to stay informed through official
              government announcements and consult a qualified legal or financial professional when needed.
            </p>
            <p className="mt-4 text-sm font-semibold text-ink-950">Before starting a mining operation, always:</p>
            <BulletGrid items={LEGAL_CHECKLIST} />
          </Card>
        </div>
      </Section>

      {/* Long-term success */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Preparing for Long-Term Mining Success</h2>
          <p className="mt-4 text-base leading-7 text-ink-600">
            Cryptocurrency mining is a long-term investment that rewards careful planning and efficient operations. Beginners who focus on
            selecting reliable ASIC miners, managing electricity costs, maintaining proper cooling, and performing regular maintenance are
            better positioned to achieve sustainable results.
          </p>
          <p className="mt-4 text-base leading-7 text-ink-600">
            Rather than chasing short-term market trends, successful miners prioritize equipment quality, operational efficiency, and
            continuous learning.
          </p>
        </div>
      </Section>

      {/* Why CryptoMineHub */}
      <GuideDarkSection className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-400">Your mining partner</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Why Choose CryptoMineHub for Your Cryptocurrency Mining Journey?
            </h2>
            <p className="mt-4 text-base leading-7 text-white/75">
              Starting your cryptocurrency mining journey requires more than just buying a mining machine—it requires choosing the right
              partner. At CryptoMineHub, we combine practical industry experience with reliable products and expert support to help miners
              across India make confident decisions.
            </p>
            <p className="mt-4 text-base leading-7 text-white/75">
              Powered by Rana Global Traders, CryptoMineHub has been actively involved in the cryptocurrency mining industry for over three
              years. Since February 2025, we have specialized in the buying, selling, and repair of ASIC miners, helping customers build
              efficient mining operations with genuine hardware and dependable technical support.
            </p>
            <p className="mt-4 font-semibold text-white">We help customers with:</p>
            <GuideDarkBulletGrid items={WHY_CHOOSE} />
            <p className="mt-6 text-base leading-7 text-white/75">
              We believe that informed decisions lead to successful mining operations. That&apos;s why we not only offer quality mining equipment
              but also create educational resources to help beginners and experienced miners stay updated with the latest mining technologies
              and best practices.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {(
                [
                  [ShieldCheck, "3+ years experience"],
                  [Thermometer, "Cooling guidance"],
                  [Headphones, "Expert support"],
                ] as const
              ).map(([Icon, label]) => (
                <div key={label} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-sm font-medium text-white/80">
                  <Icon className="h-4 w-4 text-brand-400" />
                  {label}
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 lg:aspect-auto lg:min-h-[20rem]">
            <Image src={ABOUT_IMAGES.repair} alt="CryptoMineHub ASIC miner support for beginners in India" fill className="object-cover" sizes="50vw" />
          </div>
        </div>
      </GuideDarkSection>

      {/* FAQ */}
      <Section className="py-10 sm:py-12 lg:py-14" eyebrow="FAQ" title="Frequently Asked Questions">
        <CryptoMiningForBeginnersFaq />
      </Section>

      {/* More resources */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14" eyebrow="Keep learning" title="Explore More Crypto Mining Resources">
        <p className="mb-8 max-w-3xl text-base leading-7 text-ink-600">
          Continue learning with our expert guides and discover the resources that best match your mining goals.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Card className="p-6">
            <h3 className="font-semibold text-ink-950">Beginner Guides</h3>
            <ul className="mt-4 grid gap-2">
              {BEGINNER_RESOURCES.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm font-medium text-brand-600 hover:underline">{item.label}</Link>
                </li>
              ))}
            </ul>
          </Card>
          <Card className="p-6">
            <h3 className="font-semibold text-ink-950">Buying Guides</h3>
            <ul className="mt-4 grid gap-2">
              {BUYING_RESOURCES.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm font-medium text-brand-600 hover:underline">{item.label}</Link>
                </li>
              ))}
            </ul>
          </Card>
          <Card className="p-6">
            <h3 className="font-semibold text-ink-950">Mining Resources</h3>
            <ul className="mt-4 grid gap-2">
              {MINING_RESOURCES.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm font-medium text-brand-600 hover:underline">{item.label}</Link>
                </li>
              ))}
            </ul>
          </Card>
        </div>
        <p className="mt-8 max-w-3xl text-base leading-7 text-ink-600">
          Whether you&apos;re just getting started or expanding an existing mining operation, our growing collection of guides is designed to help
          you make informed decisions and improve your mining performance.
        </p>
      </Section>

      {/* CTA */}
      <Section className="border-t border-slate-200 bg-ink-950 py-14 text-white sm:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Start Your Crypto Mining Journey with Confidence</h2>
          <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
            Learning the fundamentals of cryptocurrency mining is the first step toward building a successful mining operation. By understanding
            blockchain technology, selecting the right ASIC miner, monitoring profitability, and maintaining your equipment properly, you can
            create a more efficient and reliable mining setup.
          </p>
          <p className="mt-4 text-base leading-7 text-white/75">
            At CryptoMineHub, we&apos;re committed to helping miners across India access genuine ASIC miners, Bitcoin mining machines, used ASIC
            miners, and crypto mining hardware, backed by expert guidance and dependable customer support.
          </p>
          <p className="mt-4 text-base leading-7 text-white/75">
            Whether you&apos;re exploring crypto mining for beginners, planning to buy an ASIC miner in India, or searching for professional ASIC
            miner repair services, CryptoMineHub is your trusted partner for every stage of your mining journey.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/buy-asic-miners">Browse mining equipment</Button>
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
