"use client";

import Link from "next/link";
import { ChevronDown, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function MobileNavRow({
  href,
  onNavigate,
  children,
  className,
}: {
  href: string;
  onNavigate: () => void;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className={cn(
        "flex min-h-10 w-full items-center px-3 py-2 text-[13px] font-medium leading-snug text-ink-700 transition active:bg-slate-50",
        className,
      )}
    >
      <span className="line-clamp-2">{children}</span>
    </Link>
  );
}

export function MobileNavButton({
  onClick,
  children,
  className,
}: {
  onClick: () => void;
  children: ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex min-h-10 w-full items-center justify-between gap-2 px-3 py-2 text-left text-[13px] font-medium leading-snug text-ink-700 transition active:bg-slate-50",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function MobileNavAccordion({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-slate-100">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex min-h-11 w-full items-center justify-between px-3 py-2.5 text-left text-sm font-semibold text-ink-950"
        aria-expanded={open}
      >
        <span>{title}</span>
        <ChevronDown className={cn("h-4 w-4 shrink-0 text-ink-400 transition-transform", open && "rotate-180")} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="space-y-0.5 bg-slate-50/90 pb-1 pt-0.5">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function MobileNavBackButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mb-1 flex min-h-9 w-full items-center gap-1.5 px-3 py-2 text-left text-xs font-semibold text-brand-600"
    >
      <ChevronRight className="h-3.5 w-3.5 rotate-180" />
      {label}
    </button>
  );
}

export function MobileNavChevron() {
  return <ChevronRight className="h-3.5 w-3.5 shrink-0 text-ink-400" />;
}
