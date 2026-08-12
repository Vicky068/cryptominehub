import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  Globe2,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";

const REGIONS_HERO_IMAGE = "/images/site/regions-hero.webp";

function BulletGrid({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={className ?? "mt-4 grid gap-2 sm:grid-cols-2"}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-base leading-6 text-ink-600">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

const REGIONAL_HIGHLIGHTS = [
  "5+ Countries Covered",
  "12+ Service Locations",
  "Regional Logistics Support",
  "Mining Hardware Procurement",
  "ASIC Miner Repair Assistance",
  "Mining Farm Consultation",
  "Cross-Border Shipping",
  "Technical Support",
  "Business & Enterprise Solutions",
] as const;

const COUNTRIES = [
  {
    name: "India",
    status: "Complete Coverage",
    description:
      "India is the primary operational hub for CryptoMineHub and serves as the center for our mining equipment distribution, technical support, and mining consultation services.",
    services: [
      "Buy New ASIC Miners",
      "Used ASIC Miners",
      "Bitcoin Mining Machines",
      "Crypto Mining Hardware",
      "ASIC Miner Repair Services",
      "Mining Farm Planning",
      "ROI Consultation",
      "Spare Parts Supply",
      "Pan-India Delivery",
    ],
    locations: [
      "Lucknow – Headquarters & Service Hub",
      "Delhi NCR – Enterprise Sales",
      "Mumbai – Procurement & Logistics",
      "Bengaluru – Technical Support",
      "Hyderabad – Mining Consultation",
      "Pune – Hardware Distribution",
    ],
    footer: "We continue expanding our partner network across major Indian cities to provide faster delivery and localized support.",
  },
  {
    name: "Nepal",
    status: "Complete Regional Support",
    description: "CryptoMineHub assists customers across Nepal through trusted logistics and regional partners.",
    services: [
      "ASIC Miner Procurement",
      "Bitcoin Mining Machines",
      "Mining Hardware Supply",
      "Spare Parts",
      "Technical Consultation",
      "Cross-Border Logistics",
    ],
    locations: ["Kathmandu"],
    footer: "Our India headquarters supports Nepal through efficient cross-border logistics and customer assistance.",
  },
  {
    name: "Bhutan",
    status: "Partner Network",
    description: "CryptoMineHub provides mining hardware support and procurement assistance for customers across Bhutan.",
    services: [
      "Mining Equipment Procurement",
      "ASIC Miner Consultation",
      "Hardware Supply",
      "Technical Support",
      "Logistics Coordination",
    ],
    locations: ["Thimphu"],
    footer: "Cross-border fulfillment is managed through our India operations for efficient delivery.",
  },
  {
    name: "Bangladesh",
    status: "Expanding Regional Operations",
    description: "Bangladesh represents one of our fastest-growing markets for cryptocurrency mining hardware.",
    services: [
      "ASIC Miner Supply",
      "Bitcoin Mining Machines",
      "Mining Hardware",
      "Spare Parts",
      "Repair Coordination",
      "Enterprise Consultation",
    ],
    locations: ["Dhaka", "Chittagong"],
    footer: "We continue expanding our partner network to improve delivery and after-sales support.",
  },
  {
    name: "Sri Lanka",
    status: "Growing Service Network",
    description:
      "CryptoMineHub supports mining businesses and individual investors across Sri Lanka through regional logistics partners.",
    services: [
      "Mining Hardware Procurement",
      "ASIC Miner Supply",
      "Equipment Maintenance",
      "Used ASIC Miners",
      "Spare Parts",
      "Technical Consultation",
    ],
    locations: ["Colombo"],
    footer: "Island-wide logistics partners help us deliver mining equipment efficiently across Sri Lanka.",
  },
] as const;

const REGIONAL_SERVICES = [
  {
    title: "ASIC Miners",
    description: "Purchase genuine ASIC miners from trusted manufacturers for Bitcoin and other supported cryptocurrencies.",
    href: "/buy-asic-miners",
    linkLabel: "Browse ASIC miners",
  },
  {
    title: "Bitcoin Mining Machines",
    description:
      "Choose from a range of high-performance Bitcoin mining machines suitable for beginners, businesses, and commercial mining farms.",
    href: "/buy-asic-miners",
    linkLabel: "View mining machines",
  },
  {
    title: "Used ASIC Miners",
    description:
      "Looking for a cost-effective mining solution? We offer professionally inspected used ASIC miners for customers seeking lower initial investment.",
    href: "/used-asic-miners",
    linkLabel: "Browse used miners",
  },
  {
    title: "Crypto Mining Hardware",
    description: "We supply essential mining accessories including:",
    items: ["Power Supplies", "Cooling Solutions", "Mining Racks", "Networking Equipment", "Spare Parts", "Maintenance Accessories"],
    href: "/mining-hardware-india",
    linkLabel: "Mining hardware",
  },
  {
    title: "ASIC Miner Repair Services",
    description:
      "Our technical support team assists with diagnosing and coordinating repairs for compatible ASIC miner models, helping reduce downtime and maintain mining performance.",
    href: "/asic-miner-repair-india",
    linkLabel: "Repair services",
  },
  {
    title: "Mining Farm Planning",
    description: "Planning a mining farm? Our experts assist with:",
    items: ["Farm Design", "Power Planning", "Cooling Systems", "Infrastructure Design", "Equipment Selection", "ROI Consultation"],
    href: "/mining/farm-planning",
    linkLabel: "Farm planning",
  },
] as const;

const TRUST_POINTS = [
  "Genuine ASIC Miners",
  "Trusted Mining Brands",
  "Professional Consultation",
  "Mining Farm Planning",
  "ROI Consultation",
  "Technical Support",
  "Repair Services",
  "Cross-Border Logistics",
  "Business Procurement",
  "Enterprise Solutions",
  "Pan-India Headquarters",
  "Expanding South Asia Network",
] as const;

const EXPANSION_COUNTRIES = ["India", "Nepal", "Bhutan", "Bangladesh", "Sri Lanka"] as const;

export function RegionsPage() {
  return (
    <div className="min-h-screen bg-slate-50/50">
      <section className="relative overflow-hidden border-b border-slate-200 bg-ink-950">
        <div className="absolute inset-0 bg-gradient-to-br from-ink-950 via-ink-950 to-brand-950/40" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-300">South Asia Regional Network</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Crypto Mining Solutions Across South Asia
              </h1>
              <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
                CryptoMineHub is expanding across South Asia to make ASIC miners, Bitcoin mining machines, crypto mining hardware, and
                professional mining services more accessible to individuals and businesses.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4 sm:mt-8">
                <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
                  <p className="text-3xl font-bold text-brand-300">5+</p>
                  <p className="text-sm font-semibold text-white/80">Countries Covered</p>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
                  <p className="text-3xl font-bold text-brand-300">12+</p>
                  <p className="text-sm font-semibold text-white/80">Service Locations</p>
                </div>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/contact">Contact regional team</Button>
                <Button href="/buy-asic-miners" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
                  Browse ASIC miners
                </Button>
              </div>
            </div>

            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/15 shadow-card sm:aspect-[5/3] lg:aspect-video">
              <Image
                src={REGIONS_HERO_IMAGE}
                alt="CryptoMineHub South Asia regional network map showing ASIC miner supply, Bitcoin mining machines, crypto mining hardware, and mining services across India, Nepal, Bhutan, Bangladesh, and Sri Lanka"
                fill
                className="object-cover object-center"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/60 via-ink-950/15 to-transparent" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand-700/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2 sm:bottom-5 sm:left-5">
                {COUNTRIES.map((country) => (
                  <span
                    key={country.name}
                    className="rounded-full border border-white/25 bg-white/90 px-3 py-1 text-xs font-semibold text-ink-800 shadow-sm backdrop-blur"
                  >
                    {country.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section className="border-b border-slate-200/80 bg-white py-10 sm:py-12 lg:py-14">
        <p className="text-base leading-7 text-ink-600">
          CryptoMineHub is expanding its presence across South Asia to make high-quality ASIC miners, Bitcoin mining machines,
          crypto mining hardware, and professional mining services more accessible to individuals and businesses.
        </p>
        <p className="mt-4 text-base leading-7 text-ink-600">
          With our headquarters in Lucknow, India, we support customers across India and neighboring South Asian countries through
          trusted logistics partners, service centers, procurement networks, and technical support teams.
        </p>
        <p className="mt-4 text-base leading-7 text-ink-600">
          Whether you&apos;re looking to buy ASIC miners, source mining hardware, repair existing equipment, or plan a commercial
          cryptocurrency mining farm, our regional network enables us to deliver reliable solutions with faster response times and
          localized support.
        </p>
      </Section>

      <Section className="border-b border-slate-200/80 bg-slate-50/70 py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Network</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Our South Asia Presence</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          CryptoMineHub is building a strong regional network to serve cryptocurrency miners across South Asia.
        </p>
        <p className="mt-4 text-base font-semibold text-ink-950">Regional Highlights</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {REGIONAL_HIGHLIGHTS.map((highlight) => (
            <div
              key={highlight}
              className="flex items-start gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-base leading-6 text-ink-700"
            >
              <Globe2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
              <span>{highlight}</span>
            </div>
          ))}
        </div>
        <p className="mt-6 text-base leading-7 text-ink-600">
          Our growing network allows us to support both individual miners and commercial mining operations throughout the region.
        </p>
      </Section>

      <Section className="border-b border-slate-200/80 bg-white py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Coverage</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Countries We Serve</h2>

        <div className="mt-8 space-y-6">
          {COUNTRIES.map((country) => (
            <Card key={country.name} className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-xl font-semibold text-ink-950 sm:text-2xl">{country.name}</h3>
                <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
                  {country.status}
                </span>
              </div>
              <p className="mt-4 text-base leading-7 text-ink-600">{country.description}</p>

              <p className="mt-6 text-base font-semibold text-ink-950">
                {country.name === "India" ? "Our services include:" : "Services include:"}
              </p>
              <BulletGrid items={country.services} className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3" />

              <p className="mt-6 text-base font-semibold text-ink-950">
                {country.locations.length > 1 ? "Major Service Locations" : country.name === "Bangladesh" ? "Regional Locations" : "Service Location"}
              </p>
              <ul className="mt-3 space-y-2">
                {country.locations.map((location) => (
                  <li key={location} className="flex items-start gap-2 text-base leading-6 text-ink-600">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    <span>{location}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-base leading-7 text-ink-600">{country.footer}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="border-b border-slate-200/80 bg-slate-50/70 py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Services</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Our Regional Services</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          No matter where you are located within our coverage area, we provide comprehensive cryptocurrency mining solutions.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {REGIONAL_SERVICES.map((service) => (
            <Card key={service.title} className="flex h-full flex-col p-6 sm:p-8">
              <h3 className="text-xl font-semibold text-ink-950">{service.title}</h3>
              <p className="mt-3 text-base leading-7 text-ink-600">{service.description}</p>
              {"items" in service && service.items ? <BulletGrid items={service.items} className="mt-4 grid gap-2 sm:grid-cols-2" /> : null}
              <Link href={service.href} className="mt-4 text-sm font-semibold text-brand-600 hover:underline">
                {service.linkLabel} →
              </Link>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="border-b border-slate-200/80 bg-white py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Why us</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Why Choose CryptoMineHub Across South Asia?</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          Customers across South Asia trust CryptoMineHub because we provide more than just mining hardware.
        </p>
        <p className="mt-4 text-base font-semibold text-ink-950">Our Advantages</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_POINTS.map((point) => (
            <div
              key={point}
              className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-base leading-6 text-ink-700"
            >
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
              <span>{point}</span>
            </div>
          ))}
        </div>
        <p className="mt-6 text-base leading-7 text-ink-600">
          Whether you&apos;re an individual miner or a large enterprise, we help you source reliable cryptocurrency mining equipment
          with professional guidance.
        </p>
      </Section>

      <Section className="border-b border-slate-200/80 bg-slate-50/70 py-12 sm:py-16 lg:py-20">
        <Card className="border-slate-200 bg-white p-6 sm:p-8 lg:p-10">
          <h2 className="text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Looking for Coverage in Your City?</h2>
          <p className="mt-4 text-base leading-7 text-ink-600">
            Our regional partner network continues to grow across South Asia. If your city is not listed, contact our team. We are
            actively expanding our logistics, service, and procurement network to support more locations across:
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {EXPANSION_COUNTRIES.map((country) => (
              <span
                key={country}
                className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-base font-medium text-ink-700"
              >
                {country}
              </span>
            ))}
          </div>
          <p className="mt-6 text-base leading-7 text-ink-600">
            Our goal is to provide faster delivery, improved technical support, and dependable cryptocurrency mining solutions
            throughout the region.
          </p>
        </Card>
      </Section>

      <Section className="bg-white py-12 sm:py-16 lg:py-20">
        <Card className="border-slate-200 bg-slate-50/80 p-6 sm:p-8 lg:p-10">
          <h2 className="text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Contact Our Regional Team</h2>
          <p className="mt-4 text-base leading-7 text-ink-600">
            Need help purchasing an ASIC miner, sourcing crypto mining hardware, planning a mining farm, or arranging technical
            support? Our team is ready to assist individuals, businesses, mining farms, and enterprise customers across South Asia.
          </p>
          <p className="mt-4 text-base leading-7 text-ink-600">
            Contact CryptoMineHub today to discuss your mining requirements and discover how our regional network can support your
            cryptocurrency mining operations.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/contact">Contact us</Button>
            <Button href="/mining/farm-planning" variant="secondary">
              Farm planning
            </Button>
          </div>
        </Card>
      </Section>
    </div>
  );
}
