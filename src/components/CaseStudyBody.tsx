"use client";

import { useSimResults } from "@/lib/results";
import { ResultViewer } from "./ResultViewer";

export function CaseStudyBody() {
  const s = useSimResults();
  if (!s) return <p className="mt-5 text-body">Solving the two models in your browser…</p>;
  const a = s.main, b = s.slender;

  const cards = [
    { label: "450 mm columns", stress: a.maxStress, drift: a.drift },
    { label: "350 mm columns", stress: b.maxStress, drift: b.drift },
  ];

  return (
    <>
      <p className="mt-5">
        This illustrative study uses the five-storey sample frame under gravity and a triangular lateral load. Only the column
        size changes.
      </p>

      <figure className="my-8">
        <ResultViewer
          theme="light"
          className="h-[300px] rounded-[14px] border border-rule md:h-[360px]"
          label="Two column sizes compared on one stress scale"
          scene={{ kind: "compare" }}
          interactive
        />
        <figcaption className="mt-3 text-[13px] text-soft">Both frames on one stress scale, solved live on this page.</figcaption>
      </figure>

      <div className="grid gap-4 sm:grid-cols-2">
        {cards.map((c) => (
          <div key={c.label} className="rounded-[14px] border border-rule px-5 py-4">
            <div className="text-sm font-medium">{c.label}</div>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-[13px] text-soft">
              <div>
                <dt>Peak stress</dt>
                <dd className="mt-0.5 font-mono text-lg text-fg">
                  {c.stress.toFixed(1)} <span className="text-xs text-soft">MPa</span>
                </dd>
              </div>
              <div>
                <dt>Roof drift</dt>
                <dd className="mt-0.5 font-mono text-lg text-fg">1/{(1 / c.drift).toFixed(0)}</dd>
              </div>
            </dl>
          </div>
        ))}
      </div>

      <p className="mt-8">
        With 450 mm columns, peak combined stress is {a.maxStress.toFixed(1)} MPa and roof drift is 1/{(1 / a.drift).toFixed(0)}.
        With 350 mm columns, stress rises to {b.maxStress.toFixed(1)} MPa and drift becomes 1/{(1 / b.drift).toFixed(0)}.
      </p>
      <p className="mt-5">
        In a project, both options would then go through the NBC 105:2020 drift check and the IS 456 and IS 13920 design in
        SIMULYTE, and the steel quantities would be compared before one is chosen.
      </p>
    </>
  );
}