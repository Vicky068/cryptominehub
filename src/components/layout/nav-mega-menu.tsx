"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { MobileNavAccordion, MobileNavRow } from "@/components/layout/mobile-nav";

export type NavMenuLink = {
  label: string;
  href: string;
  description: string;
};

export type NavMenuKey = "marketplace" | "mining" | "crypto";

type NavMenuTriggerProps = {
  label: string;
  menuKey: NavMenuKey;
  activeMenu: NavMenuKey | null;
  onOpen: (key: NavMenuKey) => void;
};

export function NavMenuTrigger({ label, menuKey, activeMenu, onOpen }: NavMenuTriggerProps) {
  const isOpen = activeMenu === menuKey;

  return (
    <button
      type="button"
      onMouseEnter={() => onOpen(menuKey)}
      className={cn(
        "flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition",
        isOpen ? "bg-slate-100 text-ink-950" : "text-ink-600 hover:text-ink-950",
      )}
      aria-expanded={isOpen}
    >
      {label}
      <ChevronDown className={cn("h-4 w-4 transition-transform", isOpen && "rotate-180")} />
    </button>
  );
}

type NavMegaMenuPanelProps = {
  links: NavMenuLink[];
  columns: 2 | 4;
};

export function NavMegaMenuPanel({ links, columns }: NavMegaMenuPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.15 }}
      className={cn(
        "overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-xl",
        columns === 4 ? "w-[min(calc(100vw-2rem),52rem)]" : "w-[min(calc(100vw-2rem),28rem)]",
      )}
    >
      <div
        className={cn(
          "grid gap-3",
          columns === 4
            ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
            : "grid-cols-1 sm:grid-cols-2",
        )}
      >
        {links.map((link) => (
          <Link
            key={link.href + link.label}
            href={link.href}
            className="group rounded-xl border border-slate-200 bg-white p-5 transition hover:border-slate-300 hover:bg-slate-50/80 hover:shadow-sm"
          >
            <p className="text-[15px] font-bold leading-snug text-ink-950 group-hover:text-brand-700">
              {link.label}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-500">{link.description}</p>
          </Link>
        ))}
      </div>
    </motion.div>
  );
}

export function NavMobileSection({
  title,
  links,
  onNavigate,
}: {
  title: string;
  links: NavMenuLink[];
  onNavigate: () => void;
}) {
  return (
    <MobileNavAccordion title={title}>
      {links.map((link) => (
        <MobileNavRow key={link.href + link.label} href={link.href} onNavigate={onNavigate}>
          {link.label}
        </MobileNavRow>
      ))}
    </MobileNavAccordion>
  );
}
