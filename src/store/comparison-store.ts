"use client";

import { create } from "zustand";

type ComparisonState = {
  selected: string[];
  toggle: (slug: string) => void;
  clear: () => void;
};

export const useComparisonStore = create<ComparisonState>((set) => ({
  selected: ["bitmain-antminer-s21-pro", "iceriver-ks5l"],
  toggle: (slug) =>
    set((state) => ({
      selected: state.selected.includes(slug)
        ? state.selected.filter((item) => item !== slug)
        : [...state.selected.slice(-2), slug],
    })),
  clear: () => set({ selected: [] }),
}));
