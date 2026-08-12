"use client";

import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { UsedCard } from "@/components/marketplace/used-card";
import { Pagination } from "@/components/marketplace/pagination";
import { MarketplaceGridSkeleton } from "@/components/marketplace/marketplace-loading";
import { filterUsedMiners } from "@/lib/marketplace-client";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { usePagedUsedMiners } from "@/hooks/use-infinite-miners";

export function UsedMinerListing({ id }: { id?: string }) {
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("All brands");
  const [condition, setCondition] = useState("All conditions");
  const [country, setCountry] = useState("All countries");
  const [page, setPage] = useState(1);

  const filters = useMemo(
    () => ({ search, brand, condition, country, page }),
    [search, brand, condition, country, page],
  );

  const { data, isLoading, isError, isFetching } = usePagedUsedMiners(filters);

  const loaded = data?.items ?? [];
  const usedMiners = useMemo(
    () => filterUsedMiners(loaded, { search, brand, condition, country }),
    [loaded, search, brand, condition, country],
  );

  const total = data?.meta.total ?? usedMiners.length;
  const totalPages = data?.meta.totalPages ?? 1;
  const limit = data?.meta.limit ?? 12;

  const brands = useMemo(
    () => ["All brands", ...Array.from(new Set(loaded.map((m) => m.brand).filter(Boolean)))],
    [loaded],
  );
  const countries = useMemo(
    () => ["All countries", ...Array.from(new Set(loaded.map((m) => m.country).filter(Boolean)))],
    [loaded],
  );

  useEffect(() => {
    setPage(1);
  }, [search, brand, condition, country]);

  useEffect(() => {
    if (page > totalPages) setPage(Math.max(1, totalPages));
  }, [page, totalPages]);

  function resetFilters() {
    setSearch("");
    setBrand("All brands");
    setCondition("All conditions");
    setCountry("All countries");
    setPage(1);
  }

  function goToPage(nextPage: number) {
    setPage(nextPage);
    document.getElementById(id ?? "used-miner-listing")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const from = total === 0 ? 0 : (page - 1) * limit + 1;
  const to = Math.min(page * limit, total);

  return (
    <div id={id ?? "used-miner-listing"}>
      <div className="rounded-2xl border border-amber-100 bg-white p-4 shadow-sm">
        <div className="grid gap-3 lg:grid-cols-[1.3fr_1fr_1fr_1fr_auto]">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-ink-500" />
            <Input
              aria-label="Search used miners"
              placeholder="Search model, seller, location"
              className="pl-10"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <Select aria-label="Brand" options={brands} value={brand} onChange={(event) => setBrand(event.target.value)} />
          <Select
            aria-label="Condition"
            options={["All conditions", "Excellent", "Good", "Refurbished", "Parts only"]}
            value={condition}
            onChange={(event) => setCondition(event.target.value)}
          />
          <Select aria-label="Country" options={countries} value={country} onChange={(event) => setCountry(event.target.value)} />
          <Button variant="secondary" onClick={resetFilters}>
            Reset
          </Button>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ink-600">
          {isLoading ? "Loading listings…" : `Showing ${from}–${to} of ${total} verified used listings`}
          {isError && " (could not reach API)"}
          {!isLoading && isFetching ? " · Updating…" : ""}
        </p>
        <Button href="/sell-asic-miner-india" variant="secondary">
          Sell your miner
        </Button>
      </div>

      {isLoading ? (
        <MarketplaceGridSkeleton />
      ) : usedMiners.length ? (
        <>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {usedMiners.map((miner) => (
              <UsedCard key={miner.usedSlug || miner.id} miner={miner} />
            ))}
          </div>
          <Pagination page={page} totalPages={totalPages} onPageChange={goToPage} />
        </>
      ) : (
        <EmptyState
          title="No used listings match your filters"
          description="Try clearing filters or list your miner on the sell page."
        />
      )}
    </div>
  );
}
