"use client";

import { keepPreviousData, useInfiniteQuery, useQuery } from "@tanstack/react-query";
import {
  fetchMinerFacets,
  fetchMinersPage,
  fetchPartsFacets,
  fetchPartsPage,
  fetchUsedMinersPage,
  type ListingQueryFilters,
  type MinerSortOption,
  type PartsQueryFilters,
  type PartsSortOption,
  type ProductQueryFilters,
} from "@/lib/marketplace-client";

const PAGE_SIZE = 12;

export function useMinerFacets() {
  return useQuery({
    queryKey: ["miner-facets"],
    queryFn: fetchMinerFacets,
    staleTime: 5 * 60 * 1000,
  });
}

export function usePartsFacets() {
  return useQuery({
    queryKey: ["parts-facets"],
    queryFn: fetchPartsFacets,
    staleTime: 5 * 60 * 1000,
  });
}

export function usePagedParts(filters: {
  search: string;
  brand: string;
  category: string;
  sort: PartsSortOption;
  page: number;
}) {
  const queryFilters: PartsQueryFilters = {
    search: filters.search,
    brand: filters.brand,
    category: filters.category,
    sort: filters.sort,
  };

  return useQuery({
    queryKey: ["parts", "paged", filters.page, queryFilters],
    queryFn: () => fetchPartsPage(filters.page, PAGE_SIZE, queryFilters),
    placeholderData: keepPreviousData,
  });
}

export function usePagedMiners(filters: {
  search: string;
  brand: string;
  algorithm: string;
  sort: MinerSortOption;
  page: number;
  brandIn?: string[];
}) {
  const queryFilters: ProductQueryFilters = {
    search: filters.search,
    brand: filters.brand,
    brandIn: filters.brandIn,
    algorithm: filters.algorithm,
    sort: filters.sort,
    category: "MINER",
  };

  return useQuery({
    queryKey: ["miners", "paged", filters.page, queryFilters],
    queryFn: () => fetchMinersPage(filters.page, PAGE_SIZE, queryFilters),
    placeholderData: keepPreviousData,
  });
}

export function usePagedUsedMiners(filters: {
  search: string;
  brand: string;
  condition: string;
  country: string;
  page: number;
}) {
  const queryFilters: ListingQueryFilters = {
    search: filters.search,
    brand: filters.brand,
    condition: filters.condition,
    country: filters.country,
  };

  return useQuery({
    queryKey: ["used-miners", "paged", filters.page, queryFilters],
    queryFn: () => fetchUsedMinersPage(filters.page, PAGE_SIZE),
    placeholderData: keepPreviousData,
  });
}

export function useInfiniteMiners(filters: {
  search: string;
  brand: string;
  algorithm: string;
  sort: MinerSortOption;
}) {
  const queryFilters: ProductQueryFilters = {
    search: filters.search,
    brand: filters.brand,
    algorithm: filters.algorithm,
    sort: filters.sort,
    category: "MINER",
  };

  return useInfiniteQuery({
    queryKey: ["miners", "infinite", queryFilters],
    queryFn: ({ pageParam }) => fetchMinersPage(pageParam, PAGE_SIZE, queryFilters),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.meta;
      return page < totalPages ? page + 1 : undefined;
    },
  });
}

export function useInfiniteUsedMiners(filters: {
  search: string;
  brand: string;
  condition: string;
  country: string;
}) {
  return useInfiniteQuery({
    queryKey: ["used-miners", "infinite", filters],
    queryFn: ({ pageParam }) => fetchUsedMinersPage(pageParam, PAGE_SIZE),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.meta;
      return page < totalPages ? page + 1 : undefined;
    },
  });
}
