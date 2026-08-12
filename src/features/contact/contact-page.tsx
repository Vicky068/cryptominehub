import Image from "next/image";
import Link from "next/link";
import {
  Clock,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { ContactFaq } from "@/features/contact/contact-faq";
import { ContactForm } from "@/features/contact/contact-form";
import { ABOUT_IMAGES } from "@/features/about/about-ui";

const RESOURCE_LINKS = [
  { label: "Buy ASIC Miners in India", href: "/buy-asic-miners" },
  { label: "Used ASIC Miners", href: "/used-asic-miners" },
  { label: "Crypto Mining Hardware", href: "/mining-hardware-india" },
  { label: "ASIC Miner Repair Service", href: "/asic-miner-repair-india" },
  { label: "Sell Your ASIC Miner", href: "/sell-asic-miner-india" },
  { label: "ASIC Miner Profitability", href: "/asic-miner-profitability" },
  { label: "Crypto Mining Guides", href: "/guides" },
  { label: "About CryptoMineHub", href: "/about-us" },
] as const;

export function ContactPage() {
  return (
    <div className="min-h-screen bg-slate-50/50">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-ink-950">
        <div className="absolute inset-0">
          <Image
            src={ABOUT_IMAGES.office}
            alt="CryptoMineHub office in Lucknow providing ASIC miners, Bitcoin mining machines, crypto mining hardware, mining farm consultation, and repair services"
            fill
            className="object-cover opacity-30"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/95 to-ink-950/75" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-300">Contact CryptoMineHub</p>
          <h1 className="mt-3 max-w-4xl text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Get in Touch with India&apos;s Trusted ASIC Miner &amp; Crypto Mining Hardware Experts
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-white/75 sm:text-lg">
            Looking for reliable ASIC miners in India, expert guidance on cryptocurrency mining, or professional ASIC miner repair
            services? The team at CryptoMineHub is here to help.
          </p>
          <p className="mt-4 max-w-3xl text-base leading-7 text-white/75">
            Whether you&apos;re planning to buy an ASIC miner, build a Bitcoin mining farm, upgrade your crypto mining hardware, or sell
            your existing mining equipment, our specialists are ready to provide personalized recommendations and technical support.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#contact-form">Send Inquiry</Button>
            <Button href="tel:+919005222666" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
              Call +91 90052 22666
            </Button>
          </div>
        </div>
      </section>

      <Section className="border-b border-slate-200/80 bg-white py-10 sm:py-12 lg:py-14">
        <p className="text-base leading-7 text-ink-600">
          We are committed to helping miners across India make informed decisions by offering genuine mining equipment, transparent
          pricing, and responsive customer service.
        </p>
      </Section>

      {/* Office + hours */}
      <Section className="border-b border-slate-200/80 bg-slate-50/70 py-12 sm:py-16 lg:py-20">
        <div className="space-y-6">
          <Card className="p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Visit us</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950">Visit Our Office</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              We welcome customers who wish to discuss mining hardware, repair services, or mining farm setup in person.
            </p>
            <div className="mt-6 space-y-4">
              <div>
                <p className="font-semibold text-ink-950">CryptoMineHub</p>
                <p className="text-base text-ink-600">Powered by Rana Global Traders</p>
              </div>
              <div className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                <address className="not-italic text-base leading-7 text-ink-600">
                  Pratap Tower, Office No. 1, 4th Floor
                  <br />
                  Near Phoenix Mall, LDA Colony
                  <br />
                  Lucknow – 226012, Uttar Pradesh, India
                </address>
              </div>
              <div className="flex gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                <a href="mailto:support@cryptominehub.in" className="text-base font-medium text-brand-600 hover:underline">
                  support@cryptominehub.in
                </a>
              </div>
              <div className="flex gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                <a href="tel:+919005222666" className="text-base font-medium text-brand-600 hover:underline">
                  +91 90052 22666
                </a>
              </div>
            </div>
          </Card>

          <Card className="p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Availability</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950">Business Hours</h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              Our support team is available 24 hours a day, 7 days a week to assist you with your cryptocurrency mining needs.
            </p>
            <div className="mt-6 flex items-center gap-3 rounded-xl border border-brand-100 bg-brand-50/60 px-4 py-4">
              <Clock className="h-6 w-6 shrink-0 text-brand-600" />
              <div>
                <p className="font-semibold text-ink-950">24 Hours × 7 Days a Week</p>
                <p className="text-sm text-ink-600">Support Availability</p>
              </div>
            </div>
            <p className="mt-6 text-base leading-7 text-ink-600">
              Our team is ready to assist you anytime. Simply call, email, or submit the contact form, and we&apos;ll respond as quickly
              as possible.
            </p>
          </Card>
        </div>
      </Section>

      {/* Contact form */}
      <div id="contact-form">
        <Section className="border-b border-slate-200/80 bg-white py-12 sm:py-16 lg:py-20">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Get in touch</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Send Us a Message</h2>
          <p className="mt-4 text-base leading-7 text-ink-600">
            Have questions about ASIC miners, cryptocurrency mining, repairs, or mining hardware? Fill out the form and our team will
            get back to you as soon as possible.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-4">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
              <div>
                <p className="font-semibold text-ink-950">Call us</p>
                <a href="tel:+919005222666" className="mt-1 block text-base text-brand-600 hover:underline">
                  +91 90052 22666
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-4">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
              <div>
                <p className="font-semibold text-ink-950">Email us</p>
                <a href="mailto:support@cryptominehub.in" className="mt-1 block text-base text-brand-600 hover:underline">
                  support@cryptominehub.in
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-4">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
              <div>
                <p className="font-semibold text-ink-950">Response time</p>
                <p className="mt-1 text-base leading-6 text-ink-600">Within one business day</p>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <ContactForm />
          </div>
        </Section>
      </div>
      <Section className="border-b border-slate-200/80 bg-slate-50/70 py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">FAQ</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Frequently Asked Questions</h2>
        <div className="mt-8">
          <ContactFaq />
        </div>
      </Section>

      {/* CTA + links */}
      <Section className="bg-white py-12 sm:py-16 lg:py-20">
        <Card className="border-slate-200 bg-slate-50/80 p-6 sm:p-8 lg:p-10">
          <h2 className="text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">Let&apos;s Build Your Crypto Mining Journey</h2>
          <p className="mt-4 text-base leading-7 text-ink-600">
            Whether you&apos;re looking to buy an ASIC miner in India, upgrade your crypto mining hardware, repair an existing Bitcoin
            mining machine, or establish a commercial mining farm, CryptoMineHub is your trusted partner.
          </p>
          <p className="mt-4 text-base leading-7 text-ink-600">
            Contact our team today for expert guidance, reliable products, and professional support tailored to your cryptocurrency
            mining needs.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#contact-form">Send Inquiry</Button>
            <Button href="/buy-asic-miners" variant="secondary">
              Browse ASIC Miners
            </Button>
          </div>
        </Card>

        <div className="mt-10">
          <h3 className="text-lg font-semibold text-ink-950">Explore CryptoMineHub</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {RESOURCE_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-base font-medium text-brand-600 transition hover:border-brand-200 hover:bg-brand-50/40"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
}
