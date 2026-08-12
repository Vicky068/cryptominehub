import Image from "next/image";
import {
  CheckCircle2,
  ShieldCheck,
  Volume2,
  Wind,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { MiningRoomVentilationFaq } from "@/features/guides/mining-room-ventilation-faq";
import { GuideBackLink } from "@/features/guides/guide-back-link";
import { GuideDarkBulletGrid, GuideDarkSection, guideDarkSecondaryButtonClass } from "@/features/guides/guide-dark-section";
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

function AvoidBulletGrid({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-sm leading-6 text-ink-600 sm:text-base">
          <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function AirflowRowDiagram({
  title,
  intakeLabel,
  exhaustLabel,
  miners,
  caption,
}: {
  title: string;
  intakeLabel: string;
  exhaustLabel: string;
  miners: readonly string[];
  caption?: string;
}) {
  const columnClass =
    miners.length === 5
      ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
      : miners.length === 3
        ? "grid-cols-1 sm:grid-cols-3"
        : "grid-cols-2";

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
      <p className="text-center text-xs font-bold uppercase tracking-wider text-brand-600">{title}</p>
      <div className="mx-auto mt-4 flex max-w-lg flex-col gap-2">
        <div className="rounded-lg border border-brand-200 bg-brand-50 px-4 py-2.5 text-center text-sm font-semibold text-brand-800">
          {intakeLabel}
        </div>
        <div className={`grid gap-2 ${columnClass}`} aria-hidden="true">
          {miners.map((miner, index) => (
            <div key={`${miner}-${index}-arrow-in`} className="text-center text-sm text-brand-600">
              ↓
            </div>
          ))}
        </div>
        <div className={`grid gap-2 ${columnClass}`}>
          {miners.map((miner, index) => (
            <div
              key={`${miner}-${index}`}
              className="rounded-lg border border-slate-200 bg-white px-2 py-2.5 text-center text-xs font-medium text-ink-700 sm:px-3 sm:text-sm"
            >
              {miner}
            </div>
          ))}
        </div>
        <div className={`grid gap-2 ${columnClass}`} aria-hidden="true">
          {miners.map((miner, index) => (
            <div key={`${miner}-${index}-arrow-out`} className="text-center text-sm text-rose-500">
              ↓
            </div>
          ))}
        </div>
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-2.5 text-center text-sm font-semibold text-rose-800">
          {exhaustLabel}
        </div>
      </div>
      {caption ? <p className="mt-4 text-center text-sm leading-6 text-ink-600">{caption}</p> : null}
    </div>
  );
}

function AirflowDiagram() {
  return (
    <AirflowRowDiagram
      title="Correct airflow layout"
      intakeLabel="Fresh Air Intake"
      exhaustLabel="Hot Air Exhaust"
      miners={["ASIC Miner 1", "ASIC Miner 2", "ASIC Miner 3"]}
      caption="This design ensures each miner receives cool intake air while hot air is removed efficiently."
    />
  );
}

function MultiMinerAirflowDiagram() {
  return (
    <AirflowRowDiagram
      title="Multi-miner row layout"
      intakeLabel="Fresh Air"
      exhaustLabel="Hot Air Exhaust"
      miners={["ASIC Miner", "ASIC Miner", "ASIC Miner", "ASIC Miner", "ASIC Miner"]}
    />
  );
}

const MULTI_MINER_BENEFITS = [
  "Uniform cooling",
  "Better airflow",
  "Easier maintenance",
  "Lower room temperatures",
  "Improved efficiency",
] as const;

const VENTILATION_BENEFITS = [
  "Maintain consistent hashrate",
  "Improve cooling efficiency",
  "Lower hardware temperatures",
  "Reduce fan stress",
  "Increase equipment lifespan",
  "Improve mining profitability",
  "Reduce maintenance costs",
] as const;

const HEAT_EFFECTS = [
  "Reduce hashrate (thermal throttling)",
  "Display temperature warnings",
  "Restart unexpectedly",
  "Shut down automatically",
  "Damage hash boards",
  "Shorten component lifespan",
] as const;

const AIRFLOW_STEPS = [
  "Cool air enters through the intake fans.",
  "Air passes over the hash boards and chips.",
  "Heat is absorbed from internal components.",
  "Hot air exits through the rear exhaust fans.",
] as const;

const VENTILATION_MISTAKES = [
  { title: "Poor Airflow", description: "Blocking intake or exhaust vents restricts airflow and traps heat around the miner." },
  { title: "Closed Rooms", description: "Running ASIC miners inside a closed room without ventilation causes temperatures to rise rapidly." },
  { title: "Placing Miners Too Close Together", description: "Machines positioned too closely can blow hot exhaust air directly into adjacent miners, reducing cooling efficiency." },
  { title: "Ignoring Dust", description: "Dust blocks fans, air filters, and heat sinks, reducing airflow and increasing operating temperatures." },
  { title: "Mixing Intake and Exhaust Air", description: "Fresh intake air should never mix with hot exhaust air. Proper airflow direction is essential for efficient cooling." },
] as const;

const SETUP_TYPES = [
  {
    title: "Home Mining Setup",
    items: ["1–5 ASIC miners", "Natural ventilation", "Exhaust fan", "Window airflow", "Optional air conditioning"],
    note: "Home miners should prioritize simple airflow and regular maintenance.",
  },
  {
    title: "Small Mining Farm",
    items: ["Multiple ASIC miners", "Dedicated exhaust system", "Intake ventilation", "Industrial fans", "Temperature monitoring"],
    note: "Planning airflow becomes more important as more machines are added.",
  },
  {
    title: "Large Mining Farm",
    items: ["High-capacity exhaust systems", "Controlled intake airflow", "Industrial ventilation", "Climate control", "Automated monitoring", "Airflow zoning"],
    note: "Proper ventilation is critical to maintaining stable performance across dozens or hundreds of mining machines.",
  },
] as const;

const PROFITABILITY_BENEFITS = [
  "Stable ASIC miner temperatures",
  "Better cooling efficiency",
  "Reduced electricity waste",
  "Lower maintenance costs",
  "Longer hardware lifespan",
  "Consistent mining performance",
  "Improved return on investment (ROI)",
] as const;

const IDEAL_ROOM_TRAITS = [
  "Good natural ventilation",
  "Adequate ceiling height",
  "Easy access to electricity",
  "Low dust levels",
  "Minimal humidity",
  "Enough space for future expansion",
] as const;

const AVOID_LOCATIONS = [
  "Small enclosed rooms",
  "Areas with direct sunlight",
  "Damp basements",
  "Poorly ventilated storage spaces",
  "Rooms with restricted airflow",
] as const;

const INTAKE_SYSTEMS = [
  "Open ventilation grills",
  "Fresh air ducts",
  "Large intake vents",
  "Filtered air systems",
  "Controlled intake fans",
] as const;

const EXHAUST_SOLUTIONS = [
  { title: "Industrial Exhaust Fans", description: "Ideal for medium mining farms, large mining farms, and high-temperature environments." },
  { title: "Exhaust Ducting", description: "Directing hot air outdoors prevents it from recirculating inside the room. Flexible aluminum ducts and insulated duct systems work well." },
  { title: "Roof Exhaust Systems", description: "Commercial mining farms often use roof-mounted exhaust fans to remove large volumes of hot air continuously." },
] as const;

const VENTILATION_EQUIPMENT = [
  "Industrial Exhaust Fans",
  "Intake Fans",
  "Air Ducts",
  "Air Filters",
  "Temperature Sensors",
  "Digital Thermometers",
  "Humidity Monitors",
  "Cable Management Systems",
  "Dust Filters",
  "Ventilation Grills",
] as const;

const DESIGN_MISTAKES = [
  "Installing too few exhaust fans.",
  "Blocking air intake vents.",
  "Allowing hot exhaust air to recirculate.",
  "Ignoring dust accumulation.",
  "Overcrowding mining equipment.",
  "Using undersized ventilation systems.",
  "Failing to monitor room temperature.",
  "Neglecting regular maintenance.",
] as const;

const MONITOR_FACTORS = [
  "Room Temperature",
  "Airflow",
  "Humidity",
  "Dust Levels",
  "Fan Performance",
  "Exhaust Efficiency",
] as const;

const DUST_LOCATIONS = [
  "Cooling Fans",
  "Heat Sinks",
  "Hash Boards",
  "Air Filters",
  "Power Supplies",
] as const;

const DUST_TIPS = [
  "Install dust filters on intake vents.",
  "Vacuum the room regularly.",
  "Keep doors and windows closed when possible.",
  "Store mining equipment away from construction dust.",
  "Clean fans and heat sinks using compressed air.",
  "Remove dust before it blocks airflow.",
] as const;

const NOISE_TIPS = [
  "Install acoustic insulation on walls.",
  "Use insulated ventilation ducts.",
  "Create a dedicated mining room.",
  "Keep cooling fans clean.",
  "Replace worn or damaged fans.",
  "Position miners away from living or office spaces.",
] as const;

const SAFETY_TIPS = [
  "Use quality electrical wiring.",
  "Install circuit breakers.",
  "Avoid overloaded power outlets.",
  "Keep flammable materials away from miners.",
  "Install smoke detectors.",
  "Use surge protectors.",
  "Maintain adequate spacing between miners.",
  "Ensure proper grounding.",
] as const;

const UPGRADE_SIGNS = [
  "Rising room temperatures",
  "Constantly high fan speeds",
  "Frequent overheating warnings",
  "Reduced hashrate",
  "Additional ASIC miners being installed",
  "Higher electricity consumption",
  "Poor airflow in certain areas",
] as const;

const CMH_SERVICES = [
  "ASIC Miner Consultation",
  "Mining Room Planning",
  "ASIC Miner Repair Services",
  "Crypto Mining Hardware",
  "Mining Accessories",
  "Cooling Components",
  "Technical Diagnostics",
  "Pan-India Delivery",
] as const;

const WHY_CHOOSE = [
  "New ASIC Miners",
  "Used ASIC Miners",
  "Bitcoin Mining Machines",
  "Crypto Mining Hardware",
  "Mining Accessories & Spare Parts",
  "ASIC Miner Repair Services",
  "Mining Setup Consultation",
  "Pan-India Delivery",
  "Technical Support",
] as const;

export function MiningRoomVentilationPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-ink-950">
        <div className="absolute inset-0">
          <Image
            src="/images/site/hero.png"
            alt="Mining room ventilation setup with ASIC miners, exhaust fans, air ducts, cooling airflow, and Bitcoin mining machines in a professional mining farm"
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
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-300">Ventilation guide</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Mining Room Ventilation: How to Build an Efficient Cooling System for ASIC Miners
              </h1>
              <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
                Learn how proper mining room ventilation improves ASIC miner performance, prevents overheating, reduces electricity waste,
                and extends the life of your Bitcoin mining machines.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="#design-ventilation">Design your system</Button>
                <Button href="/mining/farm-planning" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
                  Farm planning
                </Button>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
              <Image
                src="/images/site/hero.png"
                alt="Mining room ventilation setup with ASIC miners, exhaust fans, air ducts, cooling airflow, and Bitcoin mining machines in a professional mining farm"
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
            One of the most overlooked aspects of cryptocurrency mining is mining room ventilation. While many miners invest in powerful
            ASIC miners and Bitcoin mining machines, they often underestimate the importance of proper airflow and heat management.
          </p>
          <p>
            ASIC miners generate a large amount of heat because they operate continuously, processing trillions of calculations every second.
            Without an effective ventilation system, heat accumulates inside the mining room, causing higher operating temperatures, reduced
            efficiency, hardware stress, and even unexpected shutdowns.
          </p>
          <p>
            At CryptoMineHub, powered by Rana Global Traders, we have over three years of experience in cryptocurrency mining and have been
            actively involved in the buying, selling, and repair of ASIC miners since February 2025. This guide explains how to design an
            efficient mining room, improve airflow, and protect your mining investment.
          </p>
        </div>
      </Section>

      {/* Why ventilation */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Why it matters</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Why Mining Room Ventilation Is Important</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Every ASIC miner converts electrical energy into computational power, and nearly all of that energy eventually becomes heat.
              If the hot air remains trapped inside the room, room temperature increases, cooling fans work harder, electricity consumption
              rises, hashrate may decrease, hardware lifespan is reduced, and repair costs increase.
            </p>
            <p className="mt-4 font-semibold text-ink-950">Good ventilation helps:</p>
            <BulletGrid items={VENTILATION_BENEFITS} />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 shadow-card">
            <Image src="/images/site/hero.png" alt="Mining room ventilation for ASIC miners and Bitcoin mining machines" fill className="object-cover" sizes="50vw" />
          </div>
        </div>
      </Section>

      {/* Heat effects */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink-950">How Heat Affects ASIC Miners</h2>
            <p className="mt-3 text-sm leading-6 text-ink-600">
              Heat is one of the biggest enemies of mining hardware. As the room temperature rises, your Bitcoin mining machine must work
              harder to keep internal components cool. Cooling fans increase speed, consuming more power and creating additional noise.
            </p>
            <p className="mt-4 text-sm font-semibold text-ink-950">If temperatures continue to rise, the miner may:</p>
            <BulletGrid items={HEAT_EFFECTS} />
          </Card>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Airflow basics</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Understanding Airflow in a Mining Room</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              An effective ventilation system is based on one simple principle: <strong>Cool air enters → Hot air exits</strong>. Each ASIC
              miner is designed with a front-to-back airflow system.
            </p>
            <ol className="mt-4 grid gap-3">
              {AIRFLOW_STEPS.map((step, index) => (
                <li key={step} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm leading-6 text-ink-600">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-50 text-sm font-bold text-brand-600">{index + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Never allow hot exhaust air to circulate back into another miner.
            </p>
          </div>
        </div>
      </Section>

      {/* Mistakes */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14" eyebrow="Avoid these" title="Common Ventilation Mistakes">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {VENTILATION_MISTAKES.map((mistake) => (
            <Card key={mistake.title} className="p-5 sm:p-6">
              <h3 className="font-semibold text-ink-950">{mistake.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-600">{mistake.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Setup types */}
      <Section className="py-10 sm:py-12 lg:py-14" eyebrow="By operation size" title="Home Mining Room vs Commercial Mining Farm">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SETUP_TYPES.map((setup) => (
            <Card key={setup.title} className="p-6 sm:p-8">
              <h3 className="text-lg font-semibold text-ink-950">{setup.title}</h3>
              <BulletGrid items={setup.items} />
              <p className="mt-4 text-sm leading-6 text-ink-600">{setup.note}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Benefits */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Returns</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Benefits of Proper Mining Room Ventilation</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          A well-designed ventilation system provides several long-term benefits. Good ventilation is one of the most cost-effective upgrades
          you can make to any mining setup.
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PROFITABILITY_BENEFITS.map((benefit) => (
            <div key={benefit} className="flex items-start gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-ink-700">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
              <span>{benefit}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Design system + location */}
      <div id="design-ventilation">
        <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">System design</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">How to Design the Perfect Mining Room Ventilation System</h2>
          <p className="mt-4 text-base leading-7 text-ink-600">
            Every successful mining room follows one simple airflow principle: <strong>Fresh Cool Air In → Hot Air Out</strong>. Your
            ventilation system should supply fresh air continuously, remove hot air immediately, prevent heat from circulating back, and
            maintain a consistent operating temperature.
          </p>

          <div className="mt-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Room setup</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
              Choosing the Right Location for Your Mining Room
            </h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              The location of your mining room plays a major role in cooling efficiency.
            </p>
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <Card className="h-full p-6 sm:p-8">
                <h3 className="text-lg font-semibold text-ink-950">An ideal mining room should have:</h3>
                <BulletGrid items={IDEAL_ROOM_TRAITS} />
              </Card>
              <Card className="h-full p-6 sm:p-8">
                <h3 className="text-lg font-semibold text-ink-950">Avoid placing mining equipment in:</h3>
                <AvoidBulletGrid items={AVOID_LOCATIONS} />
              </Card>
            </div>
            <p className="mt-6 text-base leading-7 text-ink-600">
              Choosing the right location reduces cooling costs and improves overall mining efficiency.
            </p>
          </div>
        </Section>
      </div>

      {/* Airflow direction */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Airflow planning</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Planning Airflow Direction</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              One of the biggest mistakes miners make is allowing hot exhaust air to circulate back into their ASIC miners. The airflow
              should always move in a single direction.
            </p>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Avoid positioning miners so that the exhaust from one machine blows directly into another.
            </p>
          </div>
          <AirflowDiagram />
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:items-start">
          <div>
            <h3 className="text-xl font-semibold text-ink-950">Airflow Layout for Multiple ASIC Miners</h3>
            <p className="mt-4 text-base leading-7 text-ink-600">
              As your mining operation grows, airflow planning becomes increasingly important. Instead of randomly placing miners around
              the room, organize them into rows.
            </p>
            <p className="mt-4 font-semibold text-ink-950">Benefits include:</p>
            <BulletGrid items={MULTI_MINER_BENEFITS} />
          </div>
          <MultiMinerAirflowDiagram />
        </div>
      </Section>

      {/* Intake + exhaust */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600"><Wind className="h-5 w-5" /></span>
              <h2 className="text-xl font-semibold text-ink-950">Intake Ventilation</h2>
            </div>
            <p className="mt-4 text-sm leading-6 text-ink-600">Good intake systems include:</p>
            <BulletGrid items={INTAKE_SYSTEMS} />
            <p className="mt-4 text-sm leading-6 text-ink-600">
              The intake opening should be positioned opposite the exhaust system whenever possible to create consistent airflow across the room.
            </p>
          </Card>
          <div className="grid gap-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Heat removal</p>
            <h2 className="text-2xl font-semibold tracking-tight text-ink-950">Exhaust Ventilation</h2>
            {EXHAUST_SOLUTIONS.map((solution) => (
              <Card key={solution.title} className="p-5 sm:p-6">
                <h3 className="font-semibold text-ink-950">{solution.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-600">{solution.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* AC vs ventilation + equipment */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink-950">Air Cooling vs Air Conditioning</h2>
            <p className="mt-3 text-sm font-semibold text-ink-950">Air Cooling</p>
            <p className="mt-2 text-sm leading-6 text-ink-600">Lower operating costs, easy installation, suitable for most home miners. Best for small mining rooms and cooler climates.</p>
            <p className="mt-4 text-sm font-semibold text-ink-950">Air Conditioning</p>
            <p className="mt-2 text-sm leading-6 text-ink-600">Stable room temperatures and better cooling during summer, but higher electricity costs and installation expenses. Most beneficial in hot climates or large farms.</p>
          </Card>
          <Card className="p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink-950">Essential Ventilation Equipment</h2>
            <p className="mt-3 text-sm leading-6 text-ink-600">A reliable mining room should include:</p>
            <BulletGrid items={VENTILATION_EQUIPMENT} />
          </Card>
        </div>
        <Card className="mt-8 p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-ink-950">Common Ventilation Mistakes to Avoid</h2>
          <BulletGrid items={DESIGN_MISTAKES} />
        </Card>
      </Section>

      {/* Temperature, humidity, dust */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Environment control</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Temperature, Humidity, Dust Control &amp; Mining Room Maintenance</h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-ink-600">
          To maximize the lifespan of your ASIC miners and maintain consistent hashrates, monitor room conditions, control humidity, reduce
          dust, and perform regular maintenance.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">What Is the Ideal Mining Room Temperature?</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">Monitor these important factors:</p>
            <BulletGrid items={MONITOR_FACTORS} />
          </Card>
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Managing Humidity in a Mining Room</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">High humidity can cause corrosion and short circuits. Very low humidity increases static electricity risk. Monitor humidity, keep the room dry, and use a dehumidifier if needed.</p>
          </Card>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink-950">Dust: The Silent Enemy of ASIC Miners</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600">Dust accumulates on:</p>
            <BulletGrid items={DUST_LOCATIONS} />
            <p className="mt-4 text-sm font-semibold text-ink-950">How to reduce dust:</p>
            <BulletGrid items={DUST_TIPS} />
          </Card>
          <Card className="p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600"><Volume2 className="h-5 w-5" /></span>
              <h3 className="text-lg font-semibold text-ink-950">Noise Reduction for Mining Rooms</h3>
            </div>
            <BulletGrid items={NOISE_TIPS} />
            <p className="mt-4 text-sm leading-6 text-ink-600">
              Important: Never restrict airflow simply to reduce noise. Proper ventilation should always take priority.
            </p>
            <div className="mt-6">
              <Button href="/cooling-noise" variant="secondary">Cooling &amp; noise guide</Button>
            </div>
          </Card>
        </div>
      </Section>

      {/* Maintenance checklist */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14" eyebrow="Upkeep" title="Preventive Maintenance Checklist">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { period: "Daily", items: ["Monitor room temperature", "Check miner hashrate", "Inspect fan operation", "Review system alerts"] },
            { period: "Weekly", items: ["Inspect intake and exhaust vents", "Remove visible dust", "Check airflow around each miner", "Verify electrical connections"] },
            { period: "Monthly", items: ["Clean cooling fans thoroughly", "Inspect heat sinks", "Test fan performance", "Check ventilation ducts", "Review firmware updates", "Inspect air filters"] },
            { period: "Every 3–6 Months", items: ["Deep clean the mining room", "Inspect electrical wiring", "Check exhaust fans", "Replace damaged air filters", "Schedule professional servicing if required"] },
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
            </Card>
          ))}
        </div>
      </Section>

      {/* Safety + upgrade */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600"><ShieldCheck className="h-5 w-5" /></span>
              <h2 className="text-xl font-semibold text-ink-950">Mining Room Safety Tips</h2>
            </div>
            <BulletGrid items={SAFETY_TIPS} />
          </Card>
          <Card className="p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink-950">When Should You Upgrade Your Ventilation System?</h2>
            <p className="mt-3 text-sm leading-6 text-ink-600">Signs that it&apos;s time to upgrade include:</p>
            <BulletGrid items={UPGRADE_SIGNS} />
          </Card>
        </div>
      </Section>

      {/* CMH support */}
      <GuideDarkSection className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-400">Expert support</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">Professional Support from CryptoMineHub</h2>
            <p className="mt-4 text-base leading-7 text-white/75">Our services include:</p>
            <GuideDarkBulletGrid items={CMH_SERVICES} />
            <p className="mt-4 text-base leading-7 text-white/75">
              Whether you&apos;re setting up your first Bitcoin mining room or expanding a commercial mining farm, our team can help you
              choose the right equipment and optimize your mining environment.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/mining/farm-planning">Mining room planning</Button>
              <Button href="/contact-us" variant="secondary" className={guideDarkSecondaryButtonClass}>Get consultation</Button>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 lg:aspect-auto lg:min-h-[20rem]">
            <Image src={ABOUT_IMAGES.repair} alt="Mining room ventilation planning and ASIC miner support by CryptoMineHub" fill className="object-cover" sizes="50vw" />
          </div>
        </div>
      </GuideDarkSection>

      {/* FAQ */}
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">FAQ</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Frequently Asked Questions</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Find answers to common questions about mining room ventilation, airflow design, heat management, and when to upgrade your cooling system.
            </p>
            <ul className="mt-6 grid gap-2">
              {["Designing airflow direction", "Intake vs exhaust systems", "Room temperature control", "When to upgrade ventilation"].map((topic) => (
                <li key={topic} className="flex items-start gap-2 text-sm leading-6 text-ink-600">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/contact-us">Contact our experts</Button>
              <Button href="/guides/asic-miner-cooling-guide" variant="secondary">Cooling guide</Button>
            </div>
          </div>
          <MiningRoomVentilationFaq />
        </div>
      </Section>

      {/* Resources */}
      <Section className="border-y border-slate-100 bg-slate-50/70 py-10 sm:py-12 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Why us</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Why Choose CryptoMineHub?</h2>
        <p className="mt-4 text-base leading-7 text-ink-600">
          At CryptoMineHub, we combine technical expertise with genuine mining equipment to support cryptocurrency miners across India.
        </p>
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE.map((item) => (
              <div key={item} className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-base leading-6 text-ink-700">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section className="border-t border-slate-200 bg-ink-950 py-14 text-white sm:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Final Thoughts</h2>
          <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
            A reliable mining room ventilation system is essential for keeping your ASIC miners operating efficiently and extending the
            lifespan of your Bitcoin mining machines.
          </p>
          <p className="mt-4 text-base leading-7 text-white/75">
            At CryptoMineHub, we&apos;re committed to helping miners across India succeed by providing genuine mining hardware, expert
            guidance, repair services, and educational resources.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/buy-asic-miners">Browse ASIC miners</Button>
            <Button href="/mining/farm-planning" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">Farm planning</Button>
            <Button href="/contact-us" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">Contact our experts</Button>
          </div>
        </div>
      </Section>
    </>
  );
}
