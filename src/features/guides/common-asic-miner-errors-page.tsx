import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { CommonAsicMinerErrorsFaq } from "@/features/guides/common-asic-miner-errors-faq";
import { GuideBackLink } from "@/features/guides/guide-back-link";
import { GuideDarkBulletGrid, GuideDarkSection } from "@/features/guides/guide-dark-section";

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
        <li key={item} className="flex items-start gap-2 text-sm leading-6 text-ink-600">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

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

function ErrorCard({
  title,
  description,
  causes,
  steps,
}: {
  title: string;
  description?: string;
  causes: readonly string[];
  steps?: readonly string[];
}) {
  return (
    <Card className="p-5 sm:p-6">
      <h3 className="text-base font-semibold text-ink-950 sm:text-lg">{title}</h3>
      {description ? <p className="mt-3 text-sm leading-6 text-ink-600">{description}</p> : null}
      <p className="mt-4 text-sm font-semibold text-ink-800">{steps ? "Possible Causes" : "Common Causes"}</p>
      <CardCheckList items={causes} />
      {steps ? (
        <>
          <p className="mt-4 text-sm font-semibold text-ink-800">Troubleshooting Steps</p>
          <CardCheckList items={steps} />
        </>
      ) : null}
    </Card>
  );
}

const ERROR_CAUSES = [
  "Dust accumulation",
  "High operating temperatures",
  "Poor ventilation",
  "Unstable power supply",
  "Network interruptions",
  "Outdated firmware",
  "Faulty cooling fans",
  "Hash board failure",
  "Power supply unit (PSU) issues",
  "Electrical fluctuations",
] as const;

const WARNING_SIGNS = [
  "Reduced hashrate",
  "Frequent restarts",
  "High chip temperatures",
  "Hardware error messages",
  "Miner disconnecting from the pool",
  "Fan noise or fan failure",
  "Miner showing offline status",
  "Missing hash boards",
  "Increased power consumption",
  "Unstable mining performance",
] as const;

const BASIC_ERRORS = [
  {
    title: "Error 1: ASIC Miner Not Hashing",
    description: "One of the most common issues is when the miner powers on but does not generate hashrate.",
    causes: ["Mining pool configuration error", "Network connectivity issues", "Faulty hash board", "Corrupted firmware", "Power supply instability", "Hardware initialization failure"],
    steps: ["Verify mining pool settings", "Restart the miner", "Check Ethernet connection", "Review system logs", "Update firmware if required", "Confirm all hash boards are detected"],
  },
  {
    title: "Error 2: ASIC Miner Offline",
    description: "If your miner appears offline in your mining dashboard, it cannot communicate with the mining pool.",
    causes: ["Internet outage", "Loose Ethernet cable", "Router problems", "Incorrect IP configuration", "Firewall restrictions", "Firmware issues"],
    steps: ["Restart the router", "Replace the Ethernet cable", "Check IP settings", "Verify mining pool information", "Test network connectivity"],
  },
  {
    title: "Error 3: High Temperature Warning",
    description: "Overheating is one of the most frequent ASIC miner issues.",
    causes: ["Dust buildup", "Blocked airflow", "Faulty cooling fans", "High ambient temperature", "Poor mining room ventilation"],
    steps: ["Clean the miner", "Improve ventilation", "Replace damaged fans", "Reduce room temperature", "Ensure unobstructed airflow"],
  },
  {
    title: "Error 4: Fan Error",
    description: "Cooling fans are critical for maintaining safe operating temperatures.",
    causes: ["Fan not spinning", "Low RPM warning", "Loud grinding noise", "High chip temperature", "Thermal shutdown"],
    steps: ["Inspect fan connections", "Remove dust", "Replace damaged fans", "Check fan speed through the miner interface"],
  },
  {
    title: "Error 5: Hash Board Not Detected",
    description: "A missing hash board is a serious hardware issue that reduces mining performance.",
    causes: ["Loose cable", "Damaged hash board", "Faulty control board", "Overheating", "Power instability"],
    steps: ["Power off the miner", "Inspect all board connections", "Check miner logs", "Test the board if possible", "Contact a repair specialist if the issue persists"],
  },
  {
    title: "Error 6: Low Hashrate",
    description: "A sudden drop in hashrate often indicates an underlying issue.",
    causes: ["Overheating", "Dust accumulation", "Fan failure", "Firmware issues", "Faulty chips", "Power supply instability"],
    steps: ["Perform routine maintenance", "Monitor temperatures daily", "Check cooling fans", "Review firmware and logs", "Inspect PSU stability"],
  },
] as const;

const PREVENTION_TIPS = [
  "Clean miners regularly",
  "Monitor operating temperatures",
  "Use high-quality power supplies",
  "Maintain proper airflow",
  "Keep firmware updated",
  "Inspect fans and cables",
  "Monitor hashrate daily",
  "Review miner logs regularly",
] as const;

const DIAGNOSTICS_ITEMS = [
  "Faulty hash boards",
  "Damaged control boards",
  "Power supply faults",
  "Cooling system issues",
  "Firmware corruption",
  "Component-level failures",
] as const;

const ADVANCED_ERRORS = [
  {
    title: "Error 7: Power Supply (PSU) Failure",
    description: "The Power Supply Unit (PSU) is responsible for delivering stable power to your ASIC miner.",
    causes: ["Miner won't power on", "Random restarts", "Flashing status lights", "Burning smell", "Power supply fan not spinning", "Inconsistent hashrate"],
    steps: ["Check all power connections", "Inspect power cables for damage", "Ensure the PSU matches the miner's power requirements", "Test with a compatible power supply if available", "Keep the PSU clean and well-ventilated"],
  },
  {
    title: "Error 8: Temperature Sensor Error",
    description: "If a temperature sensor stops responding, the miner may automatically reduce performance or shut down.",
    causes: ["Temperature warning messages", "Miner stops hashing", "Abnormal temperature readings", "Frequent thermal shutdowns"],
    steps: ["Restart the miner", "Check cooling fans", "Clean dust from heat sinks", "Update firmware", "Contact a repair technician if the error persists"],
  },
  {
    title: "Error 9: Firmware Error",
    description: "Corrupted or outdated firmware can cause performance issues and hardware instability.",
    causes: ["Boot loop", "Miner freezes", "Missing hash boards", "Low hashrate", "Configuration reset", "Failure to connect to mining pools"],
    steps: ["Back up current settings", "Download firmware from the official manufacturer", "Perform the firmware update carefully", "Reconfigure mining pool settings after installation"],
  },
  {
    title: "Error 10: Control Board Failure",
    description: "The control board manages communication between all major components inside the ASIC miner.",
    causes: ["Miner fails to boot", "Hash boards not detected", "Network connection issues", "Continuous restart loop", "System freezing"],
    steps: ["Check for power surges or physical damage", "Review firmware status", "Inspect for overheating", "Seek professional control board repair"],
  },
  {
    title: "Error 11: Network Connection Issues",
    description: "Even when the hardware is functioning correctly, poor network connectivity can interrupt mining.",
    causes: ["Miner appears offline", "Pool connection errors", "Delayed shares", "Intermittent disconnects", "Reduced mining efficiency"],
    steps: ["Restart your modem or router", "Replace the Ethernet cable", "Verify the mining pool address", "Check firewall settings", "Confirm internet stability"],
  },
  {
    title: "Error 12: Hardware Error Messages",
    description: "Most ASIC miners display hardware errors in their management dashboard.",
    causes: ["Faulty chips", "Hash board issues", "Cooling problems", "Voltage instability", "Temperature abnormalities"],
    steps: ["Review system logs", "Investigate the root cause", "Address warnings before performance declines", "Contact repair services for persistent errors"],
  },
] as const;

const LOG_ENTRIES = [
  "Fan speed",
  "Temperature",
  "Chip detection",
  "Hash board status",
  "Network communication",
  "Power issues",
] as const;

const TROUBLESHOOT_STEPS = [
  { step: "Step 1: Check Power", items: ["Verify PSU operation", "Inspect cables", "Confirm power stability"] },
  { step: "Step 2: Check Network", items: ["Confirm internet connectivity", "Verify mining pool settings", "Inspect Ethernet cables"] },
  { step: "Step 3: Monitor Temperature", items: ["Review chip temperatures", "Check fan operation", "Improve airflow if necessary"] },
  { step: "Step 4: Inspect Hardware", items: ["Confirm all hash boards are detected", "Check internal cable connections", "Inspect for visible damage"] },
  { step: "Step 5: Review Firmware", items: ["Confirm firmware version", "Update if necessary", "Restart the miner"] },
  { step: "Step 6: Review System Logs", items: ["Identify recurring warnings", "Note error codes", "Monitor hardware status"] },
] as const;

const MAINTENANCE_TASKS = [
  "Cleaning dust from fans and heat sinks",
  "Monitoring operating temperatures",
  "Checking PSU performance",
  "Inspecting network connections",
  "Updating firmware when recommended",
  "Reviewing miner logs",
  "Testing cooling performance",
] as const;

const CMH_SERVICES = [
  "ASIC Miner Diagnostics",
  "PSU Testing",
  "Hash Board Repair",
  "Control Board Repair",
  "Cooling Fan Replacement",
  "Firmware Recovery",
  "Performance Testing",
  "Preventive Maintenance",
  "Technical Consultation",
  "Pan-India Repair Support",
] as const;

const HARDWARE_ERRORS = [
  {
    title: "Error 13: Hash Board Failure",
    description: "The hash board contains multiple ASIC chips responsible for performing cryptocurrency mining calculations.",
    causes: ["One or more hash boards are not detected", "Reduced hashrate", "Hardware error messages", "Missing ASIC chips in the dashboard", "Miner repeatedly restarting"],
    steps: ["Restart the miner", "Check all ribbon and power cable connections", "Review the miner's kernel log", "Test each hash board individually if possible", "Contact a professional repair center if the issue continues"],
  },
  {
    title: "Error 14: ASIC Chip Failure",
    description: "If one or more chips fail, the miner may continue operating but with significantly lower performance.",
    causes: ["Reduced hashrate", "Missing chips", "High hardware error rate", "Unstable mining performance", "Temperature imbalance between boards"],
    steps: ["Monitor chip temperatures", "Review kernel logs", "Seek professional chip-level diagnostics"],
  },
  {
    title: "Error 15: ASIC Miner Detects Fewer Chips",
    description: "Sometimes a miner recognizes only part of the installed ASIC chips.",
    causes: ["Faulty chip", "Hash board communication issue", "Damaged ribbon cable", "Firmware corruption", "Control board malfunction"],
    steps: ["Inspect internal cable connections", "Update firmware", "Test the affected board", "Review kernel logs", "Seek professional repair if chips remain undetected"],
  },
  {
    title: "Error 16: Excessive Hardware Errors",
    description: "Hardware errors reduce mining efficiency and may indicate developing component failure.",
    causes: ["Overheating", "Power instability", "Poor cooling", "Faulty ASIC chips", "Dust accumulation", "Worn components"],
    steps: ["Maintain proper airflow", "Clean the miner regularly", "Monitor temperatures", "Replace failing cooling fans", "Use a reliable power supply", "Keep firmware updated"],
  },
  {
    title: "Error 17: ASIC Miner Keeps Restarting",
    description: "Unexpected restart loops are another common issue.",
    causes: ["PSU instability", "Overheating", "Firmware corruption", "Control board issues", "Faulty hash board"],
    steps: ["Check PSU voltage", "Monitor operating temperatures", "Update firmware", "Inspect all cable connections", "Review system logs"],
  },
  {
    title: "Error 18: Loud Fan Noise",
    description: "Excessive or unusual sounds may indicate a problem with cooling fans.",
    causes: ["Worn bearings", "Dust buildup", "Damaged fan blades", "Loose mounting screws", "High operating temperatures"],
    steps: ["Clean the fans", "Tighten loose screws", "Replace worn cooling fans", "Improve room ventilation"],
  },
  {
    title: "Error 19: Burnt Power Connectors",
    description: "Burnt connectors usually indicate excessive current or poor electrical contact.",
    causes: ["Melted connectors", "Burning smell", "Discolored cables", "Random shutdowns", "Power instability"],
    steps: ["Use compatible power supplies", "Replace damaged cables immediately", "Avoid overloaded electrical circuits", "Perform regular electrical inspections"],
  },
  {
    title: "Error 20: Water or Moisture Damage",
    description: "Moisture exposure can permanently damage mining equipment.",
    causes: ["Water leaks", "High humidity", "Condensation", "Flooding"],
    steps: ["Turn off the miner immediately", "Disconnect the power supply", "Do not restart the equipment", "Allow complete drying", "Arrange for professional inspection"],
  },
] as const;

const REPAIR_WHEN = [
  "Cooling fans fail",
  "PSU is faulty",
  "Hash board can be repaired",
  "Control board requires servicing",
  "Firmware becomes corrupted",
  "Cable connections are damaged",
] as const;

const REPLACE_WHEN = [
  "Multiple hash boards fail",
  "Repair costs exceed equipment value",
  "Hardware is obsolete",
  "Power efficiency is significantly lower than newer models",
  "Spare parts are unavailable",
] as const;

const FUTURE_PREVENTION = [
  "Clean dust every few weeks",
  "Monitor chip temperatures daily",
  "Maintain proper airflow",
  "Use surge protection",
  "Install high-quality power supplies",
  "Replace worn cooling fans promptly",
  "Keep firmware updated",
  "Check miner logs regularly",
  "Schedule preventive inspections",
  "Maintain a clean mining environment",
] as const;

const REPAIR_SERVICES = [
  "ASIC Miner Diagnostics",
  "Hash Board Repair",
  "ASIC Chip-Level Repair",
  "Control Board Repair",
  "Power Supply Repair",
  "Cooling Fan Replacement",
  "Firmware Recovery",
  "Thermal Inspection",
  "Performance Testing",
  "Preventive Maintenance",
] as const;

const DAILY_CHECKLIST = [
  "Verify hashrate is stable",
  "Monitor chip temperatures",
  "Check cooling fan speeds",
  "Review mining pool connectivity",
  "Inspect for hardware error messages",
  "Monitor electricity consumption",
  "Listen for unusual noises",
  "Confirm proper airflow around the miner",
] as const;

const MONTHLY_CHECKLIST = [
  "Clean dust from fans and heat sinks",
  "Inspect the PSU and power cables",
  "Check Ethernet and network connections",
  "Update firmware if required",
  "Review kernel logs for recurring errors",
  "Tighten loose connectors",
  "Inspect cooling performance",
  "Check room ventilation and ambient temperature",
  "Test fan operation",
  "Monitor overall mining efficiency",
] as const;

const CMH_PRODUCTS = [
  "New ASIC Miners",
  "Used ASIC Miners",
  "Bitcoin Mining Machines",
  "Crypto Mining Hardware",
  "ASIC Miner Repair Services",
  "Hash Board Repair",
  "Control Board Repair",
  "Power Supply Repair",
  "Cooling Fan Replacement",
  "Mining Accessories",
  "Technical Consultation",
  "Pan-India Delivery",
] as const;

export function CommonAsicMinerErrorsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-ink-950">
        <div className="absolute inset-0">
          <Image
            src="/images/site/hero.png"
            alt="Technician troubleshooting common ASIC miner errors, repairing hash boards, checking Bitcoin mining machine hardware, and diagnosing crypto mining equipment"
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
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-300">Troubleshooting guide</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Common ASIC Miner Errors: Complete Troubleshooting Guide for Bitcoin Mining Machines
              </h1>
              <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
                Learn how to identify, troubleshoot, and fix the most common ASIC miner errors, including hash board failures,
                overheating, PSU problems, fan errors, and network issues.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="#troubleshooting-process">Troubleshooting steps</Button>
                <Button href="/asic-miner-repair-india" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
                  Repair services
                </Button>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
              <Image
                src="/images/site/hero.png"
                alt="Technician troubleshooting common ASIC miner errors, repairing hash boards, checking Bitcoin mining machine hardware, and diagnosing crypto mining equipment"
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
            An ASIC miner is designed to operate continuously, often running 24/7 to maximize cryptocurrency mining profits. However, even
            high-quality mining hardware can experience technical issues over time due to prolonged usage, environmental conditions, improper
            maintenance, or hardware wear.
          </p>
          <p>
            Whether you&apos;re using a Bitcoin mining machine at home or managing a commercial mining farm, understanding common ASIC miner
            errors can help reduce downtime, improve mining efficiency, and prevent costly repairs. Many mining problems start with simple
            warning signs, such as reduced hashrate, overheating, or intermittent network connectivity.
          </p>
          <p>
            At CryptoMineHub, powered by Rana Global Traders, we provide genuine ASIC miners, professional{" "}
            <Link href="/asic-miner-repair-india" className="font-semibold text-brand-600 hover:text-brand-700">
              ASIC miner repair services
            </Link>
            , mining hardware, and technical support across India. This guide explains the most common mining errors, their causes, and
            practical troubleshooting steps.
          </p>
        </div>
      </Section>

      {/* Why errors occur */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Root causes</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Why Do ASIC Miner Errors Occur?</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          ASIC miners operate under continuous heavy workloads, making them susceptible to both hardware and software issues. Common causes
          include:
        </p>
        <BenefitGrid items={ERROR_CAUSES} />
        <p className="mt-6 max-w-4xl text-base leading-7 text-ink-600">
          Most mining errors can be prevented through regular{" "}
          <Link href="/guides/asic-miner-maintenance" className="font-semibold text-brand-600 hover:text-brand-700">
            ASIC miner maintenance
          </Link>{" "}
          and proper operating conditions.
        </p>
      </Section>

      {/* Warning signs */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Early warning</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Signs Your ASIC Miner Has a Problem</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          Watch for these warning signs. If any of these symptoms appear, inspect the miner immediately to avoid further damage.
        </p>
        <BenefitGrid items={WARNING_SIGNS} />
      </Section>

      {/* Errors 1-6 */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Common errors</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Basic ASIC Miner Errors &amp; Solutions</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          These are the most frequently encountered issues affecting Bitcoin mining machines.
        </p>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {BASIC_ERRORS.map((error) => (
            <ErrorCard key={error.title} {...error} />
          ))}
        </div>
      </Section>

      {/* Prevention + diagnostics */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-10 lg:gap-14">
          <div>
            <h2 className="text-xl font-semibold text-ink-950 sm:text-2xl">Preventing ASIC Miner Errors</h2>
            <p className="mt-3 max-w-4xl text-sm leading-6 text-ink-600 sm:text-base">
              Many mining issues can be avoided with a proactive maintenance routine. Best practices include:
            </p>
            <BenefitGrid items={PREVENTION_TIPS} />
          </div>

          <Card className="p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <AlertTriangle className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-semibold text-ink-950">Why Professional Diagnostics Matter</h3>
            </div>
            <p className="mt-4 text-sm leading-6 text-ink-600 sm:text-base">
              Some ASIC miner errors cannot be resolved through basic troubleshooting alone. Professional diagnostics can identify:
            </p>
            <BenefitGrid items={DIAGNOSTICS_ITEMS} />
            <p className="mt-4 text-sm leading-6 text-ink-600 sm:text-base">
              At CryptoMineHub, our technicians use specialized tools to accurately diagnose and repair ASIC miners, helping restore mining
              performance quickly.
            </p>
          </Card>
        </div>
      </Section>

      {/* Errors 7-12 */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Advanced errors</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Advanced ASIC Miner Errors &amp; Error Codes</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          Errors related to the power supply, control board, firmware, or temperature sensors can significantly affect mining performance if
          not addressed promptly. See our{" "}
          <Link href="/guides/mining-power-supply-guide" className="font-semibold text-brand-600 hover:text-brand-700">
            mining power supply guide
          </Link>{" "}
          for PSU selection and troubleshooting tips.
        </p>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {ADVANCED_ERRORS.map((error) => (
            <ErrorCard key={error.title} {...error} />
          ))}
        </div>
      </Section>

      {/* Error logs */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Diagnostics</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Understanding ASIC Miner Error Logs</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          Your miner&apos;s system logs provide valuable information about hardware health. Common log entries may relate to:
        </p>
        <BenefitGrid items={LOG_ENTRIES} />
        <p className="mt-6 max-w-4xl text-base leading-7 text-ink-600">
          Reviewing logs regularly helps identify developing problems before they become major failures.
        </p>
      </Section>

      {/* Troubleshooting process */}
      <div id="troubleshooting-process">
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Step by step</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Step-by-Step ASIC Miner Troubleshooting Process</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          If your miner experiences an error, follow this structured sequence to resolve many common problems without unnecessary downtime.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TROUBLESHOOT_STEPS.map((item) => (
            <Card key={item.step} className="p-5 sm:p-6">
              <h3 className="text-base font-semibold text-ink-950">{item.step}</h3>
              <CardCheckList items={item.items} />
            </Card>
          ))}
        </div>
      </Section>
      </div>

      {/* Maintenance + CMH support */}
      <GuideDarkSection className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-10 lg:gap-14">
          <div>
            <h2 className="text-xl font-semibold text-white sm:text-2xl">Preventive Maintenance Reduces Errors</h2>
            <p className="mt-3 max-w-4xl text-sm leading-6 text-white/75 sm:text-base">
              Many ASIC miner errors are preventable through routine maintenance. Regular maintenance should include:
            </p>
            <GuideDarkBulletGrid items={MAINTENANCE_TASKS} />
          </div>

          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-brand-400">
                <Wrench className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-semibold text-white">CryptoMineHub Technical Support</h3>
            </div>
            <p className="mt-4 text-sm leading-6 text-white/75 sm:text-base">
              At CryptoMineHub, we understand how costly unexpected downtime can be for cryptocurrency miners. Our experienced technicians
              provide professional support for diagnosing and repairing a wide range of ASIC miner issues.
            </p>
            <GuideDarkBulletGrid items={CMH_SERVICES} />
            <div className="mt-6">
              <Button href="/asic-miner-repair-india">Book repair service</Button>
            </div>
          </div>
        </div>
      </GuideDarkSection>

      {/* Errors 13-20 */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Hardware failures</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Hash Board Errors, Chip Failures &amp; Hardware Issues</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          Components such as hash boards, ASIC chips, cooling fans, and power connectors can develop faults over time due to continuous
          operation, high temperatures, or electrical fluctuations.
        </p>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {HARDWARE_ERRORS.map((error) => (
            <ErrorCard key={error.title} {...error} />
          ))}
        </div>
      </Section>

      {/* Repair or replace */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Decision guide</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Repair or Replace Your ASIC Miner?</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          Not every fault requires a new mining machine. At CryptoMineHub, we help customers determine whether repair or replacement offers the
          best long-term value.
        </p>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Repair When</h3>
            <CardCheckList items={REPAIR_WHEN} />
          </Card>
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Replace When</h3>
            <CardCheckList items={REPLACE_WHEN} />
          </Card>
        </div>
      </Section>

      {/* Future prevention + repair services */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-10 lg:gap-14">
          <div>
            <h2 className="text-xl font-semibold text-ink-950 sm:text-2xl">Tips to Prevent Future ASIC Miner Errors</h2>
            <p className="mt-3 max-w-4xl text-sm leading-6 text-ink-600 sm:text-base">
              Preventive maintenance is the best way to reduce hardware failures. Follow these best practices and refer to our{" "}
              <Link href="/guides/asic-miner-cooling-guide" className="font-semibold text-brand-600 hover:text-brand-700">
                ASIC miner cooling guide
              </Link>{" "}
              and{" "}
              <Link href="/guides/mining-room-ventilation" className="font-semibold text-brand-600 hover:text-brand-700">
                mining room ventilation guide
              </Link>{" "}
              for cooling setup advice.
            </p>
            <BenefitGrid items={FUTURE_PREVENTION} />
          </div>

          <Card className="p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <Wrench className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-semibold text-ink-950">Professional ASIC Miner Repair Services by CryptoMineHub</h3>
            </div>
            <p className="mt-4 text-sm leading-6 text-ink-600 sm:text-base">
              When troubleshooting doesn&apos;t solve the problem, professional repair is the safest option. Our repair services include:
            </p>
            <BenefitGrid items={REPAIR_SERVICES} />
          </Card>
        </div>
      </Section>

      {/* Checklists */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Daily ASIC Miner Health Checklist</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">
              Monitoring your miner daily helps detect issues before they become major failures.
            </p>
            <CardCheckList items={DAILY_CHECKLIST} />
          </Card>
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Monthly Preventive Maintenance Checklist</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">
              To improve long-term reliability, complete the following maintenance tasks every month.
            </p>
            <CardCheckList items={MONTHLY_CHECKLIST} />
          </Card>
        </div>
      </Section>

      {/* Why choose */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Why us</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Why Choose CryptoMineHub?</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              CryptoMineHub is committed to providing reliable cryptocurrency mining solutions for customers across India. Powered by Rana
              Global Traders, we bring over three years of cryptocurrency mining industry experience. Since February 2025, we have been
              actively involved in the buying, selling, and repair of ASIC miners across India.
            </p>
            <p className="mt-4 text-base leading-7 text-ink-600">
              We focus on helping miners reduce downtime, improve efficiency, and maximize return on investment through genuine products and
              expert technical support. Our repair and support services include:
            </p>
            <BulletGrid items={REPAIR_SERVICES} />
          </div>
          <Card className="p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-semibold text-ink-950">Our Products &amp; Services</h3>
            </div>
            <CardCheckList items={CMH_PRODUCTS} />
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
              Find answers to common questions about ASIC miner errors, hash board failures, overheating, restart loops, and when to seek
              professional repair.
            </p>
            <ul className="mt-6 grid gap-2">
              {["Not hashing", "Restart loops", "Hash board errors", "Repair timing"].map((topic) => (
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
          <CommonAsicMinerErrorsFaq />
        </div>
      </Section>

      {/* CTA */}
      <Section className="border-t border-slate-200 bg-ink-950 py-14 text-white sm:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Final Thoughts</h2>
          <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
            Every cryptocurrency miner will eventually encounter hardware or software issues. The difference between a minor inconvenience and
            a costly breakdown often comes down to how quickly the problem is identified and resolved.
          </p>
          <p className="mt-4 text-base leading-7 text-white/75">
            By understanding common ASIC miner errors, monitoring your equipment regularly, maintaining proper cooling, and performing
            preventive maintenance, you can significantly reduce downtime and extend the life of your mining hardware.
          </p>
          <p className="mt-4 text-base leading-7 text-white/75">
            At CryptoMineHub, we&apos;re dedicated to supporting miners across India with genuine ASIC miners, Bitcoin mining machines, crypto
            mining hardware, and trusted ASIC miner repair services.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/asic-miner-repair-india">Get repair help</Button>
            <Button href="/contact-us" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
              Talk to our team
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
