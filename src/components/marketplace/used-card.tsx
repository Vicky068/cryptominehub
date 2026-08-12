"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, ShieldCheck, TimerReset } from "lucide-react";
import { CatalogImage } from "@/components/marketplace/catalog-image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatCurrency, formatMoneyDaily } from "@/lib/utils";
import type { UsedMiner } from "@/types/miner";

export function UsedCard({ miner }: { miner: UsedMiner }) {
  const href = `/used-miner/${encodeURIComponent(miner.usedSlug)}`;

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
      <Card className="overflow-hidden border-amber-100/80 bg-gradient-to-b from-white to-amber-50/25 transition duration-300 hover:-translate-y-1 hover:border-amber-200 hover:shadow-card">
        <Link href={href} className="relative block">
          <CatalogImage
            src={miner.image}
            alt={miner.name}
            className="aspect-[4/3]"
            imageClassName="transition duration-500 hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/32 via-transparent to-amber-50/10" />
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            <Badge tone="amber">Used</Badge>
            <Badge tone="green">
              <ShieldCheck className="mr-1 h-3 w-3" /> Verified seller
            </Badge>
          </div>
          <div className="absolute bottom-4 left-4 rounded-lg bg-white/92 px-3 py-2 text-sm font-semibold text-ink-950 shadow-sm backdrop-blur">
            {miner.condition}
          </div>
        </Link>
        <div className="p-5">
          <p className="text-sm font-medium text-ink-500">{miner.seller}</p>
          <Link href={href} className="mt-1 block text-lg font-semibold text-ink-950 hover:text-brand-600">
            {miner.name}
          </Link>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge>{miner.condition}</Badge>
            <Badge tone="blue">{miner.quantity} units</Badge>
          </div>
          <div className="mt-5 grid gap-3 text-sm text-ink-600">
            <span className="flex items-center gap-2">
              <TimerReset className="h-4 w-4 text-brand-600" /> Runtime: {miner.runtime}
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-brand-600" /> {miner.location}
            </span>
          </div>
          <div className="mt-5 grid grid-cols-2 rounded-xl border border-amber-100 bg-white p-3">
            <div>
              <p className="text-xs text-ink-500">Expected price</p>
              <p className="mt-1 font-semibold text-ink-950">{formatCurrency(miner.expectedPrice)}</p>
            </div>
            <div>
              <p className="text-xs text-ink-500">Net profit/day</p>
              <p className="mt-1 font-semibold text-profit-700">{formatMoneyDaily(miner.profitDay)}</p>
            </div>
          </div>
          <Button href={href} variant="secondary" className="mt-5 w-full">
            Contact seller
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}
