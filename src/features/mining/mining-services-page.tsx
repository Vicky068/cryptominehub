import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  Cpu,
  Factory,
  Globe2,
  Hammer,
  LineChart,
  Monitor,
  Package,
  ShieldCheck,
  Thermometer,
  Truck,
  Users,
  Wrench,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { MiningServicesFaq } from "@/features/mining/mining-services-faq";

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

const CORE_SERVICES = [
  "ASIC Miner Hosting",
  "ASIC Miner Maintenance & Repair",
  "Global Logistics & Customs Assistance",
  "Managed Mining Solutions",
  "Mining Farm Planning",
  "ROI Consultation",
  "ASIC Miner Installation Support",
  "Hardware Diagnostics",
  "Cooling & Ventilation Planning",
  "Power Infrastructure Consultation",
  "Mining Hardware Procurement",
  "Technical Support",
] as const;

const HOSTING_BENEFITS = [
  "Reliable Industrial Power",
  "High Uptime Infrastructure",
  "Continuous Equipment Monitoring",
  "Climate-Controlled Environment",
  "Professional Cooling Systems",
  "Secure Data Center Facilities",
  "Remote Monitoring Support",
  "Reduced Maintenance Burden",
  "Optimized Mining Performance",
] as const;

const CLIMATE_FEATURES = [
  "Industrial Ventilation",
  "Efficient Airflow Management",
  "Temperature Monitoring",
  "Dust Control",
  "Noise Reduction",
  "Continuous Cooling",
] as const;

const REMOTE_MONITORING = [
  "Monitor Mining Performance",
  "Track Equipment Status",
  "Review Operating Conditions",
  "Receive Maintenance Updates",
  "Manage Hosted Equipment Efficiently",
] as const;

const REPAIR_SERVICES = [
  "Hash Board Repair",
  "Control Board Repair",
  "Power Supply Repair",
  "Cooling Fan Replacement",
  "ASIC Chip Diagnostics",
  "Firmware Recovery",
  "Hardware Inspection",
  "Complete System Testing",
] as const;

const PREVENTIVE_MAINTENANCE = [
  "Internal Cleaning",
  "Dust Removal",
  "Thermal Inspection",
  "Cooling System Inspection",
  "Fan Testing",
  "Power Supply Checks",
  "Firmware Verification",
  "Performance Testing",
] as const;

const LOGISTICS_SUPPORT = [
  "Mining Equipment Shipping",
  "Import Coordination",
  "Export Assistance",
  "Customs Documentation Guidance",
  "Secure Packaging",
  "Shipment Tracking",
  "Insurance Options",
  "Bulk Order Coordination",
] as const;

const SECURE_TRANSPORT = [
  "Protective Packaging",
  "Shock Resistance",
  "Moisture Protection",
  "Secure Transit",
  "Delivery Monitoring",
  "Careful Handling Procedures",
] as const;

const BENEFIT_AUDIENCES = [
  { title: "Individual Miners", description: "Professional support for home mining setups and first-time ASIC miner buyers." },
  { title: "Cryptocurrency Investors", description: "Expert guidance on selecting profitable mining hardware and planning efficient mining operations." },
  { title: "Mining Farm Owners", description: "Comprehensive services for maintenance, infrastructure planning, and mining farm expansion." },
  { title: "Businesses", description: "Complete mining solutions for companies investing in cryptocurrency mining." },
  { title: "Enterprise Clients", description: "Customized infrastructure planning, managed mining services, and ongoing operational support for large-scale mining facilities." },
] as const;

const MANAGED_SERVICES = [
  "Mining Farm Consultation",
  "Infrastructure Planning",
  "Hardware Procurement",
  "ASIC Miner Deployment",
  "Performance Monitoring",
  "Preventive Maintenance",
  "Equipment Upgrades",
  "Technical Troubleshooting",
  "Expansion Planning",
  "Operational Support",
] as const;

const ELECTRICAL_PLANNING = [
  "Load Assessment",
  "Power Distribution Planning",
  "Industrial Wiring Recommendations",
  "Circuit Protection",
  "Surge Protection",
  "Backup Power Planning",
] as const;

const COOLING_PLANNING = [
  "Airflow Optimization",
  "Exhaust System Design",
  "Cooling Equipment Selection",
  "Temperature Monitoring",
  "Dust Management",
  "Noise Reduction Solutions",
] as const;

const RACK_PLANNING = [
  "Mining Rack Layout",
  "Equipment Spacing",
  "Cable Management",
  "Maintenance Access",
  "Future Expansion Planning",
] as const;

const PERFORMANCE_MONITORING = [
  "Hashrate Monitoring",
  "Temperature Analysis",
  "Power Consumption Review",
  "Hardware Diagnostics",
  "Firmware Recommendations",
  "Performance Optimization",
  "Equipment Health Assessment",
] as const;

const HARDWARE_PROCUREMENT = [
  "New ASIC Miners",
  "Used ASIC Miners",
  "Bitcoin Mining Machines",
  "Mining Accessories",
  "Power Supply Units (PSUs)",
  "Cooling Equipment",
  "Spare Parts",
  "Network Components",
] as const;

const ROI_EVALUATION = [
  "Initial Investment Cost",
  "Operating Expenses",
  "Electricity Consumption",
  "Hardware Efficiency",
  "Infrastructure Cost",
  "Maintenance Budget",
  "Expansion Opportunities",
  "Long-Term Profitability",
] as const;

const INDUSTRIES_SERVED = [
  { title: "Individual Miners", description: "Expert guidance for beginners entering cryptocurrency mining." },
  { title: "Mining Startups", description: "Professional planning for new mining businesses." },
  { title: "Commercial Mining Farms", description: "Infrastructure planning and operational support for medium and large mining facilities." },
  { title: "Blockchain Companies", description: "Reliable mining solutions that support blockchain infrastructure projects." },
  { title: "Technology Businesses", description: "Scalable mining services for companies exploring cryptocurrency mining as a business opportunity." },
  { title: "Institutional Investors", description: "Strategic consultation for high-capacity mining investments and long-term operational planning." },
] as const;

const TRUST_POINTS = [
  "Complete Cryptocurrency Mining Solutions",
  "Genuine ASIC Miners",
  "Trusted Global Mining Brands",
  "Professional Mining Farm Planning",
  "ROI Consultation",
  "ASIC Miner Hosting",
  "Expert Repair Services",
  "Original Spare Parts",
  "Logistics & Customs Support",
  "Preventive Maintenance",
  "Pan-India Service Network",
  "South Asia Regional Support",
  "Dedicated Technical Assistance",
  "Transparent Business Practices",
] as const;

const SERVICE_STEPS = [
  { step: "Step 1", title: "Consultation", description: "We understand your mining goals, investment budget, and operational requirements." },
  { step: "Step 2", title: "Planning", description: "Our experts recommend suitable mining hardware, infrastructure, and service options." },
  { step: "Step 3", title: "Deployment", description: "We assist with procurement, installation, logistics, and mining farm setup." },
  { step: "Step 4", title: "Optimization", description: "Our team monitors system performance and recommends improvements to maximize efficiency." },
  { step: "Step 5", title: "Ongoing Support", description: "We continue supporting clients through maintenance, repairs, upgrades, and expansion planning." },
] as const;

export function MiningServicesPage() {
  return (
    <div className="min-h-screen bg-slate-50/50">
      <section className="relative overflow-hidden border-b border-slate-200 bg-ink-950">
        <div className="absolute inset-0">
          <Image
            src="/images/site/hero.png"
            alt="Professional cryptocurrency mining services featuring ASIC miner hosting, Bitcoin mining machines, mining farm management, repair services, logistics support, and ROI consultation"
            fill
            className="object-cover opacity-30"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/95 to-ink-950/75" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-300">Professional Crypto Mining Services</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Complete ASIC Mining Services &amp; Cryptocurrency Mining Solutions in India
          </h1>
          <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
            End-to-end crypto mining services — from genuine ASIC miners and hosting to repair, logistics, farm planning, and ROI
            consultation for miners across India and South Asia.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/contact">Contact us</Button>
            <Button href="/mining/farm-planning" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
              Farm planning
            </Button>
          </div>
        </div>
      </section>

      <Section className="border-b border-slate-200/80 bg-white py-10 sm:py-12 lg:py-14">
        <p className="text-base leading-7 text-ink-600">
          Cryptocurrency mining requires more than just powerful hardware. A successful mining operation depends on reliable
          infrastructure, efficient power management, professional maintenance, secure logistics, and continuous technical support.
          Whether you are an individual miner, a growing mining business, or an enterprise operating a large-scale mining farm,
          choosing the right service partner can significantly improve your mining efficiency and long-term profitability.
        </p>
        <p className="mt-4 text-base leading-7 text-ink-600">
          At CryptoMineHub, we offer complete crypto mining services designed to support every stage of your mining journey. From
          supplying genuine ASIC miners and Bitcoin mining machines to providing hosting, repair, logistics, mining farm planning, and
          ROI consultation, we deliver end-to-end solutions that help miners across India and South Asia build reliable and profitable
          mining operations.
        </p>
        <p className="mt-4 text-base leading-7 text-ink-600">
          Our experienced team understands the technical challenges involved in cryptocurrency mining. We work closely with our clients
          to recommend the right hardware, optimize infrastructure, reduce downtime, and maximize the performance of every mining setup.
        </p>
      </Section>

      <Section className="border-b border-slate-200/80 bg-slate-50/70 py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Solutions</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Complete Cryptocurrency Mining Solutions</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          CryptoMineHub offers a full range of services for both individual and commercial mining operations. Our mining services include:
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CORE_SERVICES.map((service) => (
            <div
              key={service}
              className="flex items-start gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-base leading-6 text-ink-700"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
              <span>{service}</span>
            </div>
          ))}
        </div>
        <p className="mt-6 text-base leading-7 text-ink-600">
          Whether you operate one ASIC miner or hundreds of mining machines, our solutions are designed to help you achieve better
          performance, higher uptime, and long-term operational stability.
        </p>
      </Section>

      <Section className="border-b border-slate-200/80 bg-white py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Hosting</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">ASIC Miner Hosting Services</h2>
        <p className="mt-2 text-lg font-medium text-ink-800">Secure, Reliable &amp; High-Performance Mining Infrastructure</p>
        <p className="mt-4 text-base leading-7 text-ink-600">
          Running ASIC miners from home is not always practical. High electricity costs, limited ventilation, excessive heat, and
          continuous noise can reduce efficiency and create operational challenges. Our ASIC miner hosting services provide a
          professional environment where your mining equipment can operate safely and efficiently.
        </p>
        <Card className="mt-8 p-6 sm:p-8">
          <Factory className="h-6 w-6 text-brand-600" />
          <h3 className="mt-4 text-xl font-semibold text-ink-950">Benefits of Our Hosting Services</h3>
          <BulletGrid items={HOSTING_BENEFITS} className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3" />
          <p className="mt-6 text-base leading-7 text-ink-600">
            Hosting your mining equipment in a professionally managed environment helps maximize uptime while minimizing operational
            risks.
          </p>
        </Card>
      </Section>

      <Section className="border-b border-slate-200/80 bg-slate-50/70 py-12 sm:py-16 lg:py-20">
        <Card className="p-6 sm:p-8">
          <Thermometer className="h-6 w-6 text-brand-600" />
          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-ink-950">Climate-Controlled Mining Facilities</h2>
          <p className="mt-4 text-base leading-7 text-ink-600">
            Temperature is one of the most important factors affecting ASIC miner performance. Our hosting environments are designed to
            maintain stable operating conditions through:
          </p>
          <BulletGrid items={CLIMATE_FEATURES} className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3" />
          <p className="mt-6 text-base leading-7 text-ink-600">
            Proper environmental control helps protect mining hardware and improve its overall lifespan.
          </p>
        </Card>

        <Card className="mt-6 p-6 sm:p-8">
          <Monitor className="h-6 w-6 text-brand-600" />
          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-ink-950">Remote Monitoring &amp; Management</h2>
          <p className="mt-4 text-base leading-7 text-ink-600">
            You don&apos;t have to be physically present to manage your mining equipment. Our hosting solutions allow clients to:
          </p>
          <BulletGrid items={REMOTE_MONITORING} className="mt-4 grid gap-2 sm:grid-cols-2" />
          <p className="mt-6 text-base leading-7 text-ink-600">
            This gives miners greater flexibility while maintaining full visibility into their mining operations.
          </p>
          <Link href="/remote-monitoring" className="mt-4 inline-block text-sm font-semibold text-brand-600 hover:underline">
            Remote monitoring services →
          </Link>
        </Card>
      </Section>

      <Section className="border-b border-slate-200/80 bg-white py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Repair</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">ASIC Miner Maintenance &amp; Repair Services</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          Even high-quality ASIC miners require regular maintenance to maintain optimal performance. Our experienced technicians provide
          professional repair and maintenance services for a wide range of mining hardware.
        </p>

        <Card className="mt-8 p-6 sm:p-8">
          <Hammer className="h-6 w-6 text-brand-600" />
          <h3 className="mt-4 text-xl font-semibold text-ink-950">Repair Services Include</h3>
          <BulletGrid items={REPAIR_SERVICES} className="mt-4 grid gap-2 sm:grid-cols-2" />
          <p className="mt-6 text-base leading-7 text-ink-600">
            Every repaired miner is thoroughly tested before being returned to ensure reliable operation.
          </p>
          <Link href="/asic-miner-repair-india" className="mt-4 inline-block text-sm font-semibold text-brand-600 hover:underline">
            ASIC miner repair services →
          </Link>
        </Card>

        <Card className="mt-6 p-6 sm:p-8">
          <Wrench className="h-6 w-6 text-brand-600" />
          <h3 className="mt-4 text-xl font-semibold text-ink-950">Preventive Maintenance Services</h3>
          <p className="mt-3 text-base leading-7 text-ink-600">
            Regular maintenance helps reduce unexpected failures and extends the life of your mining equipment. Our preventive maintenance
            includes:
          </p>
          <BulletGrid items={PREVENTIVE_MAINTENANCE} className="mt-4 grid gap-2 sm:grid-cols-2" />
          <p className="mt-6 text-base leading-7 text-ink-600">
            Preventive servicing minimizes downtime and helps maintain consistent mining performance.
          </p>
        </Card>

        <Card className="mt-6 p-6 sm:p-8">
          <h3 className="text-xl font-semibold text-ink-950">Genuine Replacement Parts</h3>
          <p className="mt-3 text-base leading-7 text-ink-600">
            Using original replacement components is essential for maintaining the reliability and efficiency of ASIC miners. We use
            high-quality compatible or manufacturer-approved components whenever available, helping ensure long-term stability and
            dependable operation.
          </p>
        </Card>
      </Section>

      <Section className="border-b border-slate-200/80 bg-slate-50/70 py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Logistics</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Logistics &amp; Customs Support</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          Transporting cryptocurrency mining equipment requires careful planning and secure handling. CryptoMineHub assists customers
          with logistics solutions that simplify the movement of mining hardware across India and selected international destinations.
        </p>
        <Card className="mt-8 p-6 sm:p-8">
          <Truck className="h-6 w-6 text-brand-600" />
          <h3 className="mt-4 text-xl font-semibold text-ink-950">Our logistics support includes:</h3>
          <BulletGrid items={LOGISTICS_SUPPORT} className="mt-4 grid gap-2 sm:grid-cols-2" />
          <p className="mt-6 text-base leading-7 text-ink-600">
            Our objective is to ensure your mining equipment arrives safely and on schedule.
          </p>
          <Link href="/guides/import-asic-miners-india" className="mt-4 inline-block text-sm font-semibold text-brand-600 hover:underline">
            Import ASIC miners guide →
          </Link>
        </Card>

        <Card className="mt-6 p-6 sm:p-8">
          <Package className="h-6 w-6 text-brand-600" />
          <h3 className="mt-4 text-xl font-semibold text-ink-950">Secure Transportation for Mining Hardware</h3>
          <p className="mt-3 text-base leading-7 text-ink-600">
            ASIC miners are valuable electronic devices that require specialized handling during transportation. Our shipping process
            emphasizes:
          </p>
          <BulletGrid items={SECURE_TRANSPORT} className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3" />
          <p className="mt-6 text-base leading-7 text-ink-600">
            Proper logistics reduce the risk of shipping damage and help protect your investment.
          </p>
        </Card>
      </Section>

      <Section className="border-b border-slate-200/80 bg-white py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Clients</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Who Can Benefit from Our Mining Services?</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">Our solutions are designed for a wide range of customers, including:</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFIT_AUDIENCES.map((audience) => (
            <Card key={audience.title} className="p-6">
              <Users className="h-5 w-5 text-brand-600" />
              <h3 className="mt-3 text-lg font-semibold text-ink-950">{audience.title}</h3>
              <p className="mt-2 text-base leading-7 text-ink-600">{audience.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="border-b border-slate-200/80 bg-slate-50/70 py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Managed mining</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Managed Mining Solutions</h2>
        <p className="mt-2 text-lg font-medium text-ink-800">Complete Mining Farm Management for Businesses &amp; Investors</p>
        <p className="mt-4 text-base leading-7 text-ink-600">
          Managing a cryptocurrency mining farm requires technical expertise, operational planning, and continuous monitoring. Our
          Managed Mining Solutions are designed for clients who want a professional partner to assist with planning, deployment,
          optimization, and ongoing maintenance. We help businesses and investors manage every stage of their mining operations.
        </p>
        <Card className="mt-8 p-6 sm:p-8">
          <p className="text-base leading-7 text-ink-600">Our managed mining services include:</p>
          <BulletGrid items={MANAGED_SERVICES} className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3" />
          <p className="mt-6 text-base leading-7 text-ink-600">
            Whether you&apos;re operating 10 miners or 500 miners, our solutions are scalable to match your business requirements.
          </p>
        </Card>
      </Section>

      <Section className="border-b border-slate-200/80 bg-white py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Infrastructure</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Mining Farm Planning &amp; Infrastructure Design</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          A successful mining operation starts with a well-designed infrastructure. Poor planning can lead to excessive power consumption,
          overheating, equipment failures, and increased operating costs.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Card className="p-6 sm:p-8">
            <Zap className="h-5 w-5 text-brand-600" />
            <h3 className="mt-3 text-lg font-semibold text-ink-950">Electrical Infrastructure</h3>
            <BulletGrid items={ELECTRICAL_PLANNING} className="mt-4 grid gap-2" />
          </Card>
          <Card className="p-6 sm:p-8">
            <Thermometer className="h-5 w-5 text-brand-600" />
            <h3 className="mt-3 text-lg font-semibold text-ink-950">Cooling &amp; Ventilation</h3>
            <p className="mt-2 text-base leading-7 text-ink-600">Proper cooling is essential for maintaining ASIC miner performance.</p>
            <BulletGrid items={COOLING_PLANNING} className="mt-4 grid gap-2" />
          </Card>
          <Card className="p-6 sm:p-8">
            <Building2 className="h-5 w-5 text-brand-600" />
            <h3 className="mt-3 text-lg font-semibold text-ink-950">Rack &amp; Space Planning</h3>
            <BulletGrid items={RACK_PLANNING} className="mt-4 grid gap-2" />
            <p className="mt-4 text-base leading-7 text-ink-600">
              A well-planned mining farm improves efficiency while making maintenance easier.
            </p>
          </Card>
        </div>
        <Link href="/mining/farm-planning" className="mt-6 inline-block text-sm font-semibold text-brand-600 hover:underline">
          Mining farm planning services →
        </Link>
      </Section>

      <Section className="border-b border-slate-200/80 bg-slate-50/70 py-12 sm:py-16 lg:py-20">
        <Card className="p-6 sm:p-8">
          <LineChart className="h-6 w-6 text-brand-600" />
          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-ink-950">Performance Monitoring &amp; Optimization</h2>
          <p className="mt-4 text-base leading-7 text-ink-600">
            Mining performance should be monitored continuously to ensure maximum efficiency. Our technical team assists with:
          </p>
          <BulletGrid items={PERFORMANCE_MONITORING} className="mt-4 grid gap-2 sm:grid-cols-2" />
          <p className="mt-6 text-base leading-7 text-ink-600">
            By identifying performance issues early, we help reduce downtime and improve mining profitability.
          </p>
        </Card>

        <Card className="mt-6 p-6 sm:p-8">
          <Cpu className="h-6 w-6 text-brand-600" />
          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-ink-950">Hardware Procurement &amp; Installation</h2>
          <p className="mt-4 text-base leading-7 text-ink-600">
            Selecting the right mining equipment is one of the most important decisions for any mining operation. CryptoMineHub assists
            clients with:
          </p>
          <BulletGrid items={HARDWARE_PROCUREMENT} className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4" />
          <p className="mt-6 text-base leading-7 text-ink-600">
            Our experts recommend hardware based on your budget, mining goals, electricity costs, and future expansion plans.
          </p>
          <Link href="/buy-asic-miners" className="mt-4 inline-block text-sm font-semibold text-brand-600 hover:underline">
            Browse ASIC miners →
          </Link>
        </Card>

        <Card className="mt-6 p-6 sm:p-8">
          <LineChart className="h-6 w-6 text-brand-600" />
          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-ink-950">ROI Consultation &amp; Investment Planning</h2>
          <p className="mt-4 text-base leading-7 text-ink-600">
            Every mining investment should begin with careful financial planning. Our ROI consultation helps clients evaluate:
          </p>
          <BulletGrid items={ROI_EVALUATION} className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4" />
          <p className="mt-6 text-base leading-7 text-ink-600">
            Instead of relying on generic assumptions, we provide recommendations based on your specific mining objectives and operating
            conditions.
          </p>
          <Link href="/mining/roi-consultation" className="mt-4 inline-block text-sm font-semibold text-brand-600 hover:underline">
            ROI consultation services →
          </Link>
        </Card>
      </Section>

      <Section className="border-b border-slate-200/80 bg-white py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Industries</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Industries We Serve</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          Our mining services support a wide range of clients across India and South Asia.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES_SERVED.map((industry) => (
            <Card key={industry.title} className="p-6">
              <Globe2 className="h-5 w-5 text-brand-600" />
              <h3 className="mt-3 text-lg font-semibold text-ink-950">{industry.title}</h3>
              <p className="mt-2 text-base leading-7 text-ink-600">{industry.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="border-b border-slate-200/80 bg-slate-50/70 py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Why us</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Why Choose CryptoMineHub?</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          CryptoMineHub is more than a supplier of mining hardware. We are a trusted technology partner committed to helping clients build
          efficient and profitable cryptocurrency mining operations.
        </p>
        <p className="mt-4 text-base font-semibold text-ink-950">Our Advantages</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_POINTS.map((point) => (
            <div
              key={point}
              className="flex items-start gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-base leading-6 text-ink-700"
            >
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
              <span>{point}</span>
            </div>
          ))}
        </div>
        <p className="mt-6 text-base leading-7 text-ink-600">
          From purchasing your first ASIC miner to operating a commercial mining farm, our team provides the expertise needed to support
          every stage of your mining journey.
        </p>
      </Section>

      <Section className="border-b border-slate-200/80 bg-white py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Process</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Our Service Process</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          We follow a structured process to ensure every customer receives solutions tailored to their specific requirements.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_STEPS.map((step) => (
            <Card key={step.title} className="p-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">{step.step}</p>
              <h3 className="mt-2 text-lg font-semibold text-ink-950">{step.title}</h3>
              <p className="mt-3 text-base leading-7 text-ink-600">{step.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="border-b border-slate-200/80 bg-slate-50/70 py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">FAQ</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Frequently Asked Questions</h2>
        <div className="mt-8">
          <MiningServicesFaq />
        </div>
      </Section>

      <Section className="bg-white py-12 sm:py-16 lg:py-20">
        <Card className="border-slate-200 bg-slate-50/80 p-6 sm:p-8 lg:p-10">
          <h2 className="text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Start Your Mining Journey with CryptoMineHub</h2>
          <p className="mt-4 text-base leading-7 text-ink-600">
            Whether you&apos;re looking to purchase your first ASIC miner, expand a commercial mining farm, host your mining equipment,
            or optimize an existing operation, CryptoMineHub offers the expertise and support you need.
          </p>
          <p className="mt-4 text-base leading-7 text-ink-600">
            Our comprehensive services cover everything from ASIC miner procurement and Bitcoin mining machine installation to hosting,
            repair, ROI consultation, and managed mining solutions. With a focus on quality, reliability, and long-term customer success,
            we help miners across India and South Asia build efficient and profitable cryptocurrency mining operations.
          </p>
          <p className="mt-4 text-base leading-7 text-ink-600">
            Contact CryptoMineHub today to discuss your mining requirements and discover how our professional mining services can help
            you achieve your goals.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/contact">Contact us</Button>
            <Button href="/mining/roi-consultation" variant="secondary">
              ROI consultation
            </Button>
          </div>
        </Card>
      </Section>
    </div>
  );
}
