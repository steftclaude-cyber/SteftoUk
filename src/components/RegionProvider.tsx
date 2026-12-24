"use client";

import { createContext, useContext, type ReactNode } from "react";
import { REGION_DATA, type RegionContent, type RegionKey } from "@/lib/regions";

interface RegionValue {
  region: RegionKey;
  uk: boolean;
  data: RegionContent;
}

/** The site shows its UK version only. The US texts stay in lib/regions.ts and lib/services.ts. */
const REGION: RegionKey = "uk";
const VALUE: RegionValue = { region: REGION, uk: true, data: REGION_DATA[REGION] };

const RegionContext = createContext<RegionValue>(VALUE);

export function RegionProvider({ children }: { children: ReactNode }) {
  return <RegionContext.Provider value={VALUE}>{children}</RegionContext.Provider>;
}

export function useRegion() {
  return useContext(RegionContext);
}
