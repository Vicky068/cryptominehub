"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { Modal } from "@/components/ui/modal";
import { PaymentQrImage } from "@/components/ui/payment-qr-image";
import type { ProductListItem } from "@/types/api";
import { formatCurrency } from "@/lib/utils";

import { resolveProductImageUrl } from "@/lib/product-image";

type SearchDialogProps = {
  open: boolean;
  onClose: () => void;
};

function productHref(product: ProductListItem) {
  if (product.productType === "MINER") return `/miner/${product.slug}`;
  return `/parts/${product.slug}`;
}

export function SearchDialog({ open, onClose }: SearchDialogProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<ProductListItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setResults([]);
      return;
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;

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
        url.searchParams.set("limit", "12");
        const res = await fetch(url.toString());
        const json = await res.json();
        if (json.success) setResults(json.data);
        else setResults([]);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query, open]);

  function goToAllResults() {
    const q = query.trim();
    if (!q) return;
    onClose();
    router.push(`/search?q=${encodeURIComponent(q)}`);
  }

  return (
    <Modal open={open} onClose={onClose} title="Search catalog" description="Find miners, parts, and accessories.">
      <div className="space-y-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <input
            type="search"
            autoFocus
            placeholder="Search by name, brand, or model…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && query.trim().length >= 2) goToAllResults();
            }}
            className="h-11 w-full rounded-lg border border-line bg-white pl-10 pr-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-50"
          />
        </div>

        {query.trim().length < 2 && (
          <p className="text-sm text-ink-500">Type at least 2 characters to search.</p>
        )}

        {loading && <p className="text-sm text-ink-500">Searching…</p>}

        {!loading && query.trim().length >= 2 && results.length === 0 && (
          <p className="text-sm text-ink-500">No products found for &ldquo;{query.trim()}&rdquo;.</p>
        )}

        {results.length > 0 && (
          <ul className="max-h-[50vh] space-y-1 overflow-y-auto">
            {results.map((product) => {
              const imageSrc = resolveProductImageUrl(product.image, product.images);
              return (
                <li key={product.id}>
                  <Link
                    href={productHref(product)}
                    onClick={onClose}
                    className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-slate-50"
                  >
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-line bg-white">
                      <PaymentQrImage src={imageSrc} alt="" className="h-full w-full object-cover" size={48} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-ink-950">{product.name}</p>
                      <p className="text-xs text-ink-500">
                        {product.brand} · {product.productType === "MINER" ? "Miner" : "Parts"}
                      </p>
                    </div>
                    {product.discountedPrice != null || product.price != null ? (
                      <span className="shrink-0 text-sm font-semibold text-ink-950">
                        {formatCurrency(product.discountedPrice ?? product.price!)}
                      </span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}

        {query.trim().length >= 2 && (
          <button
            type="button"
            onClick={goToAllResults}
            className="w-full rounded-lg border border-line py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-50"
          >
            View all results for &ldquo;{query.trim()}&rdquo;
          </button>
        )}
      </div>
    </Modal>
  );
}
