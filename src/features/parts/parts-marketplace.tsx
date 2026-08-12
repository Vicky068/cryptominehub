"use client";

import { Package, Settings2, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PartsListing } from "@/features/parts/parts-listing";

export function PartsMarketplace() {
  return (
    <>
      <section className="industrial-surface px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-3xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Parts & accessories</p>
            <h1 className="text-3xl font-semibold tracking-tight text-ink-950 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.08]">
              Replacement parts for mining fleets
            </h1>
            <p className="mt-3 text-base leading-7 text-ink-600">
              Search PSUs, fans, power cords, control boards, and hydro cooling parts by brand, category, or model name.
            </p>
          </div>

          <div className="mb-6 grid gap-4 md:grid-cols-3">
            {[
              [Package, "Catalog stock", "PSUs, fans, cables, and boards from live inventory"],
              [Wrench, "Farm maintenance", "Keep hash rate uptime with spare parts on hand"],
              [Settings2, "Bulk sourcing", "Ask procurement for volume pricing and lead times"],
            ].map(([Icon, title, text]) => (
              <Card key={String(title)} className="bg-white/84 p-4 backdrop-blur">
                <Icon className="h-5 w-5 text-brand-600" />
                <p className="mt-3 font-semibold text-ink-950">{String(title)}</p>
                <p className="mt-1 text-sm leading-6 text-ink-600">{String(text)}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <PartsListing />

          <div className="relative mt-12 overflow-hidden rounded-2xl industrial-surface p-6 sm:mt-16 sm:rounded-3xl sm:p-10 lg:mt-20 lg:p-16">
            <div className="relative z-10 max-w-2xl">
              <h2 className="text-2xl font-bold text-ink-950 sm:text-3xl">Bulk Parts Sourcing</h2>
              <p className="mt-3 text-base text-ink-600 sm:mt-4 sm:text-lg">
                Managing a large-scale farm? Contact our procurement desk for bulk discounts on fans, PSUs, and hashboards.
              </p>
              <Button href="/contact" className="mt-6 w-full sm:mt-8 sm:w-auto" variant="secondary">
                Inquire for Bulk Pricing
              </Button>
            </div>
            <div className="pointer-events-none absolute right-[-10%] top-[-10%] hidden opacity-10 lg:block">
              <Settings2 className="h-96 w-96 text-ink-900" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
