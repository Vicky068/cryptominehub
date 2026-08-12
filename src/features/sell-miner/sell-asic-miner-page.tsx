import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  CheckCircle2,
  ClipboardList,
  HandCoins,
  Headphones,
  IndianRupee,
  MapPin,
  MessageSquare,
  Package,
  Search,
  ShieldCheck,
  Timer,
  Truck,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { SellMinerEvaluationForm } from "@/features/sell-miner/sell-miner-evaluation-form";
import { SellMinerFaq } from "@/features/sell-miner/sell-miner-faq";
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

const EQUIPMENT_TYPES = [
  "Used ASIC Miners",
  "Used Crypto Mining Machines",
  "Used Bitcoin Mining Machines",
  "Bitcoin Miners",
  "Crypto Miners",
  "ASIC Mining Machines",
  "Mining Power Supplies (PSU)",
  "Hash Boards",
  "Control Boards",
  "Cooling Fans",
  "Mining Accessories",
  "Complete Mining Farm Equipment",
] as const;

const TRUSTED_BRANDS = [
  { name: "Bitmain Antminer", href: "/brands/bitmain-antminer" },
  { name: "MicroBT WhatsMiner", href: "/brands/whatsminer" },
  { name: "AvalonMiner", href: "/brands/canaan-avalon" },
  { name: "Goldshell", href: "/brands/goldshell" },
  { name: "Jasminer", href: "/brands/jasminer" },
  { name: "iBeLink", href: "/brands/ibelink" },
] as const;

const POPULAR_MODELS = [
  "Antminer S19 Series",
  "Antminer S21 Series",
  "Antminer L7",
  "Antminer L9",
  "WhatsMiner M50 Series",
  "WhatsMiner M60 Series",
  "Avalon A14 Series",
  "Goldshell KA Series",
  "Jasminer X16 Series",
] as const;

const SELL_BENEFITS = [
  "Fair Market Valuation",
  "Fast Response",
  "Direct Buyer",
  "No Hidden Charges",
  "Secure Transactions",
  "Pan India Service",
  "Bulk Equipment Purchase",
  "Individual Sellers Welcome",
  "Business & Mining Farm Support",
  "Professional Technical Evaluation",
] as const;

const EVALUATION_CRITERIA = [
  "Brand",
  "Model Number",
  "Hashrate",
  "Purchase Year",
  "Working Condition",
  "Photos",
  "Accessories Included",
] as const;

const INDIAN_CITIES = [
  "Delhi NCR",
  "Mumbai",
  "Bengaluru",
  "Hyderabad",
  "Chennai",
  "Pune",
  "Ahmedabad",
  "Kolkata",
  "Jaipur",
  "Lucknow",
  "Chandigarh",
  "Indore",
] as const;

const MORE_OFFERINGS = [
  { label: "New ASIC Miners", href: "/buy-asic-miners" },
  { label: "Used ASIC Miners", href: "/used-asic-miners" },
  { label: "Bitcoin Miners", href: "/buy-asic-miners" },
  { label: "Crypto Mining Hardware", href: "/mining-hardware-india" },
  { label: "Mining Accessories", href: "/mining-hardware-india" },
  { label: "ASIC Miner Repair Services", href: "/asic-miner-repair-india" },
  { label: "Technical Consultation", href: "/contact" },
  { label: "Mining Farm Solutions", href: "/mining/farm-planning" },
] as const;

const PROCESS_STEPS = [
  {
    step: 1,
    icon: MessageSquare,
    title: "Contact Our Team",
    description: "Share your machine details with us through our contact form or WhatsApp.",
  },
  {
    step: 2,
    icon: ClipboardList,
    title: "Send Machine Information",
    description: "Provide brand, model, hashrate, purchase year, condition, photos, and accessories.",
  },
  {
    step: 3,
    icon: Search,
    title: "Machine Evaluation",
    description: "Our experts inspect the information and provide a competitive market quotation.",
  },
  {
    step: 4,
    icon: HandCoins,
    title: "Secure Deal",
    description: "Once both parties agree on the price, we complete the purchase quickly and securely.",
  },
] as const;

export function SellAsicMinerPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-ink-950">
        <div className="absolute inset-0">
          <Image
            src="/images/site/hero.png"
            alt="Sell ASIC Miner in India | CryptoMineHub"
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
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-300">Sell your mining hardware</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Sell ASIC Miner in India
              </h1>
              <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
                Looking to sell your ASIC miner in India? Welcome to CryptoMineHub, a trusted platform powered by Rana Global
                Traders, where individuals, mining farms, and businesses can sell ASIC miners, sell Bitcoin miners, sell crypto
                mining machines, and other cryptocurrency mining hardware at competitive market prices.
              </p>
              <p className="mt-4 text-base leading-7 text-white/75">
                Whether you&apos;re upgrading to a newer mining model, reducing your mining operation, or simply want to sell your
                used mining equipment, our experienced team provides a transparent evaluation process, fair pricing, and secure
                transactions across India.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="#sell-form">Get a free evaluation</Button>
                <Button href="/contact" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
                  Contact our team
                </Button>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
              <Image
                src="/images/site/hero.png"
                alt="Sell Used ASIC Miners in India with CryptoMineHub"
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
            If you&apos;ve been searching for the best place to sell an ASIC miner in India, sell a used crypto mining machine, or
            sell a Bitcoin mining machine, CryptoMineHub offers a fast, reliable, and professional solution backed by years of
            industry experience.
          </p>
        </div>
      </Section>

      {/* Sell with confidence */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Sell with confidence</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
              Sell Your Used Crypto Mining Machine with Confidence
            </h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Selling a mining machine should be simple, transparent, and secure. At CryptoMineHub, we specialize in purchasing
              used ASIC miners, used Bitcoin mining machines, and used crypto mining machines from miners across India.
            </p>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Every machine is evaluated by experienced professionals based on its model, hashrate, power efficiency, physical
              condition, operational status, and current market demand. This ensures you receive a fair and competitive quotation.
            </p>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Whether you have a single machine or an entire mining farm, we make the selling process quick and hassle-free.
            </p>
            <div className="mt-6">
              <Button href="#sell-form">Get a free evaluation</Button>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 shadow-card">
            <Image
              src="/images/site/hero.png"
              alt="Sell your ASIC miner in India with a secure evaluation process"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </Section>

      {/* Equipment types */}
      <Section className="py-10 sm:py-12 lg:py-14" eyebrow="We buy all types" title="We Buy All Types of Mining Equipment">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div>
            <p className="text-base leading-7 text-ink-600">
              CryptoMineHub purchases a wide range of cryptocurrency mining equipment, including:
            </p>
            <BulletGrid items={EQUIPMENT_TYPES} />
            <p className="mt-6 text-base leading-7 text-ink-600">
              If you&apos;re looking to sell a used crypto mining machine for sale, sell mining hardware, or dispose of surplus
              mining equipment, we are ready to help.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <BenefitCard icon={Package} title="Individual machines">
              Sell a single ASIC miner or crypto mining machine with a straightforward evaluation process.
            </BenefitCard>
            <BenefitCard icon={Truck} title="Bulk farm equipment">
              We purchase complete mining farm setups and surplus hardware across India.
            </BenefitCard>
            <BenefitCard icon={Wrench} title="Parts & accessories">
              Hash boards, PSUs, control boards, cooling fans, and mining accessories accepted.
            </BenefitCard>
            <BenefitCard icon={IndianRupee} title="Fair market pricing">
              Competitive offers based on current demand, condition, and mining performance.
            </BenefitCard>
          </div>
        </div>
      </Section>

      {/* Brands & models */}
      <Section className="border-y border-slate-100 bg-white py-10 sm:py-12 lg:py-14" eyebrow="Popular brands" title="We Buy Popular ASIC Miner Brands">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="text-base leading-7 text-ink-600">
              We purchase mining equipment from all leading manufacturers, including:
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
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
          <div>
            <p className="text-base leading-7 text-ink-600">Popular models we frequently purchase include:</p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {POPULAR_MODELS.map((model) => (
                <li
                  key={model}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-ink-800"
                >
                  {model}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-base leading-7 text-ink-600">
              If you&apos;re planning to sell Antminer in India, sell WhatsMiner, sell Goldshell miner, or sell any other ASIC
              mining machine, CryptoMineHub provides professional evaluation and competitive offers.
            </p>
          </div>
        </div>
      </Section>

      {/* Why sell */}
      <Section className="py-10 sm:py-12 lg:py-14" eyebrow="Why sell to us" title="Why Sell Your ASIC Miner to CryptoMineHub?">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div>
            <p className="text-base leading-7 text-ink-600">
              Unlike online marketplaces where finding buyers can take weeks, CryptoMineHub directly purchases mining hardware,
              making the selling process faster, easier, and more secure.
            </p>
            <p className="mt-4 font-semibold text-ink-950">Benefits of selling with us:</p>
            <BulletGrid items={SELL_BENEFITS} />
            <p className="mt-6 text-base leading-7 text-ink-600">
              Our objective is to help miners receive the best value for their mining equipment without unnecessary delays.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <BenefitCard icon={Timer} title="Fast response">
              Get a competitive quotation quickly without waiting for marketplace buyers.
            </BenefitCard>
            <BenefitCard icon={ShieldCheck} title="Secure transactions">
              Transparent deals with no hidden charges and professional handling.
            </BenefitCard>
            <BenefitCard icon={BadgeCheck} title="Direct buyer">
              We purchase directly — no listing fees or uncertain buyer negotiations.
            </BenefitCard>
            <BenefitCard icon={Headphones} title="Expert evaluation">
              Technical assessment based on real market demand and machine condition.
            </BenefitCard>
          </div>
        </div>
      </Section>

      {/* Process */}
      <Section
        className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14"
        eyebrow="How it works"
        title="How Our Selling Process Works"
        description="Selling your mining equipment is simple."
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item) => (
            <Card key={item.step} className="relative overflow-hidden p-6">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Step {item.step}</span>
              <span className="mt-4 grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <item.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-base font-semibold text-ink-950">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-600">{item.description}</p>
            </Card>
          ))}
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="font-semibold text-ink-950">Information we need for evaluation:</p>
            <BulletGrid items={EVALUATION_CRITERIA} />
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-slate-200 shadow-card">
            <Image
              src="/images/site/hero.png"
              alt="Easy process to sell used ASIC miners across India"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </Section>

      {/* Marketplace listing */}
      <Section
        className="border-y border-slate-100 bg-brand-50/40 py-10 sm:py-12 lg:py-14"
        eyebrow="Used miners marketplace"
        title="List Your Miner on Our Marketplace"
        description="Sign in or create a seller account, complete the full hardware form, and submit for verification. Approved listings are published on our used ASIC miners page."
      >
        <Card className="p-6 sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-sm leading-7 text-ink-600">
                Sellers provide model, condition, hashboard and PSU status, runtime history, pricing, and photos.
                Our team reviews each submission before it goes live on{" "}
                <Link href="/used-asic-miners" className="font-semibold text-brand-600 hover:underline">
                  used ASIC miners
                </Link>
                .
              </p>
              <ul className="mt-4 grid gap-2 text-sm text-ink-600 sm:grid-cols-2">
                {["Sign in or sign up as seller", "Submit full miner details", "Admin verification", "Live on marketplace"].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Button href="/seller/list" className="w-full lg:w-auto">
              List on used miners
            </Button>
          </div>
        </Card>
      </Section>

      {/* Sell form */}
      <div id="sell-form">
        <Section
          className="py-10 sm:py-12 lg:py-14"
          eyebrow="Submit your miner"
          title="Get a Free Machine Evaluation"
          description="Share your miner details with our team. No account required — we respond with a competitive quotation based on model, condition, and current market demand."
        >
          <SellMinerEvaluationForm />
        </Section>
      </div>

      {/* Why CryptoMineHub */}
      <Section className="border-y border-slate-100 bg-white py-10 sm:py-12 lg:py-14">
        <Card className="overflow-hidden">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
            <div className="p-8 sm:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Why Choose CryptoMineHub?</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Powered by Rana Global Traders</h2>
              <p className="mt-4 text-base leading-7 text-ink-600">
                Powered by Rana Global Traders, CryptoMineHub has over three years of experience in the cryptocurrency mining
                industry. Since February 2025, we have been actively involved in the buying, selling, exchanging, and repairing of
                ASIC miners, serving customers across India.
              </p>
              <p className="mt-4 text-base leading-7 text-ink-600">
                Our team understands the real market value of mining hardware and provides professional guidance to ensure every
                seller receives transparent pricing based on current demand, machine condition, and mining performance.
              </p>
              <p className="mt-4 text-base leading-7 text-ink-600">
                Whether you want to sell an ASIC miner, sell a Bitcoin miner, sell a crypto miner, or sell a used crypto mining
                machine, CryptoMineHub is committed to delivering a reliable and trustworthy experience.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {(
                  [
                    [ShieldCheck, "3+ years experience"],
                    [IndianRupee, "Fair valuations"],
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
                alt="CryptoMineHub ASIC miner buying process"
                fill
                className="object-cover"
                sizes="50vw"
              />
            </div>
          </div>
        </Card>
      </Section>

      {/* India coverage */}
      <Section className="py-10 sm:py-12 lg:py-14" eyebrow="Pan India service" title="Serving Customers Across India">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div>
            <p className="text-base leading-7 text-ink-600">
              CryptoMineHub is headquartered in Lucknow, Uttar Pradesh, and serves customers throughout India.
            </p>
            <p className="mt-4 text-base leading-7 text-ink-600">We regularly assist customers from:</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {INDIAN_CITIES.map((city) => (
                <span
                  key={city}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-ink-700"
                >
                  <MapPin className="h-3.5 w-3.5 text-brand-600" />
                  {city}
                </span>
              ))}
            </div>
            <p className="mt-6 text-base leading-7 text-ink-600">
              No matter where you&apos;re located, our team can help you sell your ASIC miner in India through a secure and
              transparent process.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 shadow-card">
            <Image
              src={ABOUT_IMAGES.india}
              alt="Sell Bitcoin Miner & Crypto Mining Machine in India"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </Section>

      {/* More offerings */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14" eyebrow="Complete mining partner" title="More Than Just Buying Used Miners">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <p className="text-base leading-7 text-ink-600">CryptoMineHub is your complete cryptocurrency mining partner.</p>
            <p className="mt-4 font-semibold text-ink-950">Along with purchasing mining equipment, we also provide:</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {MORE_OFFERINGS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-ink-800 transition hover:border-brand-200 hover:bg-brand-50/40 hover:text-brand-700"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-600" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4 text-base leading-7 text-ink-600">
            <p>
              Whether you&apos;re selling your old machine or planning to upgrade, our experts can help you choose the best mining
              hardware for your next investment.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button href="/buy-asic-miners" variant="secondary">
                Buy ASIC miners
              </Button>
              <Button href="/used-asic-miners" variant="secondary">
                Used ASIC miners
              </Button>
              <Button href="/about-cryptominehub" variant="secondary">
                About us
              </Button>
            </div>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section className="py-10 sm:py-12 lg:py-14" eyebrow="FAQ" title="Frequently Asked Questions">
        <SellMinerFaq />
      </Section>

      {/* CTA */}
      <Section className="border-t border-slate-200 bg-ink-950 py-14 text-white sm:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Ready to Sell Your ASIC Miner?</h2>
          <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
            If you&apos;re looking to sell an ASIC miner in India, sell a used Bitcoin mining machine, sell a crypto mining
            machine, or find a trusted ASIC miner buyer in India, CryptoMineHub is here to help.
          </p>
          <p className="mt-4 text-base leading-7 text-white/75">
            Contact our experts today for a free machine evaluation and receive a competitive offer based on your miner&apos;s
            condition and current market value. Experience a secure, transparent, and hassle-free selling process with
            CryptoMineHub.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="#sell-form">Get a free evaluation</Button>
            <Button href="/contact" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
              Contact our experts
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
