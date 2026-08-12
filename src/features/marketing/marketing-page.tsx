import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { MarketingPageContent } from "@/lib/marketing-pages";

export function MarketingPage({ content }: { content: MarketingPageContent }) {
  return (
    <div className="min-h-screen bg-slate-50/50">
      <Section className="border-b border-line bg-gradient-to-b from-brand-50/40 to-white">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-brand-600">{content.eyebrow}</p>
        <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-ink-950 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.08]">
          {content.headline}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-ink-600 sm:text-lg">{content.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {content.ctaHref && content.ctaLabel && (
            <Button href={content.ctaHref} className="gap-2">
              {content.ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </Button>
          )}
          {content.secondaryCtaHref && content.secondaryCtaLabel && (
            <Button href={content.secondaryCtaHref} variant="secondary">
              {content.secondaryCtaLabel}
            </Button>
          )}
        </div>
      </Section>

      <Section>
        <div className="grid gap-5 md:grid-cols-3">
          {content.highlights.map((item) => (
            <Card key={item.title} className="p-6 shadow-soft">
              <h2 className="text-lg font-semibold text-ink-950">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-ink-600">{item.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="border-t border-line bg-ink-950 py-14 text-white">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-semibold">Need help with this?</h2>
            <p className="mt-2 max-w-xl text-ink-300">Contact CryptoMineHub for quotes, setup, or repair support.</p>
          </div>
          <Button href="/contact" variant="secondary" className="shrink-0 border-white/20 bg-white text-ink-950 hover:bg-slate-100">
            Contact us
          </Button>
        </div>
      </Section>
    </div>
  );
}
