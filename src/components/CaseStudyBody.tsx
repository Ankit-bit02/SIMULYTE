"use client";

import { useSimResults } from "@/lib/results";

export function CaseStudyBody() {
  const s = useSimResults();
  if (!s) return <p className="text-[17px]">Solving the two models in your browser…</p>;
  const a = s.main, b = s.slender;
  const paras = [
    "This illustrative study uses the five-storey sample frame under gravity and a triangular lateral load. Only the column size changes.",
    `With 450 mm columns, the solver on this page gives a peak combined stress of ${a.maxStress.toFixed(1)} MPa and a roof drift ratio of 1/${(1 / a.drift).toFixed(0)}.`,
    `With 350 mm columns, peak stress rises to ${b.maxStress.toFixed(1)} MPa and the drift ratio becomes 1/${(1 / b.drift).toFixed(0)}.`,
    "These are linear elastic results for teaching, not a design check. A real design also checks code drift limits, member capacity and detailing.",
  ];
  return <>{paras.map((p) => <p key={p} className="mt-4 text-[17px] leading-relaxed">{p}</p>)}</>;
}