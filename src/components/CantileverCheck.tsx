"use client";

import { useMemo, useState } from "react";
import { sectionProps, solveFrame } from "@/lib/fem";
import { h2 } from "@/lib/ui";

const E = 25e9;
const fields = [
  { id: "L", label: "Length L", unit: "m", step: 0.1, min: 0.5, max: 20 },
  { id: "P", label: "Tip load P", unit: "kN", step: 1, min: 0.1, max: 5000 },
  { id: "b", label: "Width b", unit: "mm", step: 10, min: 50, max: 2000 },
  { id: "h", label: "Depth h", unit: "mm", step: 10, min: 50, max: 3000 },
] as const;
type Key = (typeof fields)[number]["id"];

type CheckResult =
  | { ok: false; error: string }
  | { ok: true; fe: number; exact: number; diff: number };

export function CantileverCheck() {
  const [v, setV] = useState<Record<Key, string>>({ L: "3", P: "10", b: "300", h: "500" });

  const result = useMemo((): CheckResult => {
    const n = Object.fromEntries(fields.map((f) => [f.id, Number(v[f.id])])) as Record<Key, number>;
    const bad = fields.find((f) => !Number.isFinite(n[f.id]) || n[f.id] < f.min || n[f.id] > f.max);
    if (bad) return { ok: false, error: `${bad.label} must be between ${bad.min} and ${bad.max} ${bad.unit}.` };

    const L = n.L, P = n.P * 1000, b = n.b / 1000, h = n.h / 1000;
    const p = sectionProps(b, h, E, 0.2);
    const loads = new Float64Array(12);
    loads[8] = -P;
    try {
      const r = solveFrame([{ x: 0, y: 0, z: 0 }, { x: L, y: 0, z: 0 }], [{ a: 0, b: 1, p }],
        [Array(6).fill(true), Array(6).fill(false)], loads);
      const fe = -r.u[8] * 1000;
      const exact = ((P * L ** 3) / (3 * E * p.Iz)) * 1000;
      return { ok: true, fe, exact, diff: (Math.abs(fe - exact) / exact) * 100 };
    } catch {
      return { ok: false, error: "The solver could not solve this model." };
    }
  }, [v]);

  const fmt = (x: number) => x.toFixed(4);

  const rows: [string, string, string][] = [
    ["Finite element solver", result.ok ? fmt(result.fe) : "—", "mm"],
    ["Beam theory, PL³/3EI", result.ok ? fmt(result.exact) : "—", "mm"],
  ];

  return (
    <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
      <div>
        <h2 className={h2}>Checked against exact answers</h2>
        <p className="mt-4 max-w-[52ch] text-body">
          For a cantilever with a tip load, beam theory gives the exact deflection δ = PL³ / 3EI. Change the inputs and the solver
          on this page re-runs the model, so you can compare the two numbers.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-5">
          {fields.map((f) => (
            <label key={f.id} className="grid gap-1.5 text-sm font-medium">
              <span>
                {f.label} <span className="font-normal text-soft">({f.unit})</span>
              </span>
              <input
                type="number"
                inputMode="decimal"
                step={f.step}
                min={f.min}
                max={f.max}
                value={v[f.id]}
                onChange={(e) => setV((s) => ({ ...s, [f.id]: e.target.value }))}
                className="w-full rounded-lg border border-field bg-white px-3.5 py-2.5 font-mono text-[15px] outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20"
              />
            </label>
          ))}
        </div>
        {!result.ok && <p role="alert" className="mt-4 text-[13px] text-red-700">{result.error}</p>}
      </div>

      <div className="overflow-hidden rounded-[14px] border border-rule bg-white">
        <div className="flex items-center justify-between border-b border-rule-2 px-6 py-4">
          <h3 className="font-semibold">Tip deflection</h3>
          <span className="flex items-center gap-1.5 text-xs text-[#15803D]">
            <span className="size-1.5 rounded-full bg-[#16A34A]" /> Live
          </span>
        </div>
        <dl>
          {rows.map(([k, val, u]) => (
            <div key={k} className="flex items-baseline justify-between gap-4 border-b border-chip px-6 py-4">
              <dt className="text-[15px] text-body">{k}</dt>
              <dd className="font-mono text-xl">
                {val} <span className="text-xs text-soft">{u}</span>
              </dd>
            </div>
          ))}
          <div className="flex items-baseline justify-between gap-4 px-6 py-4">
            <dt className="text-[15px] text-body">Difference</dt>
            <dd className={`font-mono text-xl ${result.ok ? "text-[#15803D]" : ""}`}>
              {result.ok ? (result.diff < 1e-6 ? "< 0.000001 %" : `${result.diff.toFixed(6)} %`) : "—"}
            </dd>
          </div>
        </dl>
        <p className="border-t border-rule-2 bg-subtle px-6 py-3 text-[13px] text-soft">
          E = 25 GPa. The frame element is exact for this case, so the values agree to rounding error.
        </p>
      </div>
    </div>
  );
}