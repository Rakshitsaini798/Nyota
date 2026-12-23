"use client";

import { createContext, use, useState, type ReactNode } from "react";
import type { Occasion } from "@/content/videos";

type Filter = Occasion | "All";

const FilterContext = createContext<[Filter, (f: Filter) => void]>(["All", () => {}]);

/** Lets the occasions list set the filter on the templates further down. */
export function OccasionFilterProvider({ children }: { children: ReactNode }) {
  const state = useState<Filter>("All");
  return <FilterContext value={state}>{children}</FilterContext>;
}

export const useOccasionFilter = () => use(FilterContext);
