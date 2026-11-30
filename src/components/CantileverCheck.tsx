"use client";

import { useMemo, useState } from "react";
import { sectionProps, solveFrame } from "@/lib/fem";

const E = 25e9;
const fields = [
  { id: "L", label: "Length L (m)", step: 0.1, min: 0.5, max: 20 },
  { id: "P", label: "Tip load P (kN)", step: 1, min: 0.1, max: 5000 },
  { id: "b", label: "Width b (mm)", step: 10, min: 50, max: 2000 },
  { id: "h", label: "Depth h (mm)", step: 10, min: 50, max: 3000 },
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
    if (bad) return { ok: false, error: `${bad.label} must be between ${bad.min} and ${bad.max}.` };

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

  const fmt = (x: number) => `${x.toFixed(4)} mm`;

  return (
    <div className="grid items-start gap-[clamp(28px,5vw,72px)] md:grid-cols-2">
      <div>
        <h2 className="text-[clamp(30px,4vw,52px)] font-bold">Checked against exact answers</h2>
        <p className="mt-4 text-[17px]">
          For a cantilever with a tip load, beam theory gives the exact deflection δ = PL³ / 3EI. Change the inputs: the finite element
          solver on this page assembles and solves the model, and you can compare the two numbers.
        </p>
        <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-4">
          {fields.map((f) => (
            <label key={f.id} className="grid gap-1.5 text-[15px] font-medium">
              {f.label}
              <input type="number" inputMode="decimal" step={f.step} min={f.min} max={f.max} value={v[f.id]}
                onChange={(e) => setV((s) => ({ ...s, [f.id]: e.target.value }))}
                className="w-full rounded-xl border border-line bg-white px-3.5 py-3 text-base" />
            </label>
          ))}
        </div>
        {!result.ok && <p role="alert" className="mt-3 text-[13px] text-red-700">{result.error}</p>}
      </div>

      <div className="rounded-[18px] border border-line bg-white p-[26px]">
        <table className="w-full border-collapse text-[15px]">
          <thead>
            <tr>
              <th className="border-b border-line py-3 text-left text-sm font-semibold text-mute">Quantity</th>
              <th className="border-b border-line py-3 text-right text-sm font-semibold text-mute">Value</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border-b border-line py-3">Finite element solver</td>
              <td className="whitespace-nowrap border-b border-line py-3 text-right font-semibold">{result.ok ? fmt(result.fe) : "—"}</td>
            </tr>
            <tr>
              <td className="border-b border-line py-3">Beam theory, PL³/3EI</td>
              <td className="whitespace-nowrap border-b border-line py-3 text-right font-semibold">{result.ok ? fmt(result.exact) : "—"}</td>
            </tr>
            <tr>
              <td className="py-3">Difference</td>
              <td className="py-3 text-right font-semibold">
                {result.ok ? (result.diff < 1e-6 ? "< 0.000001 %" : `${result.diff.toFixed(6)} %`) : "—"}
              </td>
            </tr>
          </tbody>
        </table>
        <p className="mt-3 text-[13px] text-mute">E = 25 GPa. The frame element is exact for this case, so the two values agree to rounding error.</p>
      </div>
    </div>
  );
}