"use client";

import { useSimResults } from "@/lib/results";

type Kind = "hero" | "intro" | "plate" | "compare";

export function SimCaption({ kind, className = "" }: { kind: Kind; className?: string }) {
  const s = useSimResults();
  if (!s) return <p className={className}>Solving…</p>;
  const m = s.main;
  const text = {
    hero: `Live result: five-storey RC frame (15 × 13.5 m, 16.4 m tall) under gravity and a ${(m.appliedLateral / 1000).toFixed(1)} kN triangular lateral load, solved in your browser. Slab colours use the exact Navier plate solution. Deformation is exaggerated for visibility; true values are in the tiles.`,
    intro: `Displacement under gravity plus lateral load, with the undeformed frame as faint lines. Largest true displacement ${(m.maxDisp * 1000).toFixed(2)} mm; roof drift ratio 1/${(1 / m.drift).toFixed(0)}.`,
    plate: `Simply supported steel plate 2.0 × 1.5 m, 12 mm thick, 20 kPa uniform pressure, solved by the Navier series. Peak von Mises stress ${s.plate.maxStress.toFixed(0)} MPa at the surface; centre deflection ${(s.plate.maxW * 1000).toFixed(1)} mm, drawn exaggerated.`,
    compare: `450 mm vs 350 mm columns on one stress scale: peak ${m.maxStress.toFixed(1)} vs ${s.slender.maxStress.toFixed(1)} MPa.`,
  }[kind];
  return <p className={className}>{text}</p>;
}