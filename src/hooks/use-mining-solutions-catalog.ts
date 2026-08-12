"use client";

import { useQuery } from "@tanstack/react-query";
import { miningSolutionsCatalog as fallbackCatalog } from "@/lib/mining-solutions-data";
import type { MiningSolutionsCatalog } from "@/types/mining-solutions";

async function fetchMiningSolutionsCatalog(): Promise<MiningSolutionsCatalog> {
  const res = await fetch("/api/mining-solutions/catalog");
  if (!res.ok) return fallbackCatalog;
  const data = (await res.json()) as MiningSolutionsCatalog;
  return data?.categories?.length ? data : fallbackCatalog;
}

export function useMiningSolutionsCatalog() {
  return useQuery({
    queryKey: ["mining-solutions-catalog"],
    queryFn: fetchMiningSolutionsCatalog,
    staleTime: 5 * 60 * 1000,
    placeholderData: fallbackCatalog,
    initialData: fallbackCatalog,
  });
}
