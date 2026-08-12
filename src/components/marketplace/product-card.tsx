"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Cpu, Heart, Truck, Zap } from "lucide-react";
import { AddToCartButton } from "@/components/ecommerce/add-to-cart-button";
import { CatalogImage } from "@/components/marketplace/catalog-image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatCurrency, formatMoneyDaily } from "@/lib/utils";
import type { Miner } from "@/types/miner";

export function ProductCard({ miner }: { miner: Miner }) {
  const href = `/miner/${encodeURIComponent(miner.slug)}`;

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
      <Card className="group overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-brand-100 hover:shadow-card">
        <Link href={href} className="relative block">
          <CatalogImage
            src={miner.image}
            alt={miner.name}
            className="aspect-[4/3]"
            imageClassName="transition duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/28 via-transparent to-white/10" />
          <div className="absolute left-4 top-4 flex gap-2">
            <Badge tone="blue">New</Badge>
            <Badge tone={miner.availability === "In stock" ? "green" : "amber"}>{miner.availability}</Badge>
          </div>
          <button
            type="button"
            className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center rounded-lg bg-white/92 text-ink-500 shadow-sm backdrop-blur transition hover:text-brand-600"
            aria-label={`Save ${miner.name}`}
          >
            <Heart className="h-4 w-4" />
          </button>
        </Link>
        <div className="p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-brand-600">{miner.brand}</p>
              <Link href={href} className="mt-1 block text-lg font-semibold text-ink-950 hover:text-brand-600">{miner.name}</Link>
            </div>
            <span className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 bg-white text-ink-500 transition group-hover:border-brand-200 group-hover:text-brand-600">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
            <Metric icon={<Zap />} label="Hashrate" value={miner.hashrate} />
            <Metric icon={<Cpu />} label="Algorithm" value={miner.algorithm} />
          </div>
          <div className="mt-5 grid grid-cols-1 gap-2 rounded-xl border border-slate-200 bg-gradient-to-b from-slate-50 to-white p-3 text-center min-[420px]:grid-cols-3">
            <div>
              <p className="text-xs text-ink-500">Profit/day</p>
              <p className="mt-1 text-sm font-semibold text-profit-700">{formatMoneyDaily(miner.profitDay)}</p>
            </div>
            <div>
              <p className="text-xs text-ink-500">ROI</p>
              <p className="mt-1 text-sm font-semibold text-ink-950">{miner.roiMonths} mo</p>
            </div>
            <div>
              <p className="text-xs text-ink-500">Power</p>
              <p className="mt-1 text-sm font-semibold text-ink-950">{miner.power} W</p>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs font-medium text-ink-600">
            <Truck className="h-4 w-4 text-brand-600" />
            Freight quote available at checkout
          </div>
          <div className="mt-5 grid grid-cols-[1fr_auto] gap-2">
            <AddToCartButton miner={miner} className="w-full" />
            <Button href={href} variant="secondary" className="w-11 px-0" aria-label={`View ${miner.name}`}>
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

function Metric({ icon, label, value }: { icon: React.ReactElement; label: string; value: string }) {
  return (
    <div className="rounded-lg border border-slate-100 bg-slate-50/80 p-3">
      <div className="flex items-center gap-2 text-xs text-ink-500">{icon}<span>{label}</span></div>
      <p className="mt-1 font-semibold text-ink-950">{value}</p>
    </div>
  );
}
