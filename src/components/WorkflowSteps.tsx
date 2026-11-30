"use client";

import { useState } from "react";
import { workflow } from "@/content/home";
import { ResultViewer, type ViewerScene } from "./ResultViewer";
import { ButtonLink } from "./ButtonLink";
import { useSimResults } from "@/lib/results";

const scenes: ViewerScene[] = [
  { kind: "building", mode: "plain", supports: true },
  { kind: "building", mode: "material" },
  { kind: "building", mode: "plain", supports: true, loads: true },
  { kind: "building", mode: "stress", deform: 0.8 },
  { kind: "compare" },
];

export function WorkflowSteps() {
  const [i, setI] = useState(3);
  const s = useSimResults();
  const step = workflow[i];

  function onKey(e: React.KeyboardEvent) {
    if (e.key === "ArrowRight") setI((v) => (v + 1) % workflow.length);
    if (e.key === "ArrowLeft") setI((v) => (v + workflow.length - 1) % workflow.length);
  }

  return (
    <>
      <div role="tablist" aria-label="Workflow" onKeyDown={onKey}
        className="mt-7 grid grid-cols-[repeat(5,minmax(130px,1fr))] gap-2 overflow-x-auto pb-1">
        {workflow.map((w, k) => (
          <button key={w.title} role="tab" type="button" aria-selected={k === i} tabIndex={k === i ? 0 : -1} onClick={() => setI(k)}
            className={`min-h-11 rounded-2xl border p-4 text-left transition-colors ${k === i ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink"}`}>
            <b className="block font-display text-[17px]">{k + 1}. {w.title}</b>
            <span className={`text-[13px] ${k === i ? "text-[#c3c9d1]" : "text-mute"}`}>{w.short}</span>
          </button>
        ))}
      </div>

      <div className="mt-5 grid items-center gap-[clamp(28px,5vw,72px)] md:grid-cols-2">
        <ResultViewer className="h-[400px] rounded-[18px]" label={`Workflow step: ${step.title}`} scene={scenes[i]} />
        <div>
          <h3 className="text-[28px] font-bold">{step.title}</h3>
          <p className="mt-3 max-w-[60ch] text-[19px]">{step.detail}</p>
          {i === 4 && s && (
            <p className="mt-3 text-mute">
              Peak combined stress {s.main.maxStress.toFixed(1)} MPa with 450 mm columns, {s.slender.maxStress.toFixed(1)} MPa with
              350 mm columns. Roof drift ratio 1/{(1 / s.main.drift).toFixed(0)} vs 1/{(1 / s.slender.drift).toFixed(0)}.
            </p>
          )}
          <ButtonLink href="/products" className="mt-6">See it in the platform</ButtonLink>
        </div>
      </div>
    </>
  );
}