"use client";

import { useEffect, useState } from "react";
import { ProductCard } from "@/components/marketplace/product-card";
import { UsedCard } from "@/components/marketplace/used-card";
import { Pagination } from "@/components/marketplace/pagination";
import { MarketplaceGridSkeleton } from "@/components/marketplace/marketplace-loading";
import { EmptyState } from "@/components/ui/empty-state";
import { Section } from "@/components/ui/section";
import type { ResolvedBrand } from "@/lib/brand-aliases";
import type { UsedMiner } from "@/types/miner";
import { usePagedMiners } from "@/hooks/use-infinite-miners";

const PAGE_SIZE = 12;

export function BrandMarketplace({
  slug,
  resolved,
  usedMiners,
}: {
  slug: string;
  resolved: ResolvedBrand;
  usedMiners: UsedMiner[];
}) {
  const [newPage, setNewPage] = useState(1);
  const [usedPage, setUsedPage] = useState(1);

  const { data, isLoading, isError, isFetching } = usePagedMiners({
    search: "",
    brand: "All brands",
    brandIn: resolved.brands,
    algorithm: "All algorithms",
    sort: "Newest",
    page: newPage,
  });

  const miners = data?.items ?? [];
  const total = data?.meta.total ?? 0;
  const totalPages = data?.meta.totalPages ?? 1;
  const limit = data?.meta.limit ?? PAGE_SIZE;

  const usedTotal = usedMiners.length;
  const usedTotalPages = Math.max(1, Math.ceil(usedTotal / PAGE_SIZE) || 1);
  const usedSlice = usedMiners.slice((usedPage - 1) * PAGE_SIZE, usedPage * PAGE_SIZE);

  useEffect(() => {
    setNewPage(1);
    setUsedPage(1);
  }, [slug]);

  useEffect(() => {
    if (newPage > totalPages) setNewPage(Math.max(1, totalPages));
  }, [newPage, totalPages]);

  useEffect(() => {
    if (usedPage > usedTotalPages) setUsedPage(Math.max(1, usedTotalPages));
  }, [usedPage, usedTotalPages]);

  function goToNewPage(page: number) {
    setNewPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goToUsedPage(page: number) {
    setUsedPage(page);
    document.getElementById("brand-used-listings")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const from = total === 0 ? 0 : (newPage - 1) * limit + 1;
  const to = Math.min(newPage * limit, total);
  const usedFrom = usedTotal === 0 ? 0 : (usedPage - 1) * PAGE_SIZE + 1;
  const usedTo = Math.min(usedPage * PAGE_SIZE, usedTotal);

  return (
    <>
      <Section
        className="bg-slate-50"
        eyebrow="Miner brand"
        title={resolved.label}
        description={`Explore new and used ${resolved.label} mining hardware with procurement-ready specifications and profitability indicators.`}
      />

      <Section title="New miners">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-ink-600">
            {isLoading ? "Loading miners…" : `Showing ${from}–${to} of ${total} new miners`}
            {isError && " (could not reach API)"}
            {!isLoading && isFetching ? " · Updating…" : ""}
          </p>
          {!isLoading && totalPages > 1 && (
            <p className="text-sm text-ink-500">
              Page {newPage} of {totalPages}
            </p>
          )}
        </div>

        {isLoading ? (
          <MarketplaceGridSkeleton />
        ) : miners.length ? (
          <>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {miners.map((miner) => (
                <ProductCard key={miner.slug} miner={miner} />
              ))}
            </div>
            <Pagination page={newPage} totalPages={totalPages} onPageChange={goToNewPage} />
          </>
        ) : (
          <EmptyState
            title="No new inventory right now"
            description="Request a sourcing quote and the procurement desk can help locate inventory."
          />
        )}
      </Section>

      <div id="brand-used-listings">
        <Section className="bg-slate-50" title="Used listings">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-ink-600">
              {usedTotal
                ? `Showing ${usedFrom}–${usedTo} of ${usedTotal} used listings`
                : "No used listings yet"}
            </p>
            {usedTotalPages > 1 && (
              <p className="text-sm text-ink-500">
                Page {usedPage} of {usedTotalPages}
              </p>
            )}
          </div>

          {usedSlice.length ? (
            <>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {usedSlice.map((miner) => (
                  <UsedCard key={miner.usedSlug} miner={miner} />
                ))}
              </div>
              <Pagination page={usedPage} totalPages={usedTotalPages} onPageChange={goToUsedPage} />
            </>
          ) : (
            <EmptyState
              title="No verified used listings"
              description="Verified sellers are added as condition reports are approved."
            />
          )}
        </Section>
      </div>
    </>
  );
}
