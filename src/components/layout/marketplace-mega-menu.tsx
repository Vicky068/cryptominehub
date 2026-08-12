"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronRight, Droplets } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { NavMenuLink } from "@/components/layout/nav-mega-menu";
import {
  MobileNavAccordion,
  MobileNavBackButton,
  MobileNavButton,
  MobileNavChevron,
  MobileNavRow,
} from "@/components/layout/mobile-nav";
import {
  MiningSolutionsMegaMenu,
  MiningSolutionsMobileNav,
} from "@/components/layout/mining-solutions-mega-menu";

type MarketplaceMegaMenuProps = {
  links: NavMenuLink[];
  view: "main" | "solutions";
  onOpenSolutions: () => void;
  onBack: () => void;
  onNavigate?: () => void;
};

export function MarketplaceMegaMenu({
  links,
  view,
  onOpenSolutions,
  onBack,
  onNavigate,
}: MarketplaceMegaMenuProps) {
  if (view === "solutions") {
    return (
      <div className="space-y-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold text-ink-600 transition hover:bg-slate-100 hover:text-ink-950"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Marketplace
        </button>
        <MiningSolutionsMegaMenu onNavigate={onNavigate} />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.15 }}
      className="w-[min(calc(100vw-2rem),36rem)] overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-xl"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {links.map((link) => (
          <Link
            key={link.href + link.label}
            href={link.href}
            onClick={onNavigate}
            className="group rounded-xl border border-slate-200 bg-white p-5 transition hover:border-slate-300 hover:bg-slate-50/80 hover:shadow-sm"
          >
            <p className="text-[15px] font-bold leading-snug text-ink-950 group-hover:text-brand-700">{link.label}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-500">{link.description}</p>
          </Link>
        ))}

        <button
          type="button"
          onClick={onOpenSolutions}
          className={cn(
            "group rounded-xl border-2 border-brand-200 bg-gradient-to-br from-brand-50 via-white to-profit-50/40 p-5 text-left transition",
            "hover:border-brand-400 hover:shadow-md sm:col-span-2",
          )}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-600 text-white shadow-sm">
                <Droplets className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[15px] font-bold leading-snug text-ink-950 group-hover:text-brand-700">
                  Mining Solutions
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">
                  Hydro cooling, immersion, air cooling, and power generation systems for commercial mining farms.
                </p>
              </div>
            </div>
            <ChevronRight className="mt-1 h-5 w-5 shrink-0 text-brand-600 transition group-hover:translate-x-0.5" />
          </div>
          <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-brand-600">Open solutions catalog</p>
        </button>
      </div>
    </motion.div>
  );
}

export function MarketplaceMobileSection({
  links,
  onNavigate,
}: {
  links: NavMenuLink[];
  onNavigate: () => void;
}) {
  const [showSolutions, setShowSolutions] = useState(false);

  if (showSolutions) {
    return (
      <div className="border-b border-slate-100">
        <MobileNavBackButton label="Marketplace" onClick={() => setShowSolutions(false)} />
        <MiningSolutionsMobileNav onNavigate={onNavigate} />
      </div>
    );
  }

  return (
    <MobileNavAccordion title="Marketplace" defaultOpen>
      {links.map((link) => (
        <MobileNavRow key={link.href + link.label} href={link.href} onNavigate={onNavigate}>
          {link.label}
        </MobileNavRow>
      ))}
      <MobileNavButton onClick={() => setShowSolutions(true)}>
        <span>Mining Solutions</span>
        <MobileNavChevron />
      </MobileNavButton>
    </MobileNavAccordion>
  );
}
