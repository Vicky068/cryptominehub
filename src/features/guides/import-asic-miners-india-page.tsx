import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  Package,
  Plane,
  Ship,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { GuideBackLink } from "@/features/guides/guide-back-link";
import {
  GuideDarkBulletGrid,
  GuideDarkSection,
  guideDarkSecondaryButtonClass,
} from "@/features/guides/guide-dark-section";
import { ImportAsicMinersIndiaFaq } from "@/features/guides/import-asic-miners-india-faq";
import { ABOUT_IMAGES } from "@/features/about/about-ui";
import { cn } from "@/lib/utils";

function BulletGrid({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cn("mt-4 grid gap-2 sm:grid-cols-2", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-base leading-6 text-ink-600">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function BenefitGrid({ items }: { items: readonly string[] }) {
  return (
    <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <div key={item} className="flex items-start gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-ink-700">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
          <span>{item}</span>
        </div>
      ))}
    </div>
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

const SUPPORTED_COINS = [
  "Bitcoin (SHA-256)",
  "Litecoin (Scrypt)",
  "Kaspa",
  "Dogecoin",
  "Dash",
  "Other ASIC-supported cryptocurrencies",
] as const;

const WHY_IMPORT = [
  "Access to the latest mining hardware",
  "Wider range of ASIC miner models",
  "Availability of high-performance machines",
  "Bulk purchase opportunities",
  "Commercial mining farm expansion",
  "Access to newly launched Bitcoin mining machines",
] as const;

const BRANDS = [
  "Bitmain Antminer",
  "MicroBT WhatsMiner",
  "Canaan AvalonMiner",
  "Goldshell",
  "Jasminer",
  "iBeLink",
] as const;

const MINING_GOALS = [
  "One miner for home use",
  "Multiple miners for a mining farm",
  "Replacement hardware",
  "Business investment",
] as const;

const POWER_CHECKS = [
  "Power consumption",
  "Voltage compatibility",
  "Circuit capacity",
  "PSU compatibility",
  "Backup power options",
] as const;

const COOLING_CHECKS = [
  "Proper room ventilation",
  "Cooling fans",
  "Airflow management",
  "Dust protection",
  "Temperature monitoring",
] as const;

const NETWORK_CHECKS = [
  "High-speed broadband",
  "Reliable router",
  "Ethernet connection",
  "Backup internet (optional)",
] as const;

const IMPORT_DOCUMENTS = [
  "Commercial Invoice",
  "Packing List",
  "Bill of Lading or Air Waybill",
  "Import documentation",
  "GST details (where applicable)",
  "KYC documents requested by the courier or customs",
] as const;

const AIR_FREIGHT_BEST = ["Faster delivery", "Single miners", "Urgent business requirements"] as const;
const AIR_FREIGHT_PROS = ["Short transit time", "Lower handling risk", "Faster customs processing"] as const;
const SEA_FREIGHT_BEST = ["Bulk orders", "Commercial mining farms", "Large shipments"] as const;
const SEA_FREIGHT_PROS = ["Lower shipping cost per unit", "Better for high-volume imports"] as const;

const IMPORT_CHALLENGES = [
  "Customs clearance delays",
  "Incorrect documentation",
  "Shipping damage",
  "Import duty calculations",
  "Warranty limitations",
  "Delayed international deliveries",
] as const;

const CMH_SERVICES = [
  "New ASIC Miners",
  "Used ASIC Miners",
  "Bitcoin Mining Machines",
  "Crypto Mining Hardware",
  "Mining Accessories",
  "Technical Consultation",
  "ASIC Miner Repair Services",
  "Pan-India Delivery",
] as const;

const IMPORT_STEPS = [
  "Choose the right ASIC miner",
  "Select a trusted supplier or distributor",
  "Complete payment securely",
  "Arrange international shipping",
  "Customs clearance in India",
  "Delivery to your location",
  "Installation and mining setup",
] as const;

const SUPPLIER_CHECKS = [
  "Company reputation",
  "Years in business",
  "Customer reviews",
  "Warranty availability",
  "Product authenticity",
  "Technical support",
  "Spare parts availability",
  "After-sales service",
] as const;

const CUSTOMS_REVIEW = [
  "Commercial invoice",
  "Product description",
  "Shipment value",
  "Supporting documentation",
  "Applicable import regulations",
] as const;

const IMPORT_TAXES = [
  "Import duty",
  "GST (where applicable)",
  "Customs processing charges",
  "Freight charges",
  "Insurance (if selected)",
] as const;

const PACKAGING = [
  "Shock-resistant materials",
  "Moisture protection",
  "Anti-static packaging",
  "Secure outer cartons",
  "Impact-resistant cushioning",
] as const;

const PAYMENT_METHODS = [
  "International bank transfer",
  "Business payment platforms",
  "Secure online payment gateways",
  "Letter of Credit (for large commercial orders)",
] as const;

const DELIVERY_FACTORS = [
  "Manufacturer availability",
  "Production schedules",
  "Shipping method",
  "Customs clearance",
  "Local courier processing",
] as const;

const IMPORT_MISTAKES = [
  {
    title: "Buying Only Based on Price",
    description: "Extremely low prices may indicate counterfeit products or unreliable suppliers.",
  },
  {
    title: "Ignoring Warranty Support",
    description: "Always confirm whether warranty coverage is available and understand how repairs will be handled if issues arise.",
  },
  {
    title: "Underestimating Shipping Costs",
    description: "International freight, insurance, customs, and local delivery charges should all be considered before placing an order.",
  },
  {
    title: "Not Checking Power Compatibility",
    description: "Ensure the miner's power requirements are compatible with your electrical setup before importing.",
  },
  {
    title: "Ignoring Cooling Requirements",
    description: "Every ASIC miner requires adequate cooling and ventilation. Failing to plan your mining room may reduce performance and shorten equipment lifespan.",
  },
] as const;

const SAFE_IMPORT_TIPS = [
  "Purchase from trusted suppliers",
  "Verify product specifications carefully",
  "Request product photographs if necessary",
  "Confirm warranty terms",
  "Keep copies of all invoices and shipping documents",
  "Track your shipment regularly",
  "Inspect equipment immediately after delivery",
  "Test the miner before deploying it into full-time operation",
] as const;

const CMH_SOLUTIONS = [
  "New ASIC Miners",
  "Used ASIC Miners",
  "Bitcoin Mining Machines",
  "Crypto Mining Hardware",
  "Mining Accessories",
  "Technical Consultation",
  "ASIC Miner Repair Services",
  "Mining Farm Planning",
  "Pan-India Delivery",
] as const;

const MINER_SPECS = [
  {
    title: "Hashrate",
    description:
      "Hashrate measures how many calculations an ASIC miner can perform every second. A higher hashrate generally means better mining performance, increased mining rewards, and higher earning potential — but often with greater power consumption.",
  },
  {
    title: "Power Efficiency",
    description:
      "Efficient miners consume less electricity, generate lower operating costs, produce better long-term ROI, and generate less heat compared to older models.",
  },
  {
    title: "Mining Algorithm",
    description:
      "Every ASIC miner is designed for a specific algorithm such as SHA-256 (Bitcoin), Scrypt (Litecoin & Dogecoin), Blake3, KHeavyHash (Kaspa), Eaglesong, or X11. Always purchase a miner that supports the cryptocurrency you intend to mine.",
  },
  {
    title: "Cooling Requirements",
    description:
      "Powerful ASIC miners generate considerable heat. Before importing, ensure your mining room has proper airflow, exhaust ventilation, dust control, temperature monitoring, and sufficient spacing between miners.",
  },
] as const;

const DIRECT_IMPORT_PROS = [
  "Access to newly launched miners",
  "Wider product selection",
  "Bulk purchasing opportunities",
  "Early availability of new models",
] as const;

const DIRECT_IMPORT_CONS = [
  "Customs procedures",
  "International shipping",
  "Import duties",
  "Warranty limitations",
  "Longer delivery timelines",
] as const;

const LOCAL_SUPPLIER_PROS = [
  "Faster delivery",
  "Local technical support",
  "Easier warranty assistance",
  "No customs process for the buyer",
  "Simplified payment process",
] as const;

const INSTALL_CHECKLIST = [
  "Inspect the package for physical damage",
  "Verify all accessories are included",
  "Connect the correct power supply",
  "Use a stable Ethernet connection",
  "Update firmware if recommended",
  "Configure mining pool settings",
  "Monitor temperatures during the first few hours of operation",
] as const;

const TEST_MONITOR = [
  "Hashrate",
  "Fan speed",
  "Chip temperatures",
  "Power consumption",
  "Pool connectivity",
  "Hardware error rate",
] as const;

const ROI_TIPS = [
  "Maintain proper cooling",
  "Clean miners regularly",
  "Keep firmware updated",
  "Use high-quality power supplies",
  "Monitor electricity usage",
  "Minimize downtime",
  "Replace faulty components promptly",
] as const;

const POST_IMPORT_CHALLENGES = [
  "High operating temperatures",
  "Incorrect voltage compatibility",
  "Network connectivity issues",
  "Firmware configuration errors",
  "Fan failures",
  "Dust accumulation",
  "Hash board problems",
  "Power supply issues",
] as const;

const COMMERCIAL_PLANNING = [
  "Electrical load calculations",
  "Industrial ventilation",
  "Rack layout",
  "Network management",
  "Spare parts inventory",
  "Fire safety systems",
  "Preventive maintenance schedules",
  "Monitoring software",
] as const;

const TECH_SUPPORT = [
  "Miner selection",
  "Hardware recommendations",
  "Mining farm planning",
  "Installation guidance",
  "Performance optimization",
  "Troubleshooting",
  "ASIC Miner Repair Services",
  "Spare parts support",
] as const;

const POST_IMPORT_MISTAKES = [
  "Installing miners in hot, enclosed spaces",
  "Using incompatible power supplies",
  "Ignoring firmware updates",
  "Delaying maintenance",
  "Overloading electrical circuits",
  "Purchasing low-quality accessories",
  "Running miners without surge protection",
  "Failing to monitor temperatures and hashrate",
] as const;

const EXPANSION_PLANNING = [
  "Additional electrical capacity",
  "Larger cooling systems",
  "Extra rack space",
  "Improved internet bandwidth",
  "Preventive maintenance schedules",
  "Backup power options",
] as const;

const IMPORT_CHECKLIST = [
  "Choose the right ASIC miner based on your mining goals",
  "Verify the supplier's reputation",
  "Review warranty terms and after-sales support",
  "Confirm power and voltage compatibility",
  "Plan your cooling and ventilation setup",
  "Estimate shipping, customs, and tax-related costs",
  "Prepare the required documentation",
  "Inspect the miner immediately after delivery",
  "Test hashrate, fan speed, and temperatures",
  "Perform regular maintenance after installation",
] as const;

const WHY_CHOOSE = [
  "Genuine ASIC miners from trusted suppliers",
  "Import guidance and supplier verification",
  "Technical consultation before purchase",
  "ASIC miner repair and maintenance support",
  "Mining farm planning assistance",
  "Transparent pricing and ROI guidance",
  "Pan-India delivery and after-sales support",
] as const;

const CMH_HARDWARE = [
  "New ASIC Miners",
  "Used ASIC Miners",
  "Bitcoin Mining Machines",
  "Crypto Mining Hardware",
  "Mining Accessories",
  "Power Supplies",
  "Cooling Solutions",
] as const;

const CMH_SUPPORT = [
  "Mining Farm Consultation",
  "ASIC Miner Repair Services",
  "Hash Board Repair",
  "Control Board Repair",
  "Technical Support",
  "Pan-India Delivery",
] as const;

export function ImportAsicMinersIndiaPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-ink-950">
        <div className="absolute inset-0">
          <Image
            src="/images/site/hero.png"
            alt="Imported ASIC miners arriving in India with Bitcoin mining machines, shipping containers, customs clearance, and crypto mining hardware ready for installation"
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
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-300">Import guide · 2026</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Import ASIC Miners to India: Complete Guide to Buying Mining Hardware from Overseas
              </h1>
              <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
                Learn how to import ASIC miners to India, including customs clearance, shipping methods, import duties, documentation,
                setup, and expert tips for buying genuine Bitcoin mining machines.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/buy-asic-miners">Browse ASIC miners</Button>
                <Button href="/contact-us" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
                  Get import guidance
                </Button>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
              <Image
                src="/images/site/hero.png"
                alt="Imported ASIC miners arriving in India with Bitcoin mining machines, shipping containers, customs clearance, and crypto mining hardware ready for installation"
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
        <div className="space-y-5 text-base leading-7 text-ink-600 sm:text-lg sm:leading-8">
          <p>
            If you&apos;re planning to import ASIC miners to India, it&apos;s important to understand the entire import process before making
            your purchase. Importing cryptocurrency mining hardware involves much more than simply placing an order with an overseas
            supplier. You need to consider shipping methods, customs clearance, import duties, GST, documentation, warranty support, and
            delivery timelines.
          </p>
          <p>
            Whether you&apos;re importing a single Bitcoin mining machine for home mining or purchasing multiple ASIC miners for a commercial
            mining farm, proper planning can help you avoid delays, unexpected costs, and compatibility issues.
          </p>
          <p>
            At CryptoMineHub, powered by Rana Global Traders, we help customers across India purchase genuine{" "}
            <Link href="/buy-asic-miners" className="font-semibold text-brand-600 hover:text-brand-700">ASIC miners</Link>, source reliable{" "}
            <Link href="/mining/hardware" className="font-semibold text-brand-600 hover:text-brand-700">mining hardware</Link>, and provide
            technical guidance for building profitable cryptocurrency mining operations.
          </p>
        </div>
      </Section>

      {/* What is ASIC + Why import */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <Card className="h-full p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Hardware basics</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">What Is an ASIC Miner?</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              An ASIC miner (Application-Specific Integrated Circuit) is a specialized device designed exclusively for cryptocurrency mining.
              Unlike GPUs or CPUs, ASIC miners are built to perform one specific mining algorithm with maximum efficiency.
            </p>
            <p className="mt-4 font-semibold text-ink-950">These machines are widely used for mining cryptocurrencies such as:</p>
            <BulletGrid items={SUPPORTED_COINS} />
            <p className="mt-4 text-base leading-7 text-ink-600">
              Modern ASIC miners deliver significantly higher hashrates while consuming less power compared to traditional mining hardware.
            </p>
          </Card>
          <Card className="h-full p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink-950 sm:text-2xl">Why Do People Import ASIC Miners?</h2>
            <p className="mt-3 text-sm leading-6 text-ink-600 sm:text-base">
              Many miners choose to import ASIC miners because overseas manufacturers often release new models before they become widely
              available in India.
            </p>
            <BulletGrid items={WHY_IMPORT} />
            <p className="mt-4 text-sm leading-6 text-ink-600 sm:text-base">
              However, importing also requires careful consideration of customs regulations, taxes, and after-sales support.
            </p>
          </Card>
        </div>
      </Section>

      {/* Brands */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Manufacturers</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Popular ASIC Miner Brands Available Internationally</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          Some of the most trusted manufacturers include Bitmain Antminer, MicroBT WhatsMiner, Canaan AvalonMiner, Goldshell, Jasminer, and
          iBeLink. Each manufacturer offers mining equipment designed for different algorithms, power requirements, and mining capacities.
        </p>
        <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {BRANDS.map((brand) => (
              <div key={brand} className="flex items-start gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-base leading-6 text-ink-700">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                <span>{brand}</span>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-6 text-base leading-7 text-ink-600">
          Choosing the right miner depends on your cryptocurrency, budget, electricity costs, and profitability goals. See our{" "}
          <Link href="/guides/buy-asic-miners-in-india" className="font-semibold text-brand-600 hover:text-brand-700">
            ASIC miner buying guide
          </Link>{" "}
          for detailed comparison advice.
        </p>
      </Section>

      {/* Before importing */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Planning</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Things to Consider Before Importing ASIC Miners</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          Before placing an international order, evaluate the following factors carefully.
        </p>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">1. Mining Goals</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">Determine whether you&apos;re purchasing:</p>
            <CardCheckList items={MINING_GOALS} />
            <p className="mt-4 text-sm leading-6 text-ink-600">Your mining objective influences the hardware and infrastructure you&apos;ll need.</p>
          </Card>
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">2. Power Requirements</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">Before importing an ASIC miner, verify that your electrical setup can support its power requirements.</p>
            <CardCheckList items={POWER_CHECKS} />
            <p className="mt-4 text-sm leading-6 text-ink-600">
              See our{" "}
              <Link href="/guides/mining-power-supply-guide" className="font-semibold text-brand-600 hover:text-brand-700">mining power supply guide</Link>{" "}
              for detailed electrical planning.
            </p>
          </Card>
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">3. Cooling Requirements</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">ASIC miners generate significant heat during continuous operation. Before importing, ensure you have:</p>
            <CardCheckList items={COOLING_CHECKS} />
            <p className="mt-4 text-sm leading-6 text-ink-600">
              Read our{" "}
              <Link href="/guides/asic-miner-cooling-guide" className="font-semibold text-brand-600 hover:text-brand-700">ASIC miner cooling guide</Link>{" "}
              and{" "}
              <Link href="/guides/mining-room-ventilation" className="font-semibold text-brand-600 hover:text-brand-700">ventilation guide</Link>.
            </p>
          </Card>
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">4. Internet Connectivity</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">Every ASIC miner requires a stable internet connection to communicate with mining pools.</p>
            <CardCheckList items={NETWORK_CHECKS} />
            <p className="mt-4 text-sm leading-6 text-ink-600">Stable connectivity minimizes interruptions and improves mining efficiency.</p>
          </Card>
        </div>
      </Section>

      {/* Documents + Shipping */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <Card className="p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Documentation</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Documents Required for Importing ASIC Miners</h2>
          <p className="mt-4 text-base leading-7 text-ink-600">
            Depending on the shipment and import method, the required documentation may include:
          </p>
          <BulletGrid items={IMPORT_DOCUMENTS} className="lg:grid-cols-3" />
          <p className="mt-4 text-base leading-6 text-ink-600">
            Requirements may vary based on shipment type and current customs regulations. Always verify the latest requirements before importing.
          </p>
        </Card>

        <div className="mt-10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Shipping</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Shipping Methods for ASIC Miners</h2>
          <p className="mt-4 text-base leading-7 text-ink-600">
            Most imported ASIC miners arrive in India using one of the following methods.
          </p>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <Card className="h-full p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <Plane className="h-5 w-5" />
              </span>
              <h3 className="text-xl font-semibold text-ink-950">Air Freight</h3>
            </div>
            <p className="mt-4 text-base font-semibold text-ink-800">Best for:</p>
            <CardCheckList items={AIR_FREIGHT_BEST} />
            <p className="mt-4 text-base font-semibold text-ink-800">Advantages:</p>
            <CardCheckList items={AIR_FREIGHT_PROS} />
          </Card>
          <Card className="h-full p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <Ship className="h-5 w-5" />
              </span>
              <h3 className="text-xl font-semibold text-ink-950">Sea Freight</h3>
            </div>
            <p className="mt-4 text-base font-semibold text-ink-800">Suitable for:</p>
            <CardCheckList items={SEA_FREIGHT_BEST} />
            <p className="mt-4 text-base font-semibold text-ink-800">Advantages:</p>
            <CardCheckList items={SEA_FREIGHT_PROS} />
            <p className="mt-4 text-base leading-6 text-ink-600">Trade-off: longer transit times compared to air freight.</p>
          </Card>
        </div>
      </Section>

      {/* Challenges */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Risks</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Common Challenges When Importing ASIC Miners</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          Importing mining hardware may involve challenges such as customs clearance delays, documentation errors, shipping damage, and
          warranty limitations. Planning ahead and working with experienced suppliers can help reduce these risks.
        </p>
        <BenefitGrid items={IMPORT_CHALLENGES} />
      </Section>

      {/* CMH dark section */}
      <GuideDarkSection
        className="py-10 sm:py-12 lg:py-14"
        eyebrow="Expert support"
        title="Why Buy Through CryptoMineHub?"
        description="Instead of managing the complexities of international procurement yourself, CryptoMineHub helps customers across India source genuine mining hardware with expert guidance and reliable after-sales support."
      >
        <GuideDarkBulletGrid items={CMH_SERVICES} />
        <p className="mt-6 text-base leading-7 text-white/75">
          We help customers choose the right mining equipment while reducing the uncertainty associated with international sourcing.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href="/buy-asic-miners">Browse ASIC miners</Button>
          <Button href="/contact-us" variant="secondary" className={guideDarkSecondaryButtonClass}>
            Get import guidance
          </Button>
        </div>
      </GuideDarkSection>

      {/* Import process */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Process</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Understanding the ASIC Miner Import Process</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          The import process generally follows these steps. Each stage plays an important role in ensuring your mining hardware reaches you
          safely and operates as expected.
        </p>
        <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {IMPORT_STEPS.map((step, index) => (
            <li key={step} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white px-4 py-4 text-sm leading-6 text-ink-700">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-50 text-xs font-bold text-brand-600">
                {index + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </Section>

      {/* Supplier + Customs */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Card className="h-full p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink-950 sm:text-2xl">Choosing a Trusted ASIC Miner Supplier</h2>
            <p className="mt-3 text-base leading-6 text-ink-600">
              One of the biggest risks when importing mining equipment is buying from unreliable sellers. Before placing an order, verify:
            </p>
            <CardCheckList items={SUPPLIER_CHECKS} />
            <p className="mt-4 text-base leading-6 text-ink-600">
              At CryptoMineHub, we help customers source genuine ASIC miners, Bitcoin mining machines, and crypto mining hardware from
              reliable manufacturers.
            </p>
          </Card>
          <Card className="h-full p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Understanding Customs Clearance</h3>
            <p className="mt-3 text-base leading-6 text-ink-600">
              Every imported ASIC miner must pass through customs before delivery. During customs clearance, authorities may review:
            </p>
            <CardCheckList items={CUSTOMS_REVIEW} />
            <p className="mt-4 text-base leading-6 text-ink-600">
              Providing complete and accurate documentation helps minimize processing delays.
            </p>
          </Card>
          <Card className="h-full p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Import Duties and Taxes</h3>
            <p className="mt-3 text-base leading-6 text-ink-600">
              When importing ASIC miners into India, additional charges may apply depending on applicable customs regulations and tax
              structure at the time of import.
            </p>
            <CardCheckList items={IMPORT_TAXES} />
            <p className="mt-4 text-base leading-6 text-ink-600">
              Since import policies can change over time, always verify the latest customs rules and tax requirements before placing an
              international order.
            </p>
          </Card>
        </div>
      </Section>

      {/* Packaging + Payment + Delivery */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Card className="h-full p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink-950 sm:text-2xl">Packaging and Safe Transportation</h2>
            <p className="mt-3 text-base leading-6 text-ink-600">
              ASIC miners are sensitive electronic devices that require careful handling during transportation. Proper packaging should include:
            </p>
            <CardCheckList items={PACKAGING} />
          </Card>
          <Card className="h-full p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Payment Methods for International Purchases</h3>
            <p className="mt-3 text-base leading-6 text-ink-600">
              Always use secure and traceable payment methods when purchasing mining equipment internationally.
            </p>
            <CardCheckList items={PAYMENT_METHODS} />
            <p className="mt-4 text-base leading-6 text-ink-600">
              Avoid sending payments through unverified channels or to unknown sellers without proper verification.
            </p>
          </Card>
          <Card className="h-full p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Delivery Time for Imported ASIC Miners</h3>
            <p className="mt-3 text-base leading-6 text-ink-600">Delivery timelines vary depending on several factors:</p>
            <CardCheckList items={DELIVERY_FACTORS} />
            <p className="mt-4 text-base leading-6 text-ink-600">
              Air shipments generally arrive faster than sea freight, while bulk commercial orders may require additional processing time.
            </p>
          </Card>
        </div>
      </Section>

      {/* Import mistakes */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Avoid mistakes</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Common Mistakes When Importing ASIC Miners</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          Many first-time buyers encounter avoidable problems during the import process.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {IMPORT_MISTAKES.map((mistake) => (
            <Card key={mistake.title} className="p-5 sm:p-6">
              <h3 className="text-base font-semibold text-ink-950">{mistake.title}</h3>
              <p className="mt-3 text-sm leading-6 text-ink-600">{mistake.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Safe import tips */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Best practices</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Tips for Safe ASIC Miner Imports</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          To reduce risks when importing cryptocurrency mining hardware, follow these simple precautions for a safer purchasing experience.
        </p>
        <BenefitGrid items={SAFE_IMPORT_TIPS} />
      </Section>

      {/* CMH solutions dark */}
      <GuideDarkSection className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-400">Simplified sourcing</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">Why Many Miners Prefer Buying from CryptoMineHub</h2>
            <p className="mt-4 text-base leading-7 text-white/75">
              Importing mining equipment independently can involve multiple steps, including supplier verification, international shipping,
              customs documentation, and after-sales support. CryptoMineHub simplifies the process by helping customers across India source
              reliable mining equipment while providing local assistance before and after purchase.
            </p>
            <p className="mt-4 text-base leading-7 text-white/75">Our solutions include:</p>
            <GuideDarkBulletGrid items={CMH_SOLUTIONS} />
            <p className="mt-4 text-base leading-7 text-white/75">
              Whether you&apos;re purchasing your first Bitcoin miner or importing equipment for a commercial mining farm, our team helps you
              choose the right hardware with confidence.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/buy-asic-miners">Browse ASIC miners</Button>
              <Button href="/contact-us" variant="secondary" className={guideDarkSecondaryButtonClass}>
                Contact experts
              </Button>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 lg:aspect-auto lg:min-h-[20rem]">
            <Image src={ABOUT_IMAGES.repair} alt="CryptoMineHub ASIC miner import support and mining hardware sourcing in India" fill className="object-cover" sizes="50vw" />
          </div>
        </div>
      </GuideDarkSection>

      {/* Choose right miner */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Hardware selection</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">How to Choose the Right ASIC Miner</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          Not every ASIC miner is suitable for every mining operation. Before making a purchase, compare the following specifications
          carefully. See our{" "}
          <Link href="/guides/asic-miner-profitability-guide" className="font-semibold text-brand-600 hover:text-brand-700">
            ASIC miner profitability guide
          </Link>{" "}
          to estimate returns.
        </p>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {MINER_SPECS.map((spec) => (
            <Card key={spec.title} className="p-6 sm:p-8">
              <h3 className="text-lg font-semibold text-ink-950">{spec.title}</h3>
              <p className="mt-3 text-sm leading-6 text-ink-600">{spec.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Import vs buy local */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Comparison</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Importing vs Buying ASIC Miners in India</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          Many buyers wonder whether importing directly or purchasing from an Indian supplier is the better option.
        </p>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Importing Directly</h3>
            <p className="mt-3 text-sm font-semibold text-ink-800">Advantages:</p>
            <CardCheckList items={DIRECT_IMPORT_PROS} />
            <p className="mt-4 text-sm font-semibold text-ink-800">Challenges:</p>
            <CardCheckList items={DIRECT_IMPORT_CONS} />
          </Card>
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Buying from an Indian Supplier</h3>
            <p className="mt-3 text-sm font-semibold text-ink-800">Benefits include:</p>
            <CardCheckList items={LOCAL_SUPPLIER_PROS} />
            <p className="mt-4 text-sm leading-6 text-ink-600">
              For many customers, purchasing through an experienced Indian supplier like CryptoMineHub provides greater convenience and peace
              of mind. Compare options in our{" "}
              <Link href="/guides/buy-asic-miners-in-india" className="font-semibold text-brand-600 hover:text-brand-700">buying guide</Link>.
            </p>
          </Card>
        </div>
      </Section>

      {/* Setup + Testing */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start lg:gap-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Post-delivery</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Setting Up Your Imported ASIC Miner</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Once your miner arrives, proper installation is essential for reliable performance. Avoid operating the miner in enclosed or
              poorly ventilated areas.
            </p>
            <p className="mt-4 font-semibold text-ink-950">Installation Checklist</p>
            <BulletGrid items={INSTALL_CHECKLIST} />
          </div>
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Testing the Miner After Delivery</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">
              Before deploying the machine full-time, perform a complete system check and monitor:
            </p>
            <CardCheckList items={TEST_MONITOR} />
            <p className="mt-4 text-sm leading-6 text-ink-600">
              Running these checks helps identify any issues early. If problems arise, see our{" "}
              <Link href="/guides/common-asic-miner-errors" className="font-semibold text-brand-600 hover:text-brand-700">
                common ASIC miner errors guide
              </Link>{" "}
              or book{" "}
              <Link href="/asic-miner-repair-india" className="font-semibold text-brand-600 hover:text-brand-700">repair services</Link>.
            </p>
          </Card>
        </div>
      </Section>

      {/* ROI + Challenges */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="h-full p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink-950 sm:text-2xl">How to Improve ROI After Importing</h2>
            <p className="mt-3 text-base leading-6 text-ink-600">
              Your return on investment depends on how efficiently the miner operates over time. Consistent maintenance helps preserve
              performance and reduce repair costs.
            </p>
            <CardCheckList items={ROI_TIPS} />
          </Card>
          <Card className="h-full p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink-950 sm:text-2xl">Common Challenges After Importing</h2>
            <p className="mt-3 text-base leading-6 text-ink-600">
              Even high-quality ASIC miners can experience issues if not installed or maintained correctly. Most problems can be prevented
              through proper setup and routine maintenance.
            </p>
            <CardCheckList items={POST_IMPORT_CHALLENGES} />
          </Card>
        </div>
      </Section>

      {/* Commercial + Support */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="h-full p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink-950 sm:text-2xl">Tips for Commercial Mining Farms</h2>
            <p className="mt-3 text-base leading-6 text-ink-600">
              If you&apos;re importing multiple ASIC miners for a commercial operation, additional planning is required. See our{" "}
              <Link href="/guides/mining-farm-cost-india" className="font-semibold text-brand-600 hover:text-brand-700">
                mining farm cost guide
              </Link>{" "}
              for infrastructure budgeting.
            </p>
            <CardCheckList items={COMMERCIAL_PLANNING} />
          </Card>
          <Card className="h-full p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-ink-950 sm:text-2xl">Why Technical Support Matters</h3>
            <p className="mt-3 text-base leading-6 text-ink-600">
              Reliable technical support becomes increasingly important as your mining operation grows. At CryptoMineHub, we provide
              assistance with:
            </p>
            <CardCheckList items={TECH_SUPPORT} />
            <p className="mt-4 text-base leading-6 text-ink-600">
              Our goal is to help customers operate efficient and profitable cryptocurrency mining setups across India.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/mining/farm-planning">Farm planning</Button>
              <Button href="/asic-miner-repair-india" variant="secondary">Repair services</Button>
            </div>
          </Card>
        </div>
      </Section>

      {/* Post-import mistakes + Expansion */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <Card className="p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink-950 sm:text-2xl">Mistakes to Avoid After Importing ASIC Miners</h2>
            <p className="mt-3 text-sm leading-6 text-ink-600">
              Many first-time miners make avoidable mistakes that reduce profitability. Read our{" "}
              <Link href="/guides/asic-miner-maintenance" className="font-semibold text-brand-600 hover:text-brand-700">
                maintenance guide
              </Link>{" "}
              for preventive care tips.
            </p>
            <CardCheckList items={POST_IMPORT_MISTAKES} />
          </Card>
          <Card className="p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink-950 sm:text-2xl">Expand Your Mining Farm with Confidence</h2>
            <p className="mt-3 text-sm leading-6 text-ink-600">
              As your mining operation grows, adding new ASIC miners becomes easier when your infrastructure is designed for scalability.
            </p>
            <CardCheckList items={EXPANSION_PLANNING} />
            <div className="mt-6">
              <Button href="/guides/mining-farm-cost-india" variant="secondary">Farm cost guide</Button>
            </div>
          </Card>
        </div>
      </Section>

      {/* Final checklist */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
            <Package className="h-5 w-5" />
          </span>
          <h2 className="text-xl font-semibold text-ink-950 sm:text-2xl">Final Import Checklist</h2>
        </div>
        <p className="mt-4 text-base leading-7 text-ink-600">
          Before importing an ASIC miner, make sure you have completed the following steps.
        </p>
        <BenefitGrid items={IMPORT_CHECKLIST} />
      </Section>

      {/* Why choose */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Why us</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Why Choose CryptoMineHub?</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              CryptoMineHub is committed to helping cryptocurrency miners across India build reliable and profitable mining operations.
              Powered by Rana Global Traders, we have over three years of experience in the cryptocurrency mining industry and have been
              actively involved in the buying, selling, and repairing of ASIC miners since February 2025.
            </p>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Our focus is on delivering genuine mining equipment, transparent guidance, and dependable technical support.
            </p>
            <BulletGrid items={WHY_CHOOSE} />
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/buy-asic-miners">Browse ASIC miners</Button>
              <Button href="/contact-us" variant="secondary">Contact experts</Button>
            </div>
          </div>
          <Card className="p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-semibold text-ink-950">Hardware &amp; Support</h3>
            </div>
            <p className="mt-4 text-sm font-semibold text-ink-800">Mining hardware:</p>
            <CardCheckList items={CMH_HARDWARE} />
            <p className="mt-4 text-sm font-semibold text-ink-800">Support services:</p>
            <CardCheckList items={CMH_SUPPORT} />
          </Card>
        </div>
      </Section>

      {/* FAQ */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">FAQ</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Frequently Asked Questions</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Find answers to common questions about importing ASIC miners to India, customs procedures, warranty, delivery times, and
              post-import setup.
            </p>
            <ul className="mt-6 grid gap-2">
              {["Import legality", "Warranty coverage", "Delivery timelines", "Local vs overseas"].map((topic) => (
                <li key={topic} className="flex items-start gap-2 text-sm leading-6 text-ink-600">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/buy-asic-miners">Browse ASIC miners</Button>
              <Button href="/contact-us" variant="secondary">Contact experts</Button>
            </div>
          </div>
          <ImportAsicMinersIndiaFaq />
        </div>
      </Section>

      {/* CTA */}
      <Section className="border-t border-slate-200 bg-ink-950 py-14 text-white sm:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Final Thoughts</h2>
          <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
            Importing ASIC miners to India can provide access to the latest mining hardware and help you build a competitive cryptocurrency
            mining operation. However, success depends on more than choosing a powerful Bitcoin mining machine — you should also consider
            customs procedures, power infrastructure, cooling, maintenance, and long-term operating costs.
          </p>
          <p className="mt-4 text-base leading-7 text-white/75">
            By selecting genuine equipment, planning your mining setup carefully, and working with a trusted supplier, you can reduce risks
            and improve the return on your investment.
          </p>
          <p className="mt-4 text-base leading-7 text-white/75">
            At CryptoMineHub, we support miners across India with genuine ASIC miners, crypto mining hardware, expert consultation, and
            professional repair services. Whether you&apos;re importing one miner or building a large-scale mining farm, we&apos;re here to help
            you every step of the way.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/buy-asic-miners">Browse ASIC miners</Button>
            <Button href="/used-asic-miners" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
              Used ASIC miners
            </Button>
            <Button href="/contact-us" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
              Contact experts
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
