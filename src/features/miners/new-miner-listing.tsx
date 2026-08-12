"use client";

import { useEffect, useMemo, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { CatalogAddMiner } from "@/features/admin/catalog-add-miner";
import { ProductCard } from "@/components/marketplace/product-card";
import { Pagination } from "@/components/marketplace/pagination";
import { MarketplaceGridSkeleton } from "@/components/marketplace/marketplace-loading";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import type { MinerSortOption } from "@/lib/marketplace-client";
import { useMinerFacets, usePagedMiners } from "@/hooks/use-infinite-miners";

export function NewMinerListing({ id }: { id?: string }) {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("All brands");
  const [algorithm, setAlgorithm] = useState("All algorithms");
  const [sort, setSort] = useState<MinerSortOption>("Sort by profit");
  const [page, setPage] = useState(1);

  const { data: facets } = useMinerFacets();

  const { data, isLoading, isError, isFetching } = usePagedMiners({
    search,
    brand,
    algorithm,
    sort,
    page,
  });

  const miners = data?.items ?? [];
  const total = data?.meta.total ?? 0;
  const totalPages = data?.meta.totalPages ?? 1;

  const brands = useMemo(() => ["All brands", ...(facets?.brands ?? [])], [facets]);
  const algorithms = useMemo(() => ["All algorithms", ...(facets?.algorithms ?? [])], [facets]);

  useEffect(() => {
    setPage(1);
  }, [search, brand, algorithm, sort]);

  useEffect(() => {
    if (page > totalPages) setPage(Math.max(1, totalPages));
  }, [page, totalPages]);

  function resetFilters() {
    setSearch("");
    setBrand("All brands");
    setAlgorithm("All algorithms");
    setSort("Sort by profit");
    setPage(1);
  }

  function goToPage(nextPage: number) {
    setPage(nextPage);
    document.getElementById(id ?? "new-miner-listing")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const from = total === 0 ? 0 : (page - 1) * (data?.meta.limit ?? 12) + 1;
  const to = Math.min(page * (data?.meta.limit ?? 12), total);

  return (
    <div id={id ?? "new-miner-listing"}>
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="grid gap-3 lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto]">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-ink-500" />
            <Input
              aria-label="Search miners"
              placeholder="Search model, brand, algorithm"
              className="pl-10"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <Select aria-label="Brand" options={brands} value={brand} onChange={(event) => setBrand(event.target.value)} />
          <Select aria-label="Algorithm" options={algorithms} value={algorithm} onChange={(event) => setAlgorithm(event.target.value)} />
          <Select
            aria-label="Sort"
            options={["Sort by profit", "Lowest price", "Highest hashrate", "Fastest ROI", "Newest"]}
            value={sort}
            onChange={(event) => setSort(event.target.value as MinerSortOption)}
          />
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" onClick={resetFilters}>
              Reset
            </Button>
            <CatalogAddMiner
              onCreated={() => {
                void queryClient.invalidateQueries({ queryKey: ["miners", "paged"] });
                void queryClient.invalidateQueries({ queryKey: ["miner-facets"] });
              }}
            />
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ink-600">
          {isLoading ? "Loading miners…" : `Showing ${from}–${to} of ${total} new miners`}
          {isError && " (could not reach API)"}
          {!isLoading && isFetching ? " · Updating…" : ""}
        </p>
        {!isLoading && totalPages > 1 && (
          <p className="text-sm text-ink-500">
            Page {page} of {totalPages}
          </p>
        )}
      </div>

      {isLoading ? (
        <MarketplaceGridSkeleton />
      ) : miners.length ? (
        <>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {miners.map((miner) => (
              <ProductCard key={miner.id ?? miner.slug} miner={miner} />
            ))}
          </div>
          <Pagination page={page} totalPages={totalPages} onPageChange={goToPage} />
        </>
      ) : (
        <EmptyState
          title="No miners match your filters"
          description="Try clearing filters or searching by brand, algorithm, or model name."
        />
      )}
    </div>
  );
}
