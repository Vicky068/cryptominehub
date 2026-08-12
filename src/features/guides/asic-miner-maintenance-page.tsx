import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { AsicMinerMaintenanceFaq } from "@/features/guides/asic-miner-maintenance-faq";
import { GuideBackLink } from "@/features/guides/guide-back-link";
import { GuideDarkBulletGrid, GuideDarkSection, guideDarkSecondaryButtonClass } from "@/features/guides/guide-dark-section";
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

const WITHOUT_MAINTENANCE = [
  "Reduced hashrate",
  "Increased electricity consumption",
  "Higher operating temperatures",
  "Frequent hardware errors",
  "Unexpected shutdowns",
  "Expensive repair costs",
  "Shorter equipment lifespan",
] as const;

const MAINTENANCE_BENEFITS = [
  "Maintain stable hashrate",
  "Improve energy efficiency",
  "Reduce overheating",
  "Extend equipment lifespan",
  "Lower repair costs",
  "Improve mining profitability",
  "Reduce unexpected downtime",
  "Protect valuable mining hardware",
] as const;

const FAILURE_CAUSES = [
  { title: "Dust Accumulation", description: "Dust blocks cooling fans, air vents, and heat sinks, reducing airflow and increasing temperatures." },
  { title: "Poor Ventilation", description: "Without proper airflow, hot air becomes trapped around the miner, leading to overheating and thermal throttling." },
  { title: "Unstable Power Supply", description: "Voltage fluctuations and poor-quality power supplies can damage sensitive components, including hash boards and control boards." },
  { title: "High Operating Temperatures", description: "Continuous exposure to excessive heat accelerates component wear and reduces hardware lifespan." },
  { title: "Lack of Preventive Maintenance", description: "Ignoring routine inspections allows minor issues to develop into major hardware failures." },
] as const;

const MAINTENANCE_COMPONENTS = [
  "Cooling Fans",
  "Hash Boards",
  "Control Board",
  "Heat Sinks",
  "Power Supply Unit (PSU)",
  "Ethernet Port",
  "Power Connectors",
  "Air Vents",
  "Cables",
  "Temperature Sensors",
] as const;

const DAILY_CHECKS = [
  "Hashrate",
  "Chip temperatures",
  "Fan speed",
  "Power consumption",
  "Network connection",
  "Error logs",
  "Mining pool status",
  "Noise levels",
] as const;

const WEEKLY_TASKS = [
  "Remove surface dust",
  "Check ventilation",
  "Inspect power cables",
  "Verify fan operation",
  "Ensure unrestricted airflow",
  "Monitor room temperature",
  "Check for firmware alerts",
] as const;

const WARNING_SIGNS = [
  "Reduced hashrate",
  "Frequent restarts",
  "High temperature warnings",
  "Loud cooling fans",
  "Hardware error messages",
  "Burning smell",
  "Fan failure",
  "Unstable mining performance",
] as const;

const PREVENTIVE_SAVINGS = [
  "Reduce emergency repairs",
  "Improve uptime",
  "Extend ASIC miner lifespan",
  "Lower electricity waste",
  "Protect expensive components",
  "Improve return on investment (ROI)",
] as const;

const BEFORE_CLEANING = [
  "Power off the ASIC miner completely.",
  "Disconnect the power supply.",
  "Allow the miner to cool down.",
  "Move it to a clean, dry workspace.",
] as const;

const CLEANING_TOOLS = [
  "Compressed air blower",
  "Soft anti-static brush",
  "Microfiber cloth",
  "Anti-static gloves",
  "Air duster",
  "Small vacuum (used carefully around the exterior only)",
] as const;

const AVOID_TOOLS = [
  "Water",
  "Household cleaning sprays",
  "Wet cloths",
  "Metal brushes",
  "High-pressure water cleaners",
] as const;

const DUST_AREAS = [
  "Cooling Fans",
  "Heat Sinks",
  "Air Intake Vents",
  "Air Exhaust Vents",
  "Power Supply Unit (PSU)",
  "Exterior Air Filters",
] as const;

const CLEAN_EVERY_WEEK = [
  "The room is dusty.",
  "Multiple miners are operating together.",
  "Windows remain open frequently.",
  "Industrial fans are used.",
] as const;

const CLEAN_EVERY_MONTH = [
  "The mining room is clean.",
  "Air filtration systems are installed.",
  "Dust levels are low.",
] as const;

const FAN_INSPECTION = [
  "Dust buildup",
  "Loose blades",
  "Unusual vibration",
  "Excessive noise",
  "Reduced airflow",
] as const;

const AIRFLOW_TIPS = [
  "Leave enough space around each miner.",
  "Do not block intake vents.",
  "Ensure hot air can exit the room easily.",
  "Avoid placing miners too close together.",
  "Position miners in the same airflow direction.",
] as const;

const MONITOR_METRICS = [
  "Chip Temperature",
  "Hash Board Temperature",
  "Fan Speed",
  "Hashrate",
  "Power Consumption",
  "Hardware Errors",
] as const;

const OVERHEATING_PREVENTION = [
  "Improving room ventilation.",
  "Cleaning dust regularly.",
  "Maintaining cooling fans.",
  "Installing exhaust systems.",
  "Monitoring operating temperatures.",
  "Using quality power supplies.",
  "Avoiding direct sunlight.",
  "Maintaining adequate spacing between miners.",
] as const;

const PSU_INSPECTION = [
  "Dust buildup",
  "Loose power connectors",
  "Fan operation",
  "Burn marks",
  "Unusual smells",
  "Stable cable connections",
] as const;

const NETWORK_CHECKS = [
  "Verify Ethernet cable connections.",
  "Check network speed.",
  "Inspect router performance.",
  "Confirm mining pool connectivity.",
  "Review connection logs.",
] as const;

const FIRMWARE_BENEFITS = [
  "Improved system stability",
  "Better hardware compatibility",
  "Performance optimizations",
  "Security improvements",
  "Bug fixes",
] as const;

const CABLE_TIPS = [
  "Keep power and network cables organized.",
  "Avoid placing cables near cooling fans.",
  "Replace damaged cables immediately.",
  "Secure loose cables using cable ties.",
] as const;

const MAINTENANCE_LOG = [
  "Cleaning dates",
  "Fan replacements",
  "Firmware updates",
  "Temperature readings",
  "PSU inspections",
  "Repair history",
] as const;

const ROUTINE_BENEFITS = [
  "Stable hashrates",
  "Improved cooling efficiency",
  "Reduced electricity consumption",
  "Longer hardware lifespan",
  "Lower repair costs",
  "Fewer unexpected shutdowns",
  "Better return on investment (ROI)",
] as const;

const CMH_SERVICES = [
  "ASIC Miner Inspection",
  "Preventive Maintenance",
  "ASIC Miner Repair",
  "Hash Board Repair",
  "Control Board Repair",
  "Power Supply Diagnostics",
  "Cooling Fan Replacement",
  "Thermal Maintenance",
  "Mining Hardware Consultation",
  "Pan-India Technical Support",
] as const;

const COMMON_PROBLEMS = [
  "Reduced Hashrate",
  "Overheating",
  "Hash Board Failure",
  "Fan Failure",
  "Power Supply Problems",
  "Network Connectivity Issues",
  "Firmware Errors",
  "High Hardware Error Rate",
  "Unexpected Shutdowns",
  "Excessive Noise",
] as const;

const TROUBLESHOOTING = [
  {
    title: "Reduced Hashrate",
    symptoms: ["Dust buildup", "Overheating", "Faulty hash boards", "Unstable power supply", "Firmware issues", "Poor network connection"],
    fixes: ["Clean the ASIC miner thoroughly.", "Check operating temperatures.", "Inspect the cooling fans.", "Restart the miner.", "Update firmware if necessary.", "Verify mining pool connectivity."],
  },
  {
    title: "Overheating Issues",
    symptoms: ["High chip temperatures", "Automatic shutdowns", "Reduced mining speed", "Loud cooling fans", "Frequent thermal warnings"],
    fixes: ["Improve room ventilation.", "Clean dust from heat sinks and fans.", "Maintain proper spacing between miners.", "Install exhaust fans.", "Monitor temperatures daily."],
  },
  {
    title: "Hash Board Failure",
    symptoms: ["Missing chips", "Lower hashrate", "Hardware errors", "Mining interruptions", "Unstable performance"],
    causes: ["Heat damage", "Power fluctuations", "Dust accumulation", "Aging components", "Moisture exposure"],
    note: "Hash board issues should be diagnosed by experienced technicians using specialized testing equipment.",
  },
  {
    title: "Power Supply Problems",
    symptoms: ["Random shutdowns", "Miner won't start", "Voltage fluctuations", "Restart loops", "Burnt smell", "PSU fan failure"],
    fixes: ["Inspect all power connections.", "Check for loose cables.", "Ensure adequate PSU wattage.", "Replace damaged connectors.", "Test with a compatible PSU if available."],
  },
  {
    title: "Cooling Fan Failure",
    symptoms: ["Unusual noise", "Slow fan speed", "No airflow", "Temperature increase", "Fan error messages"],
    note: "Replace faulty fans immediately to avoid overheating and hardware damage.",
  },
  {
    title: "Network Connectivity Problems",
    symptoms: ["Offline miners", "Pool disconnections", "Delayed shares", "Reduced mining efficiency"],
    fixes: ["Check Ethernet cables.", "Restart networking equipment.", "Test internet speed.", "Verify mining pool status.", "Inspect router configuration."],
  },
] as const;

const REPAIR_WHEN = [
  "Hash board failures",
  "Control board issues",
  "PSU faults",
  "Fan replacement",
  "Connector damage",
  "Firmware recovery",
  "Diagnostic testing",
] as const;

const REPLACE_WHEN = [
  "Repair costs are excessive.",
  "Multiple components have failed.",
  "Mining efficiency is significantly lower than newer models.",
  "Electricity costs outweigh mining returns.",
  "Replacement parts are difficult to source.",
] as const;

const PROFESSIONAL_MAINTENANCE = [
  "Complete hardware inspection",
  "Hash board diagnostics",
  "Control board testing",
  "Power supply testing",
  "Thermal inspection",
  "Fan replacement",
  "Firmware installation",
  "Performance optimization",
  "Final stress testing",
] as const;

const EXTEND_LIFE_TIPS = [
  "Clean your miner regularly.",
  "Monitor temperatures daily.",
  "Maintain proper ventilation.",
  "Use a high-quality power supply.",
  "Install firmware updates when available.",
  "Replace worn cooling fans promptly.",
  "Keep electrical connections secure.",
  "Avoid excessive humidity.",
  "Protect equipment from dust.",
  "Perform routine inspections.",
] as const;

const CMH_REPAIR_SERVICES = [
  "ASIC Miner Repair",
  "Hash Board Repair",
  "Control Board Repair",
  "Power Supply Diagnostics",
  "Cooling Fan Replacement",
  "Preventive Maintenance",
  "Performance Testing",
  "Firmware Updates",
  "Hardware Inspection",
  "Technical Consultation",
  "Pan-India Support",
] as const;

const DAILY_CHECKLIST = [
  "Monitor Hashrate",
  "Check Chip Temperature",
  "Monitor Fan Speed",
  "Review Mining Pool Status",
  "Check Power Consumption",
  "Look for Hardware Errors",
  "Verify Internet Connectivity",
  "Listen for Unusual Fan Noise",
  "Inspect Room Temperature",
] as const;

const WEEKLY_CHECKLIST = [
  "Remove dust from the exterior.",
  "Clean air intake and exhaust vents.",
  "Inspect cooling fans.",
  "Check Ethernet connections.",
  "Verify PSU cables.",
  "Inspect power connectors.",
  "Monitor airflow around miners.",
  "Review miner logs.",
  "Check for firmware notifications.",
] as const;

const MONTHLY_CHECKLIST = [
  "Deep cleaning of the ASIC miner",
  "Clean heat sinks",
  "Inspect hash boards",
  "Test PSU stability",
  "Check cable condition",
  "Update firmware (if available)",
  "Verify temperature sensors",
  "Inspect room ventilation",
  "Review mining performance reports",
] as const;

const MAINTENANCE_MISTAKES = [
  { title: "Ignoring Dust Buildup", description: "Dust blocks airflow and causes overheating." },
  { title: "Poor Room Ventilation", description: "Hot air trapped inside the mining room reduces cooling efficiency and increases hardware wear." },
  { title: "Using Low-Quality Power Supplies", description: "Cheap or incompatible PSUs can damage expensive mining equipment." },
  { title: "Delaying Repairs", description: "Ignoring minor issues often leads to larger and more expensive hardware failures." },
  { title: "Blocking Airflow", description: "Never place miners too close together or against walls where airflow is restricted." },
  { title: "Skipping Temperature Monitoring", description: "High operating temperatures reduce efficiency and shorten hardware lifespan." },
  { title: "Ignoring Firmware Updates", description: "Firmware updates often improve stability, efficiency, and security." },
] as const;

const BEST_PRACTICES = [
  "Clean miners regularly.",
  "Maintain proper airflow.",
  "Monitor operating temperatures.",
  "Use high-quality power supplies.",
  "Replace worn cooling fans promptly.",
  "Keep electrical connections secure.",
  "Update firmware responsibly.",
  "Maintain a clean mining room.",
  "Record maintenance activities.",
  "Schedule professional inspections when needed.",
] as const;

const CONTACT_PROFESSIONAL = [
  "Repeated hardware errors",
  "Hash board failure",
  "PSU failure",
  "Control board issues",
  "Continuous overheating",
  "Boot failures",
  "Firmware corruption",
  "Water or moisture damage",
  "Burnt connectors",
  "Significant hashrate loss",
] as const;

const WHY_CHOOSE = [
  "New ASIC Miners",
  "Used ASIC Miners",
  "Bitcoin Mining Machines",
  "Crypto Mining Hardware",
  "Mining Accessories",
  "Power Supplies",
  "Cooling Solutions",
  "ASIC Miner Repair Services",
  "Hash Board Repair",
  "Control Board Repair",
  "Technical Consultation",
  "Pan-India Delivery",
] as const;

export function AsicMinerMaintenancePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-ink-950">
        <div className="absolute inset-0">
          <Image
            src="/images/site/hero.png"
            alt="Technician performing ASIC miner maintenance with cooling fan cleaning, hash board inspection, and Bitcoin mining machine repair in a professional mining setup"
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
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-300">Maintenance guide</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                ASIC Miner Maintenance Guide: Keep Your Mining Equipment Running Efficiently
              </h1>
              <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
                Learn how to maintain your ASIC miner, improve mining performance, prevent hardware failures, and extend the lifespan of your
                Bitcoin mining machine with this complete maintenance guide.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="#maintenance-checklist">View checklists</Button>
                <Button href="/asic-miner-repair-india" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
                  Repair services
                </Button>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
              <Image
                src="/images/site/hero.png"
                alt="Technician performing ASIC miner maintenance with cooling fan cleaning, hash board inspection, and Bitcoin mining machine repair in a professional mining setup"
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
            An ASIC miner is a significant investment, and like any high-performance electronic equipment, it requires regular maintenance to
            deliver consistent results. Whether you&apos;re operating a single Bitcoin mining machine at home or managing a large mining farm,
            routine ASIC miner maintenance is essential for maximizing hashrate, reducing downtime, and extending the lifespan of your mining
            hardware.
          </p>
          <p>
            At CryptoMineHub, powered by Rana Global Traders, we have more than three years of experience in cryptocurrency mining and have
            been actively involved in the buying, selling, and repair of ASIC miners since February 2025. In this guide, we&apos;ll explain how
            to maintain your mining equipment, prevent common issues, and keep your ASIC miners performing at their best.
          </p>
        </div>
      </Section>

      {/* Why maintenance */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Why it matters</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Why ASIC Miner Maintenance Is Important</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          ASIC miners operate continuously, often 24 hours a day, 7 days a week. This constant workload places stress on cooling systems, power
          supplies, fans, and internal electronic components. Without regular maintenance, you may experience:
        </p>
        <BenefitGrid items={WITHOUT_MAINTENANCE} />

        <div className="mt-12">
          <h2 className="text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Benefits of Regular ASIC Miner Maintenance</h2>
          <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
            A consistent maintenance schedule offers several long-term advantages. For serious cryptocurrency miners, preventive maintenance is
            one of the most cost-effective investments.
          </p>
          <BenefitGrid items={MAINTENANCE_BENEFITS} />
        </div>
      </Section>

      {/* Failure causes */}
      <Section className="py-10 sm:py-12 lg:py-14" eyebrow="Prevention" title="Common Causes of ASIC Miner Failure">
        <p className="max-w-4xl text-base leading-7 text-ink-600">
          Understanding what causes mining hardware to fail helps you prevent expensive repairs.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FAILURE_CAUSES.map((cause) => (
            <Card key={cause.title} className="p-5 sm:p-6">
              <h3 className="font-semibold text-ink-950">{cause.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-600">{cause.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Components + checklists */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <Card className="p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-ink-950 sm:text-2xl">Components That Require Regular Maintenance</h2>
          <p className="mt-3 text-sm leading-6 text-ink-600 sm:text-base">
            Every ASIC miner contains several critical components that should be inspected regularly:
          </p>
          <BulletGrid items={MAINTENANCE_COMPONENTS} />
        </Card>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Daily ASIC Miner Maintenance Checklist</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">Daily inspections take only a few minutes but can help identify issues early.</p>
            <BulletGrid items={DAILY_CHECKS} />
          </Card>
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Weekly Maintenance Tasks</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">Once each week, inspect your mining setup more thoroughly.</p>
            <BulletGrid items={WEEKLY_TASKS} />
          </Card>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Common Warning Signs</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">Do not ignore these symptoms:</p>
            <BulletGrid items={WARNING_SIGNS} />
          </Card>
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Why Preventive Maintenance Saves Money</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">Preventive maintenance helps:</p>
            <BulletGrid items={PREVENTIVE_SAVINGS} />
            <p className="mt-4 text-sm leading-6 text-ink-600">
              A small amount of routine maintenance can save significant repair costs over the life of your mining equipment.
            </p>
          </Card>
        </div>
      </Section>

      {/* Cleaning */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Cleaning &amp; cooling</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Cleaning, Cooling &amp; Preventive Maintenance for ASIC Miners</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          Even the most powerful Bitcoin mining machine can lose performance if dust builds up, cooling fans become clogged, or temperatures
          remain consistently high.
        </p>

        <Card className="mt-10 p-6 sm:p-8">
          <h3 className="text-lg font-semibold text-ink-950">How to Clean an ASIC Miner Safely</h3>
          <p className="mt-3 text-sm leading-6 text-ink-600 sm:text-base">
            Cleaning your ASIC miner is one of the easiest ways to improve performance and extend its lifespan. Before cleaning:
          </p>
          <BulletGrid items={BEFORE_CLEANING} />
          <p className="mt-4 text-sm leading-6 text-ink-600">Avoid cleaning a miner while it is still powered on, as this can damage internal components.</p>
        </Card>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Best Tools for Cleaning ASIC Miners</h3>
            <BulletGrid items={CLEANING_TOOLS} />
          </Card>
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Avoid Using</h3>
            <BulletGrid items={AVOID_TOOLS} />
            <p className="mt-4 text-sm leading-6 text-ink-600">These can damage sensitive electronic components.</p>
          </Card>
        </div>

        <Card className="mt-8 p-6 sm:p-8">
          <h3 className="text-xl font-semibold text-ink-950 sm:text-2xl">Dust Removal Best Practices</h3>
          <p className="mt-3 text-base leading-6 text-ink-600">Pay special attention to cleaning:</p>
          <BulletGrid items={DUST_AREAS} className="lg:grid-cols-3" />
        </Card>

        <h3 className="mt-10 text-xl font-semibold text-ink-950 sm:text-2xl">How Often Should You Clean an ASIC Miner?</h3>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Card className="h-full p-6 sm:p-8">
            <h4 className="text-lg font-semibold text-ink-950">Clean Every Week If:</h4>
            <CardCheckList items={CLEAN_EVERY_WEEK} />
          </Card>
          <Card className="h-full p-6 sm:p-8">
            <h4 className="text-lg font-semibold text-ink-950">Clean Every Month If:</h4>
            <CardCheckList items={CLEAN_EVERY_MONTH} />
          </Card>
        </div>
      </Section>

      {/* Cooling + monitoring */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Cooling Fan Maintenance</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">Inspect your fans regularly for:</p>
            <BulletGrid items={FAN_INSPECTION} />
            <p className="mt-4 text-sm leading-6 text-ink-600">If a fan becomes damaged or noisy, replace it promptly.</p>
          </Card>
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Keep Airflow Unrestricted</h3>
            <BulletGrid items={AIRFLOW_TIPS} />
            <p className="mt-4 text-sm leading-6 text-ink-600">
              See our{" "}
              <Link href="/guides/mining-room-ventilation" className="font-semibold text-brand-600 hover:underline">
                mining room ventilation guide
              </Link>{" "}
              for more airflow planning tips.
            </p>
          </Card>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Monitor ASIC Miner Temperature</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">Most Bitcoin mining machines allow you to monitor:</p>
            <BulletGrid items={MONITOR_METRICS} />
          </Card>
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Preventing ASIC Miner Overheating</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">You can reduce the risk by:</p>
            <BulletGrid items={OVERHEATING_PREVENTION} />
          </Card>
        </div>
      </Section>

      {/* PSU, network, firmware */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Inspect the Power Supply Unit (PSU)</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">Inspect the PSU for:</p>
            <BulletGrid items={PSU_INSPECTION} />
            <p className="mt-4 text-sm leading-6 text-ink-600">
              Read our{" "}
              <Link href="/guides/mining-power-supply-guide" className="font-semibold text-brand-600 hover:underline">
                mining power supply guide
              </Link>{" "}
              for PSU selection and maintenance tips.
            </p>
          </Card>
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Check Network Connectivity</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">During routine maintenance:</p>
            <BulletGrid items={NETWORK_CHECKS} />
          </Card>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Keep Firmware Updated</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">Benefits of updating firmware include:</p>
            <BulletGrid items={FIRMWARE_BENEFITS} />
            <p className="mt-4 text-sm leading-6 text-ink-600">Only download firmware from the official manufacturer or a trusted source.</p>
          </Card>
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Organize Cables &amp; Record Maintenance</h3>
            <p className="mt-3 text-sm font-semibold text-ink-950">Cable management best practices:</p>
            <BulletGrid items={CABLE_TIPS} />
            <p className="mt-4 text-sm font-semibold text-ink-950">Include in your maintenance log:</p>
            <BulletGrid items={MAINTENANCE_LOG} />
          </Card>
        </div>

        <div className="mt-8">
          <h3 className="text-lg font-semibold text-ink-950 sm:text-xl">Benefits of Routine Maintenance</h3>
          <BenefitGrid items={ROUTINE_BENEFITS} />
        </div>
      </Section>

      {/* CMH services */}
      <GuideDarkSection className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-400">Expert support</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">CryptoMineHub Maintenance &amp; Repair Services</h2>
            <p className="mt-4 text-base leading-7 text-white/75">Our services include:</p>
            <GuideDarkBulletGrid items={CMH_SERVICES} />
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/asic-miner-repair-india">Repair services</Button>
              <Button href="/contact-us" variant="secondary" className={guideDarkSecondaryButtonClass}>Get consultation</Button>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 lg:aspect-auto lg:min-h-[20rem]">
            <Image src={ABOUT_IMAGES.repair} alt="ASIC miner maintenance and repair services by CryptoMineHub" fill className="object-cover" sizes="50vw" />
          </div>
        </div>
      </GuideDarkSection>

      {/* Troubleshooting */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Troubleshooting</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Troubleshooting Common ASIC Miner Problems</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          Knowing how to identify and troubleshoot problems early can help prevent costly downtime and expensive repairs.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {COMMON_PROBLEMS.map((problem) => (
            <div key={problem} className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-ink-700">
              {problem}
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-6">
          {TROUBLESHOOTING.map((item) => (
            <Card key={item.title} className="p-6 sm:p-8">
              <h3 className="text-lg font-semibold text-ink-950">{item.title}</h3>
              {"symptoms" in item && item.symptoms ? (
                <>
                  <p className="mt-3 text-sm font-semibold text-ink-950">Possible causes / signs:</p>
                  <BulletGrid items={item.symptoms} />
                </>
              ) : null}
              {"causes" in item && item.causes ? (
                <>
                  <p className="mt-3 text-sm font-semibold text-ink-950">Common causes:</p>
                  <BulletGrid items={item.causes} />
                </>
              ) : null}
              {"fixes" in item && item.fixes ? (
                <>
                  <p className="mt-4 text-sm font-semibold text-ink-950">How to fix it:</p>
                  <BulletGrid items={item.fixes} />
                </>
              ) : null}
              {"note" in item && item.note ? <p className="mt-4 text-sm leading-6 text-ink-600">{item.note}</p> : null}
            </Card>
          ))}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">When Should You Repair an ASIC Miner?</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">Professional repair is recommended for:</p>
            <BulletGrid items={REPAIR_WHEN} />
          </Card>
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">When Should You Replace an ASIC Miner?</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">Consider upgrading if:</p>
            <BulletGrid items={REPLACE_WHEN} />
          </Card>
        </div>

        <Card className="mt-8 p-6 sm:p-8">
          <h3 className="text-lg font-semibold text-ink-950">Professional ASIC Miner Maintenance</h3>
          <p className="mt-3 text-sm leading-6 text-ink-600">Professional maintenance typically includes:</p>
          <BulletGrid items={PROFESSIONAL_MAINTENANCE} />
        </Card>

        <div className="mt-8">
          <h3 className="text-lg font-semibold text-ink-950 sm:text-xl">Tips to Extend the Life of Your ASIC Miner</h3>
          <BenefitGrid items={EXTEND_LIFE_TIPS} />
        </div>
      </Section>

      {/* Structured checklists */}
      <div id="maintenance-checklist">
        <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14" eyebrow="Schedules" title="Daily, Weekly &amp; Monthly ASIC Miner Maintenance Checklist">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { period: "Daily Maintenance", items: DAILY_CHECKLIST, note: "Daily monitoring allows you to detect abnormal behaviour early and minimize downtime." },
              { period: "Weekly Maintenance", items: WEEKLY_CHECKLIST, note: "Weekly maintenance helps keep your Bitcoin mining machine operating efficiently." },
              { period: "Monthly Maintenance", items: MONTHLY_CHECKLIST, note: "Routine monthly maintenance significantly extends the life of your mining hardware." },
            ].map((block) => (
              <Card key={block.period} className="p-5 sm:p-6">
                <h3 className="font-semibold text-ink-950">{block.period}</h3>
                <ul className="mt-3 grid gap-2">
                  {block.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm leading-6 text-ink-600">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm leading-6 text-ink-600">{block.note}</p>
              </Card>
            ))}
          </div>
        </Section>
      </div>

      {/* Mistakes + best practices */}
      <Section className="py-10 sm:py-12 lg:py-14" eyebrow="Avoid mistakes" title="Common Maintenance Mistakes to Avoid">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MAINTENANCE_MISTAKES.map((mistake) => (
            <Card key={mistake.title} className="p-5 sm:p-6">
              <h3 className="font-semibold text-ink-950">{mistake.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-600">{mistake.description}</p>
            </Card>
          ))}
        </div>

        <div className="mt-10">
          <h2 className="text-xl font-semibold text-ink-950 sm:text-2xl">Best Practices for Long-Term ASIC Miner Performance</h2>
          <p className="mt-3 max-w-4xl text-sm leading-6 text-ink-600 sm:text-base">
            Professional miners follow a preventive maintenance strategy rather than waiting for equipment to fail.
          </p>
          <BenefitGrid items={BEST_PRACTICES} />
        </div>

        <Card className="mt-8 p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
              <Wrench className="h-5 w-5" />
            </span>
            <h3 className="text-lg font-semibold text-ink-950">When Should You Contact a Professional?</h3>
          </div>
          <p className="mt-4 text-sm leading-6 text-ink-600">Seek professional assistance if your ASIC miner experiences:</p>
          <BulletGrid items={CONTACT_PROFESSIONAL} />
          <div className="mt-6">
            <Button href="/asic-miner-repair-india">Book repair service</Button>
          </div>
        </Card>
      </Section>

      {/* Why choose + repair services */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Why us</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Why Choose CryptoMineHub for ASIC Miner Maintenance?</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              At CryptoMineHub, we understand that reliable mining equipment is essential for maximizing cryptocurrency mining profits.
            </p>
            <BulletGrid items={CMH_REPAIR_SERVICES} />
          </div>
          <Card className="p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-semibold text-ink-950">Our Solutions Include</h3>
            </div>
            <BulletGrid items={WHY_CHOOSE} />
          </Card>
        </div>
      </Section>

      {/* FAQ */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">FAQ</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Frequently Asked Questions</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Find answers to common questions about ASIC miner maintenance, cleaning schedules, cooling, and when to seek professional
              repair.
            </p>
            <ul className="mt-6 grid gap-2">
              {["Cleaning frequency", "Ideal temperatures", "Firmware updates", "Professional servicing"].map((topic) => (
                <li key={topic} className="flex items-start gap-2 text-sm leading-6 text-ink-600">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/asic-miner-repair-india">Repair services</Button>
              <Button href="/contact-us" variant="secondary">Contact experts</Button>
            </div>
          </div>
          <AsicMinerMaintenanceFaq />
        </div>
      </Section>

      {/* CTA */}
      <Section className="border-t border-slate-200 bg-ink-950 py-14 text-white sm:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Final Thoughts</h2>
          <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
            Maintaining an ASIC miner is not just about preventing failures—it&apos;s about protecting your investment and ensuring consistent
            mining performance.
          </p>
          <p className="mt-4 text-base leading-7 text-white/75">
            At CryptoMineHub, we support miners across India with genuine ASIC miners, crypto mining hardware, maintenance services, repair
            solutions, and expert technical guidance.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/asic-miner-repair-india">Repair services</Button>
            <Button href="/buy-asic-miners" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">Browse ASIC miners</Button>
            <Button href="/contact-us" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">Contact our experts</Button>
          </div>
        </div>
      </Section>
    </>
  );
}
