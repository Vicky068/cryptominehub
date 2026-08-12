"use client";

import { useEffect, useMemo, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { CatalogAddPart } from "@/features/admin/catalog-add-part";
import { Pagination } from "@/components/marketplace/pagination";
import { MarketplaceGridSkeleton } from "@/components/marketplace/marketplace-loading";
import { PartsCatalogGrid } from "@/features/parts/parts-catalog-grid";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import type { PartsSortOption } from "@/lib/marketplace-client";
import { usePagedParts, usePartsFacets } from "@/hooks/use-infinite-miners";

const CATEGORY_LABELS: Record<string, string> = {
  PSU: "Power Supply",
  FAN: "Miner Fans",
  CABLE: "Power Cord / Cable",
  CONTROL_BOARD: "Control Board",
  HASHBOARD: "Hashboard",
  HYDRO_PART: "Hydro / Cooling Parts",
  ACCESSORY: "Accessories",
};

function toCategoryLabel(value: string) {
  return CATEGORY_LABELS[value] ?? value.replace(/_/g, " ");
}

function fromCategoryLabel(label: string, categories: string[]) {
  if (label === "All categories") return "All categories";
  const byLabel = categories.find((c) => toCategoryLabel(c) === label);
  return byLabel ?? label;
}

export function PartsListing({ id }: { id?: string }) {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("All brands");
  const [category, setCategory] = useState("All categories");
  const [sort, setSort] = useState<PartsSortOption>("Newest");
  const [page, setPage] = useState(1);

  const { data: facets } = usePartsFacets();
  const { data, isLoading, isError, isFetching } = usePagedParts({
    search,
    brand,
    category,
    sort,
    page,
  });

  const products = data?.items ?? [];
  const total = data?.meta.total ?? 0;
  const totalPages = data?.meta.totalPages ?? 1;
  const limit = data?.meta.limit ?? 12;

  const brands = useMemo(() => ["All brands", ...(facets?.brands ?? [])], [facets]);
  const facetCategories = facets?.categories ?? [];

  const categoryOptions = useMemo(
    () => ["All categories", ...facetCategories.map(toCategoryLabel)],
    [facetCategories],
  );

  useEffect(() => {
    setPage(1);
  }, [search, brand, category, sort]);

  useEffect(() => {
    if (page > totalPages) setPage(Math.max(1, totalPages));
  }, [page, totalPages]);

  function resetFilters() {
    setSearch("");
    setBrand("All brands");
    setCategory("All categories");
    setSort("Newest");
    setPage(1);
  }

  function goToPage(nextPage: number) {
    setPage(nextPage);
    document.getElementById(id ?? "hardware-catalog")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const from = total === 0 ? 0 : (page - 1) * limit + 1;
  const to = Math.min(page * limit, total);

  return (
    <div id={id ?? "hardware-catalog"} className="scroll-mt-24">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="grid gap-3 lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto]">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-ink-500" />
            <Input
              aria-label="Search parts"
              placeholder="Search by name, brand, or model"
              className="pl-10"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <Select
            aria-label="Brand"
            options={brands}
            value={brand}
            onChange={(event) => setBrand(event.target.value)}
          />
          <Select
            aria-label="Category"
            options={categoryOptions}
            value={category === "All categories" ? "All categories" : toCategoryLabel(category)}
            onChange={(event) => setCategory(fromCategoryLabel(event.target.value, facetCategories))}
          />
          <Select
            aria-label="Sort"
            options={["Newest", "Lowest price", "Highest price", "Name A-Z"]}
            value={sort}
            onChange={(event) => setSort(event.target.value as PartsSortOption)}
          />
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" onClick={resetFilters}>
              Reset
            </Button>
            <CatalogAddPart
              onCreated={() => {
                void queryClient.invalidateQueries({ queryKey: ["parts", "paged"] });
                void queryClient.invalidateQueries({ queryKey: ["parts-facets"] });
              }}
            />
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ink-600">
          {isLoading ? "Loading parts…" : `Showing ${from}–${to} of ${total} parts`}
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
        <div className="mt-6">
          <MarketplaceGridSkeleton />
        </div>
      ) : products.length ? (
        <div className="mt-6">
          <PartsCatalogGrid products={products} />
          <Pagination page={page} totalPages={totalPages} onPageChange={goToPage} />
        </div>
      ) : (
        <div className="mt-6">
          <EmptyState
            title="No parts match your filters"
            description="Try clearing filters or searching by brand, category, or model name."
          />
        </div>
      )}
    </div>
  );
}
