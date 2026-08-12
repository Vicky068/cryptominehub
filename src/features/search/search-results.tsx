"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ProductCard } from "@/components/marketplace/product-card";
import { AccessoryCard } from "@/components/marketplace/accessory-card";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import type { ProductListItem } from "@/types/api";
import { mapProductToMiner } from "@/lib/mappers/frontend-miner-mapper";

export function SearchResults() {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(initialQ);
  const [results, setResults] = useState<ProductListItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setQuery(initialQ);
  }, [initialQ]);

  useEffect(() => {
    const q = query.trim();
    if (q.length < 2) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const url = new URL("/api/products", window.location.origin);
        url.searchParams.set("search", q);
        url.searchParams.set("limit", "48");
        const res = await fetch(url.toString());
        const json = await res.json();
        setResults(json.success ? json.data : []);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  const miners = results.filter((p) => p.productType === "MINER");
  const parts = results.filter((p) => p.productType !== "MINER");

  return (
    <div className="mx-auto max-w-7xl">
      <h1 className="text-3xl font-semibold text-ink-950">Search</h1>
      <p className="mt-2 text-sm text-ink-600">Find miners, parts, and accessories across the catalog.</p>

      <div className="mt-8 max-w-xl">
        <Input
          label="Search"
          placeholder="Name, brand, model…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {loading && <p className="mt-8 text-sm text-ink-500">Searching…</p>}

      {!loading && query.trim().length < 2 && (
        <p className="mt-8 text-sm text-ink-500">Enter at least 2 characters to search.</p>
      )}

      {!loading && query.trim().length >= 2 && results.length === 0 && (
        <div className="mt-8">
          <EmptyState title="No results" description={`Nothing matched “${query.trim()}”. Try another term.`} />
        </div>
      )}

      {miners.length > 0 && (
        <section className="mt-10">
          <h2 className="text-lg font-semibold text-ink-950">Miners ({miners.length})</h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {miners.map((product) => (
              <ProductCard key={product.id} miner={mapProductToMiner(product)} />
            ))}
          </div>
        </section>
      )}

      {parts.length > 0 && (
        <section className="mt-10">
          <h2 className="text-lg font-semibold text-ink-950">Parts & accessories ({parts.length})</h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {parts.map((product) => (
              <AccessoryCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
