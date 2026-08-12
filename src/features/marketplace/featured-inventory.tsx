"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { ProductCard } from "@/components/marketplace/product-card";
import { UsedCard } from "@/components/marketplace/used-card";
import { MarketplaceGridSkeleton } from "@/components/marketplace/marketplace-loading";
import { Button } from "@/components/ui/button";
import { useMinersPreview } from "@/hooks/use-miners";
import { fetchUsedMinersPage } from "@/lib/marketplace-client";

export function FeaturedNewMiners() {
  const { data: miners = [], isLoading, isError } = useMinersPreview(3);

  if (isLoading) {
    return <MarketplaceGridSkeleton count={3} />;
  }

  if (isError || !miners.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 px-6 py-12 text-center">
        <p className="text-base font-medium text-ink-950">No new miners to show yet</p>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-ink-600">
          Catalog data is loading from the database. Open the full marketplace or refresh the page.
        </p>
        <div className="mt-6 flex justify-center">
          <Button href="/buy-asic-miners">Browse new miners</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {miners.slice(0, 3).map((miner) => (
        <ProductCard key={miner.id ?? miner.slug} miner={miner} />
      ))}
    </div>
  );
}

export function FeaturedUsedMiners() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["used-miners", "featured"],
    queryFn: () => fetchUsedMinersPage(1, 3),
    staleTime: 5 * 60 * 1000,
  });
  const usedMiners = data?.items ?? [];

  if (isLoading) {
    return <MarketplaceGridSkeleton count={3} />;
  }

  if (isError || !usedMiners.length) {
    return (
      <div className="rounded-2xl border border-dashed border-amber-200 bg-amber-50/40 px-6 py-12 text-center max-lg:px-4 max-lg:py-10">
        <p className="text-base font-medium text-ink-950">No verified used listings yet</p>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-ink-600">
          Approved seller listings appear here after admin review. Browse the marketplace or list your hardware.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button href="/used-asic-miners" variant="secondary">
            Used marketplace
          </Button>
          <Button href="/sell-asic-miner-india">List your miner</Button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {usedMiners.slice(0, 3).map((miner) => (
          <UsedCard key={miner.usedSlug} miner={miner} />
        ))}
      </div>
      <p className="mt-8 text-center text-sm text-ink-500 sm:mt-10">
        <Link href="/used-asic-miners" className="font-semibold text-brand-600 hover:underline">
          View all verified used miners →
        </Link>
      </p>
    </>
  );
}
