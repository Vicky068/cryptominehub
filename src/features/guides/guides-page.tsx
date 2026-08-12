import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Cpu,
  DollarSign,
  Headphones,
  ShieldCheck,
  ShoppingCart,
  Thermometer,
  Wrench,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { cn } from "@/lib/utils";
import { guides } from "@/lib/data";
import { ABOUT_IMAGES } from "@/features/about/about-ui";
import { GuideDarkSection } from "@/features/guides/guide-dark-section";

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

function CategoryCard({
  icon: Icon,
  title,
  description,
  topics,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  topics: readonly string[];
}) {
  return (
    <Card className="h-full p-5 sm:p-6">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="mt-4 text-lg font-semibold text-ink-950">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-ink-600">{description}</p>
      <p className="mt-4 text-sm font-semibold text-ink-950">Topics include:</p>
      <ul className="mt-2 grid gap-1.5">
        {topics.map((topic) => (
          <li key={topic} className="flex items-start gap-2 text-sm leading-6 text-ink-600">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
            <span>{topic}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

const GUIDE_CATEGORIES = [
  {
    icon: ShoppingCart,
    title: "Buying Guides",
    description:
      "Learn how to choose the right ASIC miner based on hashrate, power efficiency, mining algorithm, electricity consumption, and return on investment. Our buying guides help you compare different mining machines, understand specifications, and confidently purchase the right hardware for your needs.",
    topics: [
      "How to Buy ASIC Miners in India",
      "Best Bitcoin Mining Machines",
      "New vs Used ASIC Miners",
      "Choosing the Right Crypto Miner",
    ],
  },
  {
    icon: Cpu,
    title: "Mining Hardware Guides",
    description:
      "Understand the technology behind cryptocurrency mining. Learn how ASIC miners work, discover the components of a Bitcoin mining machine, and explore mining accessories, power supplies, cooling systems, and other essential crypto mining hardware.",
    topics: [
      "What is an ASIC Miner?",
      "Crypto Mining Hardware Explained",
      "ASIC Miner Components",
      "Mining Accessories Guide",
    ],
  },
  {
    icon: DollarSign,
    title: "Profitability Guides",
    description:
      "Mining profitability depends on more than just hashrate. Learn how electricity costs, Bitcoin prices, mining difficulty, hardware efficiency, and operational expenses affect your mining returns. Our profitability guides help you calculate ROI and maximize long-term performance.",
    topics: [
      "ASIC Miner Profitability",
      "Bitcoin Mining ROI",
      "Electricity Cost for Mining",
      "Mining Profit Calculator",
    ],
  },
  {
    icon: Thermometer,
    title: "Cooling & Optimization",
    description:
      "Proper cooling and ventilation are essential for maintaining stable mining performance. Explore practical guides on reducing ASIC miner noise, preventing overheating, improving airflow, and extending the lifespan of your mining equipment.",
    topics: [
      "Cooling Solutions for ASIC Miners",
      "Mining Room Ventilation",
      "Reduce Mining Machine Noise",
      "Prevent ASIC Miner Overheating",
    ],
  },
  {
    icon: Wrench,
    title: "Repair & Maintenance",
    description:
      "Regular maintenance improves mining efficiency and extends equipment life. Learn how to diagnose common ASIC miner issues, understand repair procedures, and maintain your mining hardware for reliable long-term operation.",
    topics: [
      "ASIC Miner Repair",
      "Hash Board Repair",
      "ASIC Miner Maintenance Guide",
      "Preventive Maintenance Tips",
    ],
  },
] as const;

const WHY_LEARN = [
  "Understand ASIC miners and Bitcoin mining machines",
  "Compare new and used mining hardware",
  "Improve mining profitability",
  "Reduce equipment downtime",
  "Maintain mining hardware efficiently",
  "Select the right mining accessories",
  "Build scalable cryptocurrency mining operations",
] as const;

export function GuidesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-ink-950">
        <div className="absolute inset-0">
          <Image
            src="/images/site/hero.png"
            alt="Crypto Mining Guides by CryptoMineHub – ASIC Miners, Bitcoin Mining & Mining Hardware Resources"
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
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-300">Guides &amp; Resources</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Crypto Mining Guides &amp; Resources
              </h1>
              <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
                Learn Everything About ASIC Miners, Bitcoin Mining &amp; Crypto Mining Hardware
              </p>
              <p className="mt-4 text-base leading-7 text-white/75">
                Whether you&apos;re new to cryptocurrency mining or an experienced miner looking to optimize your setup,
                CryptoMineHub&apos;s Guides &amp; Resources section is your trusted destination for expert insights. Our comprehensive
                guides cover everything from ASIC miners, Bitcoin mining machines, crypto mining hardware, mining profitability,
                equipment maintenance, cooling solutions, and repair services.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="#explore-guides">Explore guides</Button>
                <Button href="/buy-asic-miners" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
                  Buy ASIC miners
                </Button>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
              <Image
                src="/images/site/hero.png"
                alt="Crypto Mining Guides by CryptoMineHub – ASIC Miners, Bitcoin Mining & Mining Hardware Resources"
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
        <p className="text-base leading-7 text-ink-600 sm:text-lg sm:leading-8">
          Powered by Rana Global Traders, CryptoMineHub combines more than three years of cryptocurrency mining industry
          experience with practical knowledge to help miners across India make informed decisions. Whether you&apos;re planning to{" "}
          <Link href="/buy-asic-miners" className="font-semibold text-brand-600 hover:underline">
            buy an ASIC miner in India
          </Link>
          , compare mining hardware, understand Bitcoin mining profitability, or maintain your mining equipment, our expert
          resources are designed to simplify every step of your mining journey.
        </p>
      </Section>

      {/* Explore categories */}
      <div id="explore-guides">
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="mb-8 sm:mb-10 lg:mb-12">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Browse by topic</p>
          <h2 className="text-3xl font-semibold tracking-tight text-ink-950 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.08]">
            Explore Our Crypto Mining Guides
          </h2>
          <p className="mt-3 max-w-5xl text-base leading-7 text-ink-600">
            Our guides are organized into categories so you can quickly find the information you need, whether you&apos;re buying
            your first mining machine or managing a professional mining operation.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {GUIDE_CATEGORIES.map((category, index) => (
            <div
              key={category.title}
              className={cn("lg:col-span-2", index === 3 && "lg:col-start-2")}
            >
              <CategoryCard
                icon={category.icon}
                title={category.title}
                description={category.description}
                topics={category.topics}
              />
            </div>
          ))}
        </div>
      </Section>
      </div>

      {/* Published guides */}
      <Section eyebrow="Latest articles" title="Featured mining guides" description="In-depth articles to help you buy, operate, and maintain ASIC mining hardware with confidence.">
        <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
          <Link href="/guides/crypto-mining-for-beginners" className="block">
            <Card className="h-full overflow-hidden border-brand-200 bg-gradient-to-r from-brand-50/80 to-white transition hover:-translate-y-1 hover:shadow-card">
              <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
                <div>
                  <Badge tone="blue">Featured · Beginner guide</Badge>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink-950 sm:text-2xl">
                    Crypto Mining for Beginners: The Complete Guide to Getting Started in 2026
                  </h3>
                  <p className="mt-4 text-sm leading-6 text-ink-600 sm:text-base">
                    Learn how cryptocurrency mining works, choose the right ASIC miner, and start your mining journey with confidence.
                  </p>
                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-brand-600">
                    18 min read
                    <ChevronRight className="h-4 w-4" />
                  </div>
                </div>
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200">
                  <Image
                    src="/images/site/hero.png"
                    alt="Crypto Mining for Beginners Guide showing ASIC miners, Bitcoin mining machines, blockchain mining process, and crypto mining hardware in India"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </div>
              </div>
            </Card>
          </Link>
          <Link href="/guides/buy-asic-miners-in-india" className="block">
            <Card className="h-full overflow-hidden border-brand-200 bg-gradient-to-r from-brand-50/80 to-white transition hover:-translate-y-1 hover:shadow-card">
              <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
                <div>
                  <Badge tone="blue">Featured · Buying guide</Badge>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink-950 sm:text-2xl">
                    Buy ASIC Miners in India: The Complete Guide to Choosing the Right Bitcoin Mining Machine
                  </h3>
                  <p className="mt-4 text-sm leading-6 text-ink-600 sm:text-base">
                    Learn how to buy genuine ASIC miners in India, compare Bitcoin mining machines, and choose the best crypto miner for your goals.
                  </p>
                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-brand-600">
                    20 min read
                    <ChevronRight className="h-4 w-4" />
                  </div>
                </div>
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200">
                  <Image
                    src="/images/site/hero.png"
                    alt="Buy ASIC Miners in India guide showing Bitcoin mining machines, ASIC miners, and crypto mining hardware available at CryptoMineHub"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </div>
              </div>
            </Card>
          </Link>
          <Link href="/guides/asic-miner-cooling-guide" className="block">
            <Card className="h-full overflow-hidden border-brand-200 bg-gradient-to-r from-brand-50/80 to-white transition hover:-translate-y-1 hover:shadow-card">
              <div className="p-6 sm:p-8">
                <Badge tone="blue">Featured · Cooling guide</Badge>
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink-950 sm:text-2xl">
                  ASIC Miner Cooling Guide: How to Keep Your Bitcoin Mining Machine Running Efficiently
                </h3>
                <p className="mt-4 text-sm leading-6 text-ink-600 sm:text-base">
                  Learn the best cooling methods for ASIC miners, prevent overheating, improve mining performance, and extend hardware lifespan.
                </p>
                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-brand-600">
                  22 min read
                  <ChevronRight className="h-4 w-4" />
                </div>
              </div>
            </Card>
          </Link>
          <Link href="/guides/mining-room-ventilation" className="block">
            <Card className="h-full overflow-hidden border-brand-200 bg-gradient-to-r from-brand-50/80 to-white transition hover:-translate-y-1 hover:shadow-card">
              <div className="p-6 sm:p-8">
                <Badge tone="blue">Featured · Ventilation guide</Badge>
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink-950 sm:text-2xl">
                  Mining Room Ventilation: How to Build an Efficient Cooling System for ASIC Miners
                </h3>
                <p className="mt-4 text-sm leading-6 text-ink-600 sm:text-base">
                  Learn how proper mining room ventilation improves ASIC miner performance, prevents overheating, and extends hardware lifespan.
                </p>
                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-brand-600">
                  24 min read
                  <ChevronRight className="h-4 w-4" />
                </div>
              </div>
            </Card>
          </Link>
          <Link href="/guides/mining-power-supply-guide" className="block">
            <Card className="h-full overflow-hidden border-brand-200 bg-gradient-to-r from-brand-50/80 to-white transition hover:-translate-y-1 hover:shadow-card">
              <div className="p-6 sm:p-8">
                <Badge tone="blue">Featured · Power supply guide</Badge>
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink-950 sm:text-2xl">
                  Mining Power Supply Guide: Choosing the Right Power Supply for ASIC Miners
                </h3>
                <p className="mt-4 text-sm leading-6 text-ink-600 sm:text-base">
                  Learn how to choose the best mining power supply for ASIC miners, understand PSU efficiency, and plan your electrical setup.
                </p>
                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-brand-600">
                  26 min read
                  <ChevronRight className="h-4 w-4" />
                </div>
              </div>
            </Card>
          </Link>
          <Link href="/guides/asic-miner-maintenance" className="block">
            <Card className="h-full overflow-hidden border-brand-200 bg-gradient-to-r from-brand-50/80 to-white transition hover:-translate-y-1 hover:shadow-card">
              <div className="p-6 sm:p-8">
                <Badge tone="blue">Featured · Maintenance guide</Badge>
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink-950 sm:text-2xl">
                  ASIC Miner Maintenance Guide: Keep Your Mining Equipment Running Efficiently
                </h3>
                <p className="mt-4 text-sm leading-6 text-ink-600 sm:text-base">
                  Learn how to maintain your ASIC miner, prevent hardware failures, and extend the lifespan of your Bitcoin mining machine.
                </p>
                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-brand-600">
                  28 min read
                  <ChevronRight className="h-4 w-4" />
                </div>
              </div>
            </Card>
          </Link>
          <Link href="/guides/asic-miner-profitability-guide" className="block">
            <Card className="h-full overflow-hidden border-brand-200 bg-gradient-to-r from-brand-50/80 to-white transition hover:-translate-y-1 hover:shadow-card">
              <div className="p-6 sm:p-8">
                <Badge tone="blue">Featured · Profitability guide</Badge>
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink-950 sm:text-2xl">
                  ASIC Miner Profitability Guide: How to Calculate Mining Profits Before Buying an ASIC Miner
                </h3>
                <p className="mt-4 text-sm leading-6 text-ink-600 sm:text-base">
                  Learn how to calculate ASIC miner profitability, estimate Bitcoin mining income, and choose profitable mining hardware.
                </p>
                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-brand-600">
                  30 min read
                  <ChevronRight className="h-4 w-4" />
                </div>
              </div>
            </Card>
          </Link>
          <Link href="/guides/common-asic-miner-errors" className="block">
            <Card className="h-full overflow-hidden border-brand-200 bg-gradient-to-r from-brand-50/80 to-white transition hover:-translate-y-1 hover:shadow-card">
              <div className="p-6 sm:p-8">
                <Badge tone="blue">Featured · Troubleshooting guide</Badge>
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink-950 sm:text-2xl">
                  Common ASIC Miner Errors: Complete Troubleshooting Guide for Bitcoin Mining Machines
                </h3>
                <p className="mt-4 text-sm leading-6 text-ink-600 sm:text-base">
                  Learn how to identify, troubleshoot, and fix common ASIC miner errors including hash board failures and overheating.
                </p>
                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-brand-600">
                  32 min read
                  <ChevronRight className="h-4 w-4" />
                </div>
              </div>
            </Card>
          </Link>
          <Link href="/guides/mining-farm-cost-india" className="block">
            <Card className="h-full overflow-hidden border-brand-200 bg-gradient-to-r from-brand-50/80 to-white transition hover:-translate-y-1 hover:shadow-card">
              <div className="p-6 sm:p-8">
                <Badge tone="blue">Featured · Farm setup guide</Badge>
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink-950 sm:text-2xl">
                  Mining Farm Cost in India: Complete Guide to Setting Up a Profitable Crypto Mining Farm
                </h3>
                <p className="mt-4 text-sm leading-6 text-ink-600 sm:text-base">
                  Learn the complete mining farm cost in India, including ASIC miners, electricity, cooling, and infrastructure planning.
                </p>
                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-brand-600">
                  34 min read
                  <ChevronRight className="h-4 w-4" />
                </div>
              </div>
            </Card>
          </Link>
          <Link href="/guides/import-asic-miners-india" className="block">
            <Card className="h-full overflow-hidden border-brand-200 bg-gradient-to-r from-brand-50/80 to-white transition hover:-translate-y-1 hover:shadow-card">
              <div className="p-6 sm:p-8">
                <Badge tone="blue">Featured · Import guide</Badge>
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink-950 sm:text-2xl">
                  Import ASIC Miners to India: Complete Guide to Buying Mining Hardware from Overseas
                </h3>
                <p className="mt-4 text-sm leading-6 text-ink-600 sm:text-base">
                  Learn how to import ASIC miners to India, including customs, shipping, documentation, and post-import setup.
                </p>
                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-brand-600">
                  36 min read
                  <ChevronRight className="h-4 w-4" />
                </div>
              </div>
            </Card>
          </Link>
        </div>
        {guides.filter((guide) => !["crypto-mining-for-beginners", "buy-asic-miners-in-india", "asic-miner-cooling-guide", "mining-room-ventilation", "mining-power-supply-guide", "asic-miner-maintenance", "asic-miner-profitability-guide", "common-asic-miner-errors", "mining-farm-cost-india", "import-asic-miners-india"].includes(guide.slug)).length > 0 ? (
          <div className="grid gap-6 md:grid-cols-3">
            {guides.filter((guide) => !["crypto-mining-for-beginners", "buy-asic-miners-in-india", "asic-miner-cooling-guide", "mining-room-ventilation", "mining-power-supply-guide", "asic-miner-maintenance", "asic-miner-profitability-guide", "common-asic-miner-errors", "mining-farm-cost-india", "import-asic-miners-india"].includes(guide.slug)).map((guide) => (
              <Link key={guide.slug} href={`/guides/${guide.slug}`}>
                <Card className="h-full p-6 transition hover:-translate-y-1 hover:shadow-card">
                  <Badge tone="blue">{guide.category}</Badge>
                  <h3 className="mt-5 text-xl font-semibold tracking-tight text-ink-950">{guide.title}</h3>
                  <p className="mt-4 text-sm leading-6 text-ink-600">{guide.excerpt}</p>
                  <div className="mt-6 flex items-center justify-between text-sm font-semibold text-brand-600">
                    {guide.readTime}
                    <ChevronRight className="h-4 w-4" />
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        ) : null}
      </Section>

      {/* Why learn */}
      <GuideDarkSection className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-400">Why learn with us</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">Why Learn with CryptoMineHub?</h2>
            <p className="mt-4 text-base leading-7 text-white/75">
              At CryptoMineHub, we believe that successful mining starts with the right knowledge. Every guide is created using
              practical industry experience and is written to help miners make informed purchasing and operational decisions.
            </p>
            <p className="mt-4 font-semibold text-white">Our resources are designed to help you:</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {WHY_LEARN.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm leading-6 text-white/75 sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-base leading-7 text-white/75">
              Whether you&apos;re an individual miner, investor, or commercial mining business, our guides provide practical
              information you can apply immediately.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 shadow-card">
            <Image
              src={ABOUT_IMAGES.repair}
              alt="CryptoMineHub cryptocurrency mining guides and resources"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </GuideDarkSection>

      {/* Trusted knowledge */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <Card className="overflow-hidden">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
            <div className="p-8 sm:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Industry expertise</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
                Trusted Cryptocurrency Mining Knowledge
              </h2>
              <p className="mt-4 text-base leading-7 text-ink-600">
                As a trusted provider of ASIC miners in India, Bitcoin mining machines, used ASIC miners, and crypto mining
                hardware, CryptoMineHub continuously updates its guides to reflect the latest mining technologies, hardware
                developments, and industry best practices.
              </p>
              <p className="mt-4 text-base leading-7 text-ink-600">
                Our goal is to help miners across India make smarter investment decisions, improve operational efficiency, and
                maximize long-term mining profitability through reliable information and expert guidance.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {(
                  [
                    [ShieldCheck, "3+ years experience"],
                    [BookOpen, "Practical guides"],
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
                src="/images/site/hero.png"
                alt="Trusted ASIC miner and Bitcoin mining knowledge from CryptoMineHub"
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
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Start Exploring</h2>
          <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
            Browse our growing collection of cryptocurrency mining guides to learn more about ASIC miners, Bitcoin mining, crypto
            mining hardware, mining profitability, cooling solutions, repair services, and everything you need to build a successful
            mining operation.
          </p>
          <p className="mt-4 text-base leading-7 text-white/75">
            Whether you&apos;re searching for beginner-friendly tutorials or advanced mining strategies, CryptoMineHub is here to
            support your cryptocurrency mining journey.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="#explore-guides">Browse guides</Button>
            <Button href="/buy-asic-miners" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
              Buy ASIC miners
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
