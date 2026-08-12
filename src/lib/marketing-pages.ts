export type MarketingPageContent = {
  path: string;
  title: string;
  metaDescription: string;
  eyebrow: string;
  headline: string;
  intro: string;
  highlights: Array<{ title: string; description: string }>;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
};

export const marketingPages = {
  "what-to-mine": {
    path: "/what-to-mine",
    title: "What to Mine",
    metaDescription: "Compare ASIC and GPU mining options by algorithm, hashrate, and electricity cost.",
    eyebrow: "Mining",
    headline: "Find which coin suits your hardware",
    intro:
      "Compare algorithms, hashrate, power draw, electricity rate, and pool fees before choosing a miner or coin.",
    highlights: [
      { title: "ASIC mining", description: "SHA-256, Scrypt, kHeavyHash, and other ASIC algorithms." },
      { title: "GPU mining", description: "Manual hashrate and electricity comparison for GPU setups." },
      { title: "Expert help", description: "Get guidance before investing — all figures are estimates." },
    ],
    ctaLabel: "ASIC profitability table",
    ctaHref: "/asic-miner-profitability",
    secondaryCtaLabel: "Contact expert",
    secondaryCtaHref: "/contact",
  },
  "farm-planning": {
    path: "/mining/farm-planning",
    title: "Mining Farm Planning Services in India",
    metaDescription:
      "Expert mining farm planning services in India. Get ASIC miner selection, power planning, cooling design, farm layout, ROI guidance, and setup consultation.",
    eyebrow: "Mining",
    headline: "Professional Crypto Mining Farm Planning & Setup Services in India",
    intro:
      "End-to-end crypto mining farm planning for home setups, startups, and commercial facilities — from ASIC selection and power planning to cooling, layout, and ROI guidance.",
    highlights: [
      { title: "ASIC selection", description: "Hashrate, efficiency, ROI, and scalability recommendations." },
      { title: "Infrastructure", description: "Electrical load, cooling, ventilation, and rack layout planning." },
      { title: "Cost & ROI", description: "Setup cost estimation and profitability guidance before you invest." },
    ],
    ctaLabel: "Book consultation",
    ctaHref: "/mining/farm-planning#consultation",
    secondaryCtaLabel: "Mining farm cost guide",
    secondaryCtaHref: "/guides/mining-farm-cost-india",
  },
  "roi-consultation": {
    path: "/mining/roi-consultation",
    title: "ROI Consultation Services for ASIC Mining",
    metaDescription:
      "Get expert ROI consultation for ASIC miners, Bitcoin mining machines, and crypto mining farms. Plan your investment with personalized profitability analysis and mining consultation.",
    eyebrow: "Mining",
    headline: "Maximize Your Cryptocurrency Mining Investment with Professional ROI Consultation",
    intro:
      "Personalized ROI consultation for ASIC miners, Bitcoin mining machines, and crypto mining farms — based on your budget, electricity costs, infrastructure, and mining goals.",
    highlights: [
      { title: "ASIC selection", description: "Compare hashrate, efficiency, cost, and expected ROI across miner models." },
      { title: "Cost analysis", description: "Electricity, infrastructure, maintenance, and total investment planning." },
      { title: "Farm ROI", description: "Profitability analysis for home setups and commercial mining farms." },
    ],
    ctaLabel: "Book ROI consultation",
    ctaHref: "/mining/roi-consultation#consultation",
    secondaryCtaLabel: "Profitability calculator",
    secondaryCtaHref: "/asic-miner-profitability",
  },
  "cooling-noise": {
    path: "/asic-miner-cooling-noise",
    title: "Cooling & Noise Control",
    metaDescription: "Reduce ASIC heat and noise with ducting, exhaust, shrouds, and hydro cooling.",
    eyebrow: "Mining",
    headline: "Cooling and noise solutions for ASIC miners",
    intro:
      "Ducting, shrouds, blowers, exhaust, silencer boxes, acoustic treatment, and hydro cooling coordination for home and farm setups.",
    highlights: [
      { title: "Home setups", description: "Exhaust routing and noise reduction for residential sites." },
      { title: "Farm airflow", description: "Hot-aisle, cold-aisle, and intake planning." },
      { title: "Parts desk", description: "Fans, ducts, and compatible accessories inquiry." },
    ],
    ctaLabel: "Browse parts",
    ctaHref: "/mining-hardware-india",
    secondaryCtaLabel: "Get cooling plan",
    secondaryCtaHref: "/contact",
  },
  "remote-monitoring": {
    path: "/remote-monitoring",
    title: "Remote Miner Monitoring",
    metaDescription: "Monthly hashrate, pool, temperature, and uptime monitoring for ASIC fleets.",
    eyebrow: "Mining",
    headline: "Remote monitoring for miner health and uptime",
    intro:
      "Monthly plans for hashrate tracking, pool status, temperature alerts, uptime reporting, and reboot guidance.",
    highlights: [
      { title: "Health checks", description: "Hashrate drops, offline workers, and temperature spikes." },
      { title: "Reporting", description: "Simple monthly performance summaries." },
      { title: "Support", description: "Guidance when issues need onsite or repair help." },
    ],
    ctaLabel: "Request monitoring plan",
    ctaHref: "/contact",
    secondaryCtaLabel: "Repair support",
    secondaryCtaHref: "/asic-miner-repair-india",
  },
  "asic-miner-repair": {
    path: "/asic-miner-repair",
    title: "ASIC Miner Repair",
    metaDescription: "Fan, PSU, hashboard, firmware, overheating, and network troubleshooting.",
    eyebrow: "Mining",
    headline: "ASIC repair and troubleshooting",
    intro:
      "Support for fan failures, PSU faults, missing hashboards, low hashrate, overheating, firmware errors, and IP detection issues.",
    highlights: [
      { title: "Diagnostics", description: "Error screenshots and log review." },
      { title: "Parts", description: "PSU, fans, control boards, and hashboards." },
      { title: "AMC", description: "Cleaning, cable, and airflow maintenance plans." },
    ],
    ctaLabel: "Share miner issue",
    ctaHref: "/contact",
    secondaryCtaLabel: "Miner parts",
    secondaryCtaHref: "/mining-hardware-india",
  },
} as const satisfies Record<string, MarketingPageContent>;

export type MarketingPageSlug = keyof typeof marketingPages;
