import Link from "next/link";
import Image from "next/image";
import {
  Award,
  BadgeCheck,
  Building2,
  Cpu,
  Globe2,
  Headphones,
  MapPin,
  ShieldCheck,
  Truck,
  Zap,
} from "lucide-react";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  ABOUT_IMAGES,
  AboutImage,
  BrandPill,
  BulletList,
  FeatureCard,
  H2,
  H3,
  P,
  ServiceCard,
  StatCard,
} from "@/features/about/about-ui";

const QUICK_FACTS = [
  ["Industry Experience", "3+ Years in Crypto Mining"],
  ["Buy, Sell & Repair Services", "Since February 2025"],
  ["Parent Company", "Rana Global Traders"],
  ["Head Office", "Lucknow, Uttar Pradesh"],
  ["Service Area", "Pan India"],
  ["Products", "ASIC Miners, Bitcoin Miners, Crypto Miners, Mining Hardware"],
  ["Services", "Buy, Sell, Repair, Technical Support"],
  ["Business Type", "Registered Trading Company"],
] as const;

function CompactBulletList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-3 space-y-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-sm leading-6 text-ink-600">
          <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand-500" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50/50">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-ink-950">
        <div className="absolute inset-0">
          <Image
            src={ABOUT_IMAGES.hero}
            alt="CryptoMineHub mining hardware"
            fill
            className="object-cover opacity-35"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/90 to-ink-950/70" />
          <div className="premium-grid absolute inset-0 opacity-20" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur">
                <ShieldCheck className="h-4 w-4 text-brand-300" />
                About CryptoMineHub
              </div>
              <h1 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-[3.25rem] xl:leading-[1.08]">
                India&apos;s Trusted Destination to Buy ASIC Miners, Bitcoin Miners &amp; Crypto Mining Hardware
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-white/75 sm:text-lg">
                Powered by Rana Global Traders — genuine mining equipment, expert consultation, and Pan-India support
                from Lucknow.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/buy-asic-miners">Browse ASIC Miners</Button>
                <Button href="/contact-us/" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
                  Contact Us
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <StatCard value="3+" label="Years in Crypto Mining" />
              <StatCard value="Feb 2025" label="Buy, Sell & Repair Services" />
              <StatCard value="Pan India" label="Nationwide Delivery" />
              <StatCard value="100%" label="Genuine Mining Hardware" />
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <Section className="border-b border-slate-200/80 bg-white py-12 sm:py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
          <AboutImage
            src={ABOUT_IMAGES.miningFarm}
            alt="ASIC mining farm equipment"
            className="aspect-[4/3] w-full shadow-lg"
            priority
          />
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Welcome</p>
            <H2 className="mt-2">Your trusted crypto mining partner</H2>
            <P>
              Welcome to CryptoMineHub, India&apos;s trusted platform to buy ASIC Miner in India, premium Bitcoin miners,
              used ASIC miners, and complete crypto mining hardware. Whether you&apos;re an individual crypto enthusiast, a
              professional miner, or managing a commercial mining farm, CryptoMineHub is committed to providing genuine
              mining equipment, reliable technical support, and professional mining solutions that help you build a
              successful cryptocurrency mining operation.
            </P>
            <P>
              Powered by Rana Global Traders, CryptoMineHub combines industry expertise with transparent business practices
              to deliver high-quality mining hardware and dependable customer service. Our goal is not just to sell mining
              machines but to help customers make informed investment decisions by offering expert consultation, authentic
              products, and long-term technical support.
            </P>
          </div>
        </div>
        <Card className="mt-8 border-slate-200 bg-slate-50/80 p-5 sm:p-6">
          <P className="!mt-0">
            Headquartered in Lucknow, Uttar Pradesh, we proudly serve customers across India with secure nationwide
            delivery, competitive pricing, and a growing portfolio of mining equipment from globally recognized
            manufacturers. Whether you&apos;re looking to buy an ASIC Miner in India, purchase a Bitcoin mining machine,
            invest in a crypto miner in India, or require professional ASIC miner repair services, CryptoMineHub is your
            trusted partner throughout your mining journey.
          </P>
        </Card>
      </Section>

      {/* Who We Are */}
      <Section className="border-y border-slate-200/80 bg-slate-50/70 py-12 sm:py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Our story</p>
            <H2 className="mt-2">Who We Are</H2>
            <P>
              CryptoMineHub is the dedicated cryptocurrency mining platform of Rana Global Traders, operating under the Rana
              Business Group. Built with the vision of making cryptocurrency mining more accessible, reliable, and profitable,
              CryptoMineHub focuses on delivering complete mining solutions under one trusted brand.
            </P>
            <P>
              Our team brings more than three years of hands-on experience in the cryptocurrency mining industry, working with
              mining hardware, blockchain technologies, mining farms, and professional crypto mining equipment. This
              experience allows us to understand the practical challenges faced by miners and recommend solutions that improve
              performance, efficiency, and profitability.
            </P>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {(
                [
                  [ShieldCheck, "3+ years experience"],
                  [Building2, "Rana Global Traders"],
                  [MapPin, "Pan India service"],
                ] as const
              ).map(([Icon, label]) => (
                <div
                  key={label}
                  className="flex h-full items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-3 text-base font-medium text-ink-700 shadow-sm"
                >
                  <Icon className="h-4 w-4 shrink-0 text-brand-600" />
                  <span className="leading-snug">{label}</span>
                </div>
              ))}
            </div>
            <P>
              Since February 2025, we have been actively involved in the buy, sell, exchange, and repair of ASIC miners,
              helping customers across India access genuine mining hardware backed by professional support.
            </P>
            <P>
              Today, CryptoMineHub has become a trusted destination for customers looking to buy ASIC Miner in India, purchase
              reliable Bitcoin mining machines, source high-performance crypto miners in India, and maintain their mining
              equipment through professional repair services.
            </P>
          </div>

          <div className="space-y-6">
            <AboutImage
              src={ABOUT_IMAGES.team}
              alt="CryptoMineHub team and mining expertise"
              className="aspect-[4/3] w-full shadow-lg"
            />
            <Card className="border-slate-200 bg-white p-5 sm:p-6">
              <p className="text-base font-semibold leading-7 text-ink-950">
                &ldquo;Every customer deserves expert guidance before making a mining investment.&rdquo;
              </p>
              <p className="mt-2 text-sm text-ink-500 sm:text-base">CryptoMineHub customer-first approach</p>
            </Card>
          </div>
        </div>

        <Card className="mt-10 border-slate-200 bg-white p-6 sm:p-8">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-10">
            <P className="!mt-0">
              Our commitment extends beyond selling products. We believe every customer deserves expert guidance before making
              an investment. That&apos;s why our team works closely with customers to understand their mining goals, electricity
              costs, preferred cryptocurrencies, and budget before recommending the most suitable mining equipment.
            </P>
            <P className="!mt-0">
              Whether you&apos;re setting up your first mining rig, expanding an existing mining farm, or upgrading to the latest
              generation of ASIC miners in India, CryptoMineHub is here to support you at every stage.
            </P>
          </div>
        </Card>
      </Section>

      {/* What We Offer */}
      <Section className="border-y border-slate-200/80 bg-slate-50/70 py-12 sm:py-16 lg:py-20">
        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">What We Offer</p>
          <H2 className="mt-2">Complete cryptocurrency mining solutions</H2>
          <P className="!mt-4">
            CryptoMineHub provides complete cryptocurrency mining solutions for individuals, businesses, blockchain companies,
            and commercial mining farms. From genuine mining machines to professional repair services and mining accessories, we
            help customers build reliable and efficient mining operations.
          </P>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <ServiceCard title="Genuine ASIC Miners in India" image={ABOUT_IMAGES.miningFarm} imageAlt="Genuine ASIC miners" href="/asic-miners/">
            <P className="!mt-0">
              We specialize in supplying genuine ASIC miners in India from globally recognized manufacturers known for their
              reliability, performance, and energy efficiency.
            </P>
            <P className="!mt-3">
              If you&apos;re planning to buy an ASIC Miner in India, our collection includes high-performance mining machines
              suitable for Bitcoin mining, Litecoin mining, Kaspa mining, Dogecoin mining, and several other cryptocurrencies.
            </P>
            <P className="!mt-3">Our experts help customers select the right ASIC miner based on important factors such as:</P>
            <BulletList
              items={[
                "Hashrate performance",
                "Power consumption",
                "Energy efficiency",
                "Return on Investment (ROI)",
                "Mining algorithm",
                "Budget",
                "Long-term profitability",
              ]}
            />
            <P className="!mt-3">
              Whether you&apos;re a beginner or an experienced miner, we ensure you invest in the right equipment for your mining
              goals.
            </P>
          </ServiceCard>

          <ServiceCard title="Buy New & Used ASIC Miners" image={ABOUT_IMAGES.hardware} imageAlt="New and used ASIC miners" href="/used-asic-miners/">
            <P className="!mt-0">
              At CryptoMineHub, we understand that every customer has different investment goals. That&apos;s why we offer both
              new and used ASIC miners.
            </P>
            <P className="!mt-3">
              Our used ASIC miners undergo detailed testing, performance verification, and quality inspections before being made
              available for sale. Every machine is carefully evaluated to ensure stable performance and reliable operation.
            </P>
            <P className="!mt-3">
              Buying used ASIC miners is an excellent option for miners looking to reduce their initial investment while
              maintaining strong mining performance.
            </P>
            <P className="!mt-3">
              Whether you&apos;re looking for a single mining machine or multiple units for a commercial mining farm, our
              inventory includes solutions that match different budgets and operational requirements.
            </P>
          </ServiceCard>

          <ServiceCard title="Bitcoin Miners for Every Mining Operation" image={ABOUT_IMAGES.bitcoin} imageAlt="Bitcoin miners" href="/bitcoin-miners/">
            <P className="!mt-0">
              CryptoMineHub offers a wide range of powerful Bitcoin miners in India designed for efficient SHA-256 mining.
            </P>
            <P className="!mt-3">
              Our collection includes the latest Bitcoin mining machines from trusted manufacturers, helping miners maximize
              performance while reducing operational costs.
            </P>
            <P className="!mt-3">
              Whether you&apos;re purchasing your first Bitcoin mining machine or upgrading an existing mining farm, our experts
              help you choose equipment that delivers the ideal balance of hashrate, power efficiency, and long-term
              reliability.
            </P>
            <P className="!mt-3">
              If you&apos;re searching for a trusted platform to purchase a Bitcoin Miner in India, CryptoMineHub provides genuine
              products, competitive pricing, and dependable after-sales support.
            </P>
          </ServiceCard>

          <ServiceCard title="Crypto Miners for Multiple Cryptocurrencies" image={ABOUT_IMAGES.crypto} imageAlt="Crypto miners" href="/crypto-miners/">
            <P className="!mt-0">
              Beyond Bitcoin mining, CryptoMineHub also supplies advanced crypto miners in India designed to support multiple
              cryptocurrency networks.
            </P>
            <P className="!mt-3">
              Our range of crypto miners allows customers to mine various digital assets using industry-leading mining hardware
              optimized for different algorithms.
            </P>
            <P className="!mt-3">
              Whether you&apos;re interested in mining Litecoin, Dogecoin, Kaspa, Alephium, or other cryptocurrencies, we help you
              choose mining equipment that aligns with your investment strategy.
            </P>
            <P className="!mt-3">
              Every crypto miner available through CryptoMineHub is selected for performance, durability, and long-term
              operational efficiency.
            </P>
          </ServiceCard>

          <ServiceCard title="Complete Crypto Mining Hardware" image={ABOUT_IMAGES.hardware} imageAlt="Crypto mining hardware" href="/mining-hardware-india">
            <P className="!mt-0">Successful cryptocurrency mining requires more than just mining machines.</P>
            <P className="!mt-3">
              Along with ASIC miners, CryptoMineHub also provides complete crypto mining hardware in India, including:
            </P>
            <BulletList
              items={[
                "Mining Power Supplies",
                "Cooling Fans",
                "Hash Boards",
                "Control Boards",
                "Thermal Paste",
                "Replacement Parts",
                "Networking Accessories",
                "Mining Cables",
                "Cooling Solutions",
              ]}
            />
            <P className="!mt-3">
              Our complete range of mining accessories helps customers maintain optimal machine performance while minimizing
              downtime.
            </P>
            <P className="!mt-3">
              Whether you&apos;re building a new mining setup or upgrading your existing infrastructure, CryptoMineHub provides
              complete crypto mining hardware solutions from one trusted source.
            </P>
          </ServiceCard>

          <ServiceCard title="Professional ASIC Miner Repair Services" image={ABOUT_IMAGES.repair} imageAlt="ASIC miner repair" href="/asic-miner-repair-india/">
            <P className="!mt-0">Keeping mining equipment operating efficiently is essential for maximizing profitability.</P>
            <P className="!mt-3">
              CryptoMineHub provides professional ASIC miner repair services in India, helping customers maintain the
              performance and lifespan of their Bitcoin miners, crypto miners, and mining hardware.
            </P>
            <P className="!mt-3">Our repair services include:</P>
            <BulletList
              items={[
                "Hashboard Repair",
                "Control Board Repair",
                "PSU Replacement",
                "Firmware Installation",
                "Machine Diagnostics",
                "Performance Optimization",
                "Cooling System Maintenance",
                "Preventive Maintenance",
              ]}
            />
            <P className="!mt-3">
              Our experienced technicians work with precision to reduce downtime and extend the life of your mining equipment.
            </P>
          </ServiceCard>
        </div>
      </Section>

      {/* Why Choose */}
      <Section className="border-y border-slate-200/80 bg-slate-50/70 py-12 sm:py-16 lg:py-20">
        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Why Choose CryptoMineHub?</p>
          <H2 className="mt-2">Complete mining solutions backed by expertise</H2>
          <P className="!mt-4">
            Choosing the right supplier for cryptocurrency mining equipment is just as important as selecting the right mining
            machine. At CryptoMineHub, we go beyond simply selling products—we provide complete mining solutions backed by
            industry knowledge, technical expertise, and dedicated customer support.
          </P>
          <P>
            As a trusted platform powered by Rana Global Traders, we are committed to helping individuals, businesses, and
            commercial mining farms make informed investment decisions. Whether you&apos;re planning to buy an ASIC Miner in India,
            purchase a Bitcoin Miner in India, invest in a reliable crypto miner in India, or source complete crypto mining
            hardware, our team is here to support you every step of the way.
          </P>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <FeatureCard icon={BadgeCheck} title="Genuine Mining Equipment">
            <P className="!mt-0">
              We believe that successful mining starts with reliable hardware. That&apos;s why every ASIC miner, Bitcoin mining
              machine, and crypto miner we offer is sourced from trusted manufacturers known for quality, durability, and high
              performance.
            </P>
            <P className="!mt-3">
              Our customers receive genuine products designed to deliver maximum efficiency and long-term reliability.
            </P>
          </FeatureCard>

          <FeatureCard icon={Cpu} title="Industry Expertise">
            <P className="!mt-0">
              With more than three years of experience in the cryptocurrency mining industry, our team understands the practical
              challenges miners face—from choosing the right machine to optimizing mining performance.
            </P>
            <P className="!mt-3">We provide expert guidance based on:</P>
            <CompactBulletList
              items={[
                "Mining goals",
                "Electricity costs",
                "Hashrate requirements",
                "Power efficiency",
                "Budget",
                "Long-term profitability",
              ]}
            />
            <P className="!mt-3">This ensures every customer invests in the most suitable mining equipment.</P>
          </FeatureCard>

          <FeatureCard icon={Zap} title="Complete Mining Solutions">
            <P className="!mt-0">Unlike many suppliers, CryptoMineHub offers complete mining solutions under one platform.</P>
            <P className="!mt-3">Our services include:</P>
            <CompactBulletList
              items={[
                "New ASIC Miners",
                "Used ASIC Miners",
                "Bitcoin Miners",
                "Crypto Miners",
                "Crypto Mining Hardware",
                "Mining Accessories",
                "ASIC Miner Repair Services",
                "Technical Consultation",
              ]}
            />
            <P className="!mt-3">
              This allows customers to purchase, upgrade, maintain, and expand their mining operations without dealing with
              multiple vendors.
            </P>
          </FeatureCard>

          <FeatureCard icon={Award} title="Competitive Pricing">
            <P className="!mt-0">We believe quality mining equipment should be accessible at fair and transparent prices.</P>
            <P className="!mt-3">
              Whether you&apos;re purchasing a new ASIC Miner in India or looking for professionally tested used ASIC miners,
              CryptoMineHub offers competitive pricing without compromising on quality.
            </P>
          </FeatureCard>

          <FeatureCard icon={Truck} title="Nationwide Delivery">
            <P className="!mt-0">
              From Lucknow to every corner of India, we provide secure and reliable delivery of mining equipment through trusted
              logistics partners.
            </P>
            <P className="!mt-3">
              Every shipment is handled carefully to ensure your mining hardware reaches you safely and on time.
            </P>
          </FeatureCard>

          <FeatureCard icon={Headphones} title="Dedicated Customer Support">
            <P className="!mt-0">Our relationship with customers doesn&apos;t end after a purchase.</P>
            <P className="!mt-3">
              From pre-sales consultation to installation guidance, troubleshooting, and ASIC miner repair, our support team is
              always available to assist you.
            </P>
          </FeatureCard>
        </div>
      </Section>

      {/* Why Miners Choose */}
      <Section className="border-y border-slate-200/80 bg-slate-50/70 py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Trusted nationwide</p>
        <H2 className="mt-2">Why Miners Across India Choose CryptoMineHub</H2>
        <P className="!mt-4">
          Cryptocurrency mining is a long-term investment, and choosing the right supplier can make a significant difference to your
          success. That&apos;s why miners across India choose CryptoMineHub for genuine products, technical expertise, and dependable
          support.
        </P>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {(
            [
              [ShieldCheck, "Genuine products"],
              [Truck, "Pan India delivery"],
              [Headphones, "Expert support"],
              [BadgeCheck, "Transparent pricing"],
            ] as const
          ).map(([Icon, label]) => (
            <Card key={label} className="flex h-full items-center gap-3 p-4 sm:p-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <Icon className="h-5 w-5" />
              </span>
              <span className="text-base font-medium leading-snug text-ink-950">{label}</span>
            </Card>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card className="h-full p-6 sm:p-8">
            <P className="!mt-0">
              People trust CryptoMineHub because we provide genuine ASIC miners, Bitcoin miners, used ASIC miners, and complete crypto
              mining hardware backed by expert consultation and professional after-sales service.
            </P>
          </Card>
          <Card className="h-full p-6 sm:p-8">
            <P className="!mt-0">
              Whether you&apos;re looking to buy an ASIC Miner in India, upgrade your existing mining farm, purchase a Bitcoin Miner in
              India, invest in a crypto miner in India, or repair existing mining equipment, our experienced team is committed to helping
              you make the right investment.
            </P>
          </Card>
        </div>

        <Card className="mt-6 p-6 sm:p-8">
          <P className="!mt-0">
            We focus on building long-term relationships by providing honest recommendations, transparent pricing, and reliable support
            before and after every purchase.
          </P>
        </Card>
      </Section>

      {/* Why Trust */}
      <Section className="border-y border-slate-200/80 bg-slate-50/70 py-12 sm:py-16 lg:py-20">
        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Why Trust CryptoMineHub?</p>
          <H2 className="mt-2">Built on experience, quality &amp; transparency</H2>
          <P className="!mt-4">
            At CryptoMineHub, trust is built through experience, quality products, and customer satisfaction. Our goal is to
            become more than just a supplier—we strive to be your long-term mining partner.
          </P>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {[
            {
              title: "3+ Years of Crypto Mining Industry Experience",
              body: (
                <>
                  <P className="!mt-0">
                    With over three years of industry experience, our team has developed deep knowledge of cryptocurrency mining
                    hardware, mining technologies, and operational best practices.
                  </P>
                  <P className="!mt-3">
                    This expertise enables us to recommend the right ASIC miners, Bitcoin mining machines, and crypto miners based
                    on your unique mining requirements.
                  </P>
                </>
              ),
            },
            {
              title: "Buy, Sell & Repair Services Since February 2025",
              body: (
                <>
                  <P className="!mt-0">
                    Since February 2025, CryptoMineHub has been actively involved in the buy, sell, exchange, and repair of ASIC
                    miners.
                  </P>
                  <P className="!mt-3">
                    Our customers benefit from complete mining solutions under one roof, making it easier to purchase equipment,
                    sell existing machines, or repair mining hardware whenever required.
                  </P>
                </>
              ),
            },
            {
              title: "Pan India Delivery",
              body: (
                <>
                  <P className="!mt-0">
                    We proudly serve customers across India by delivering ASIC miners, Bitcoin miners, crypto miners, used ASIC
                    miners, and complete crypto mining hardware safely and efficiently.
                  </P>
                  <P className="!mt-3">
                    No matter where your mining operation is located, our team ensures timely delivery and responsive customer
                    support.
                  </P>
                </>
              ),
            },
            {
              title: "100% Genuine Mining Hardware",
              body: (
                <>
                  <P className="!mt-0">We understand that the success of any mining operation depends on reliable equipment.</P>
                  <P className="!mt-3">
                    That&apos;s why CryptoMineHub supplies authentic mining hardware sourced from globally recognized manufacturers,
                    ensuring long-term performance, energy efficiency, and reliability.
                  </P>
                </>
              ),
            },
            {
              title: "Professional Technical Support",
              body: (
                <>
                  <P className="!mt-0">Mining hardware requires proper installation, maintenance, and technical understanding.</P>
                  <P className="!mt-3">Our experienced support team assists customers with:</P>
                  <BulletList
                    items={[
                      "Machine Selection",
                      "Installation Guidance",
                      "Firmware Updates",
                      "Troubleshooting",
                      "Performance Optimization",
                      "ASIC Miner Repair Services",
                      "Preventive Maintenance",
                    ]}
                  />
                  <P className="!mt-3">
                    Our objective is to help customers maximize the performance and lifespan of their mining equipment.
                  </P>
                </>
              ),
            },
            {
              title: "Headquartered in Lucknow",
              body: (
                <>
                  <P className="!mt-0">
                    CryptoMineHub operates from Lucknow, Uttar Pradesh, where our experienced team manages customer support,
                    mining consultations, equipment sales, and repair services.
                  </P>
                  <P className="!mt-3">
                    Being centrally located allows us to efficiently serve customers across India while maintaining strong
                    relationships with our growing customer base.
                  </P>
                </>
              ),
            },
          ].map((item) => (
            <Card key={item.title} className="p-6 sm:p-7">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-profit-50 text-profit-600">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-ink-950">{item.title}</h3>
                  <div className="mt-2">{item.body}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <Card className="mt-8 border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-profit-50 text-profit-600">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <H3>Transparent Business Practices</H3>
              <P>Transparency is one of the core values of CryptoMineHub.</P>
              <P>We believe every customer deserves honest advice, fair pricing, and clear communication.</P>
              <P>Our recommendations are based on your actual mining requirements—not simply on selling products.</P>
              <P>
                This customer-first approach has helped us build lasting relationships with miners and businesses across India.
              </P>
            </div>
          </div>
        </Card>
      </Section>

      {/* Brands */}
      <Section className="border-b border-slate-200/80 bg-white py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Partners</p>
        <H2 className="mt-2">Brands We Deal In</H2>
        <P>
          CryptoMineHub partners with globally recognized manufacturers to provide high-quality mining equipment that meets
          international standards.
        </P>
        <P>Our product portfolio includes mining hardware from trusted brands such as:</P>

        <Card className="mt-8 border-slate-200 p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Trusted manufacturers</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {["Antminer", "WhatsMiner", "AvalonMiner", "Goldshell", "Jasminer", "iBeLink"].map((brand) => (
              <BrandPill key={brand} name={brand} />
            ))}
          </div>
        </Card>

        <P className="!mt-6">
          These brands are recognized worldwide for producing reliable ASIC miners, Bitcoin mining machines, and advanced crypto
          mining hardware designed for both home and commercial mining operations.
        </P>
        <Card className="mt-6 border-slate-200 bg-slate-50/80 p-5 sm:p-6">
          <P className="!mt-0">
            As new technologies emerge, CryptoMineHub continues to expand its product portfolio to provide customers with the latest
            mining equipment available in the global market.
          </P>
        </Card>
      </Section>

      {/* Mission & Vision */}
      <Section className="border-y border-slate-200/80 bg-slate-50/70 py-12 sm:py-16 lg:py-20">
        <div className="mb-10 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Purpose</p>
          <H2 className="mt-2">Our Mission &amp; Vision</H2>
        </div>
        <div className="grid gap-6 lg:grid-cols-2 lg:items-stretch">
          <Card className="overflow-hidden">
            <div className="relative aspect-[2/1]">
              <Image src={ABOUT_IMAGES.miningFarm} alt="Our mission" fill className="object-cover" sizes="50vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-200">Our Mission</p>
              </div>
            </div>
            <div className="p-6 sm:p-8">
              <P className="!mt-0">
                Our mission is to make cryptocurrency mining more accessible, reliable, and profitable by providing genuine ASIC
                miners, Bitcoin miners, crypto mining hardware, and expert technical support to customers across India.
              </P>
              <P>
                We are committed to helping miners make informed investment decisions through transparent business practices,
                quality products, and dependable after-sales service.
              </P>
              <P>
                By continuously improving our product range, technical expertise, and customer experience, we aim to become the
                preferred destination for anyone looking to buy an ASIC Miner in India or build a successful cryptocurrency mining
                operation.
              </P>
            </div>
          </Card>

          <Card className="overflow-hidden">
            <div className="relative aspect-[2/1]">
              <Image src={ABOUT_IMAGES.bitcoin} alt="Our vision" fill className="object-cover" sizes="50vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-200">Our Vision</p>
              </div>
            </div>
            <div className="p-6 sm:p-8">
              <P className="!mt-0">
                Our vision is to become India&apos;s most trusted platform for ASIC miners, Bitcoin miners, crypto miners, used ASIC
                miners, and complete crypto mining hardware.
              </P>
              <P>
                We aspire to create a platform where customers can confidently purchase mining equipment, receive expert
                consultation, access professional repair services, and stay updated with the latest innovations in cryptocurrency
                mining.
              </P>
              <P>
                Through continuous innovation, exceptional customer service, and strong business ethics, CryptoMineHub aims to
                contribute to the growth of India&apos;s cryptocurrency mining ecosystem while building long-term relationships with
                miners, businesses, and technology enthusiasts.
              </P>
            </div>
          </Card>
        </div>
      </Section>

      {/* Rana Global Traders */}
      <Section className="border-b border-slate-200/80 bg-white py-12 sm:py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Parent company</p>
            <H2 className="mt-2">Powered by Rana Global Traders</H2>
            <P>
              CryptoMineHub is proudly owned and operated by Rana Global Traders, a registered business under the Rana Business
              Group. Our parent company provides the operational expertise, business network, and industry experience that enable
              CryptoMineHub to deliver genuine crypto mining products and reliable services throughout India.
            </P>
            <P>
              With a strong foundation in import &amp; export, business trading, and crypto mining solutions, Rana Global Traders
              has built trusted relationships with suppliers and customers, ensuring that every product offered through
              CryptoMineHub meets high standards of quality and performance.
            </P>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {(
                [
                  [Building2, "Rana Business Group"],
                  [Globe2, "Import & export expertise"],
                ] as const
              ).map(([Icon, label]) => (
                <div
                  key={label}
                  className="flex h-full items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-3 text-base font-medium text-ink-700 shadow-sm"
                >
                  <Icon className="h-4 w-4 shrink-0 text-brand-600" />
                  <span className="leading-snug">{label}</span>
                </div>
              ))}
            </div>
          </div>
          <AboutImage src={ABOUT_IMAGES.office} alt="Rana Global Traders office" className="aspect-[4/3] w-full shadow-lg" />
        </div>
        <Card className="mt-8 border-slate-200 bg-slate-50/80 p-5 sm:p-6">
          <P className="!mt-0">
            By combining business expertise with specialized knowledge of cryptocurrency mining, we are able to provide customers
            with complete solutions—from purchasing a single ASIC miner to supplying mining hardware for large-scale mining
            operations.
          </P>
        </Card>
      </Section>

      {/* Business Credentials */}
      <Section className="border-y border-slate-200/80 bg-slate-50/70 py-12 sm:py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Credentials</p>
            <H2 className="mt-2">Our Business Credentials</H2>
            <P>
              Transparency and professionalism are at the heart of everything we do. CryptoMineHub operates under a legally
              registered business, giving customers confidence when purchasing mining equipment or using our repair and support
              services.
            </P>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <Card className="border-slate-200 p-5">
                <div className="flex items-center gap-3">
                  <Building2 className="h-5 w-5 text-brand-600" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-ink-500">Parent Company</p>
                    <p className="font-semibold text-ink-950">Rana Global Traders</p>
                  </div>
                </div>
              </Card>
              <Card className="border-slate-200 p-5">
                <div className="flex items-center gap-3">
                  <Globe2 className="h-5 w-5 text-brand-600" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-ink-500">Business Group</p>
                    <p className="font-semibold text-ink-950">Rana Business Group</p>
                  </div>
                </div>
              </Card>
            </div>

            <Card className="mt-4 border-slate-200 p-5">
              <div className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-ink-500">Head Office</p>
                  <p className="mt-1 leading-7 text-ink-700">
                    Pratap Tower, Office No. 1, 4th Floor
                    <br />
                    Near Phoenix Mall
                    <br />
                    LDA Colony
                    <br />
                    Lucknow – 226012
                    <br />
                    Uttar Pradesh, India
                  </p>
                </div>
              </div>
            </Card>
          </div>

          <div className="relative mx-auto w-full max-w-sm sm:max-w-md lg:sticky lg:top-24 lg:ml-auto lg:max-w-md lg:self-start">
            <AboutImage src={ABOUT_IMAGES.office} alt="CryptoMineHub head office" className="aspect-[4/3] w-full shadow-lg" />
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Card className="border-slate-200 p-6 sm:p-7">
            <P className="!mt-0 font-semibold text-ink-950">Business Activities</P>
            <BulletList
              items={[
                "ASIC Miner Sales",
                "Used ASIC Miners",
                "Bitcoin Miners",
                "Crypto Miners",
                "Crypto Mining Hardware",
                "Mining Accessories",
                "ASIC Miner Repair Services",
                "Buy & Sell of ASIC Miners",
                "Import & Export",
                "Business Trading",
              ]}
            />
          </Card>
          <Card className="border-slate-200 p-6 sm:p-7">
            <P className="!mt-0 font-semibold text-ink-950">Business Registrations</P>
            <BulletList
              items={[
                "GSTIN: 09AYHPR2367Q2ZG",
                "IEC Code: AYHPR2367Q",
                "Udyam Registration: UDYAM-UP-50-0191557",
              ]}
            />
            <P className="!mt-4">
              These registrations reflect our commitment to operating with transparency, compliance, and professionalism.
            </P>
          </Card>
        </div>
      </Section>

      {/* Serving Miners */}
      <Section className="border-b border-slate-200/80 bg-white py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Nationwide reach</p>
        <H2 className="mt-2">Serving Miners Across India</H2>
        <P>
          From our headquarters in Lucknow, CryptoMineHub proudly serves customers throughout India. Whether you&apos;re located in
          Delhi, Mumbai, Bengaluru, Hyderabad, Chennai, Kolkata, Pune, Ahmedabad, Jaipur, or any other city, we are committed to
          delivering reliable crypto mining solutions with secure nationwide shipping and responsive customer support.
        </P>

        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-14">
          <div>
            <P>We work with a wide range of customers, including:</P>
            <BulletList
              items={[
                "Individual Cryptocurrency Miners",
                "Home Mining Enthusiasts",
                "Commercial Mining Farms",
                "Blockchain Startups",
                "Crypto Investors",
                "Mining Equipment Resellers",
                "IT & Technology Companies",
                "Data Centre Operators",
                "Business Owners Exploring Crypto Mining",
              ]}
            />
          </div>
          <AboutImage
            src={ABOUT_IMAGES.india}
            alt="Pan India mining equipment delivery"
            className="aspect-[4/3] w-full shadow-lg"
          />
        </div>

        <Card className="mt-8 border-slate-200 bg-slate-50/80 p-5 sm:p-6">
          <P className="!mt-0">
            No matter the size of your mining operation, our team is dedicated to helping you choose the right equipment and
            providing ongoing support to maximize your mining success.
          </P>
        </Card>
      </Section>

      {/* Commitment */}
      <Section className="border-y border-slate-200/80 bg-slate-50/70 py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Our Promise</p>
        <H2 className="mt-2">Our Commitment to Quality &amp; Customer Satisfaction</H2>
        <P>
          At CryptoMineHub, every customer is important to us. We understand that investing in an ASIC miner, Bitcoin mining
          machine, or complete crypto mining hardware is a significant decision. That&apos;s why we focus on delivering more than just
          products—we provide guidance, transparency, and dependable service.
        </P>

        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-14">
          <div>
            <P>Our commitment includes:</P>
            <BulletList
              className="sm:grid-cols-1"
              items={[
                "Genuine and quality-checked mining equipment",
                "Honest product recommendations",
                "Transparent pricing with no hidden costs",
                "Secure Pan-India delivery",
                "Professional ASIC miner repair and technical support",
                "Fast response to customer inquiries",
                "Long-term customer relationships built on trust",
              ]}
            />
          </div>
          <AboutImage src={ABOUT_IMAGES.repair} alt="Quality and customer satisfaction" className="aspect-[4/3] w-full shadow-lg" />
        </div>

        <Card className="mt-8 border-slate-200 bg-white p-5 sm:p-6">
          <P className="!mt-0">
            Our goal is to ensure that every customer receives reliable products and expert assistance from the initial
            consultation through after-sales support.
          </P>
        </Card>
      </Section>

      {/* Looking Ahead */}
      <Section className="border-b border-slate-200/80 bg-white py-12 sm:py-16 lg:py-20">
        <Card className="overflow-hidden border-slate-200 shadow-card">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
            <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Future</p>
              <H2 className="mt-2">Looking Ahead</H2>
              <P className="!mt-4">
                The cryptocurrency mining industry continues to evolve with advancements in hardware, efficiency, and blockchain
                technology. At CryptoMineHub, we are committed to staying ahead of these developments by expanding our product
                range, improving our services, and bringing the latest mining solutions to customers across India.
              </P>
              <P>
                As we grow, our mission remains the same—to make crypto mining more accessible, reliable, and profitable for
                individuals and businesses alike.
              </P>
              <P>
                Whether you&apos;re purchasing your first mining machine or scaling a commercial mining operation, CryptoMineHub will
                continue to be your trusted partner for high-quality mining equipment and professional support.
              </P>
            </div>
            <div className="relative min-h-[14rem] bg-slate-100 sm:min-h-[18rem] lg:min-h-full">
              <Image src={ABOUT_IMAGES.crypto} alt="Looking ahead in crypto mining" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 45vw" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/20 via-transparent to-transparent lg:bg-gradient-to-l lg:from-ink-950/15 lg:to-transparent" />
            </div>
          </div>
        </Card>
      </Section>

      {/* Contact CTA */}
      <Section className="bg-slate-50/70 py-12 sm:py-16 lg:py-20">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
            <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Get in touch</p>
              <H2 className="mt-2">Get in Touch with CryptoMineHub</H2>
              <P className="!mt-4">Ready to start or expand your crypto mining journey?</P>
              <P>
                Whether you&apos;re looking to buy an ASIC Miner in India, invest in a Bitcoin Miner in India, purchase reliable used
                ASIC miners, source complete crypto mining hardware, or require professional ASIC miner repair services, our team
                is here to help.
              </P>
              <P>
                Visit our office, explore our product catalog, or contact our experts for personalized guidance. We are committed to
                helping you make informed decisions and build a successful cryptocurrency mining operation.
              </P>

              <Card className="mt-8 border-slate-200 bg-slate-50/80 p-5 sm:p-6">
                <H3>Contact Details</H3>
                <div className="mt-4 space-y-4 text-base leading-7 text-ink-700">
                  <div className="flex gap-3">
                    <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                    <div>
                      <p className="font-semibold text-ink-950">CryptoMineHub</p>
                      <p>Powered by Rana Global Traders</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                    <div>
                      <p className="font-semibold text-ink-950">Office</p>
                      <p>
                        Pratap Tower, Office No. 1, 4th Floor
                        <br />
                        Near Phoenix Mall
                        <br />
                        LDA Colony, Lucknow – 226012
                        <br />
                        Uttar Pradesh, India
                      </p>
                    </div>
                  </div>
                  <p>Serving Customers Across India</p>
                  <p>
                    <Link href="/contact-us/" className="font-semibold text-brand-600 hover:underline">
                      Contact Us
                    </Link>
                  </p>
                </div>
              </Card>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/contact-us/">Contact Us</Button>
                <Button href="/buy-asic-miners" variant="secondary">
                  Browse ASIC Miners
                </Button>
              </div>
            </div>
            <div className="relative min-h-[14rem] bg-slate-100 sm:min-h-[18rem] lg:min-h-full">
              <Image src={ABOUT_IMAGES.office} alt="CryptoMineHub office" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 45vw" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/30 via-transparent to-transparent lg:bg-gradient-to-l lg:from-ink-950/15 lg:to-transparent" />
            </div>
          </div>
        </div>
      </Section>

      {/* Quick Facts */}
      <Section className="border-t border-slate-200/80 bg-white py-12 sm:py-16 lg:py-20">
        <div className="mb-10 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">At a glance</p>
          <H2 className="mt-2">Quick Facts About CryptoMineHub</H2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {QUICK_FACTS.map(([label, value]) => (
            <Card key={label} className="border-slate-200 p-5 text-center sm:text-left">
              <p className="text-xs font-bold uppercase tracking-wider text-ink-500">{label}</p>
              <p className="mt-2 text-base font-semibold leading-snug text-ink-950 sm:text-lg">{value}</p>
            </Card>
          ))}
        </div>
      </Section>
    </div>
  );
}
