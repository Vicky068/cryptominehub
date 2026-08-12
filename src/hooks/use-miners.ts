"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchMinersPage, fetchMinerBySlug, fetchUsedMinersPage, fetchUsedMinerById } from "@/lib/marketplace-client";
import { api } from "@/lib/api-client";

export function useMinersPreview(limit = 3) {
  return useQuery({
    queryKey: ["miners", "preview", limit],
    queryFn: async () => {
      const result = await fetchMinersPage(1, limit, { category: "MINER", sort: "Sort by profit" });
      return result.items;
    },
    staleTime: 5 * 60 * 1000,
  });
}

export function useMiners() {
  return useMinersPreview(6);
}

export function useMiner(slug: string) {
  return useQuery({
    queryKey: ["miner", slug],
    queryFn: () => fetchMinerBySlug(slug),
    enabled: !!slug,
  });
}

export function useUsedMiners() {
  return useQuery({
    queryKey: ["used-miners"],
    queryFn: async () => {
      const result = await fetchUsedMinersPage(1, 48);
      return result.items;
    },
  });
}

export function useUsedMiner(listingId: string) {
  return useQuery({
    queryKey: ["used-miner", listingId],
    queryFn: () => fetchUsedMinerById(listingId),
    enabled: !!listingId,
  });
}

export function useAdminStats() {
  return useQuery({
    queryKey: ["admin-stats"],
    queryFn: () => api.admin.stats(),
  });
}

export function useCreateListing() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: unknown) => api.listings.create(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["used-miners"] });
    },
  });
}
