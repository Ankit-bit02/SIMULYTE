"use client";

import { useSyncExternalStore } from "react";
import { analyseBuilding, sampleBuilding, type BuildingResult } from "./building";
import { navierPlate, type PlateResult } from "./plate";

export interface SimResults {
  main: BuildingResult;      // sample frame, 450 mm columns
  slender: BuildingResult;   // same frame, 350 mm columns (for comparison)
  plate: PlateResult;        // steel plate 2.0 x 1.5 m, 12 mm, 20 kPa
}

let cache: SimResults | null = null;

function compute(): SimResults {
  if (!cache) {
    cache = {
      main: analyseBuilding(),
      slender: analyseBuilding({ ...sampleBuilding, column: 0.35 }),
      plate: navierPlate({ a: 2, b: 1.5, t: 0.012, q: 20e3, E: 200e9, nu: 0.3, nx: 64, ny: 48 }),
    };
  }
  return cache;
}

const subscribe = () => () => {};

/** null during server render, results in the browser. */
export function useSimResults(): SimResults | null {
  return useSyncExternalStore(subscribe, compute, () => null);
}