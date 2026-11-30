"use client";

import { useEffect, useState } from "react";
import { analyseBuilding } from "@/lib/building";
import { navierPlate } from "@/lib/plate";
import { sectionProps, solveFrame } from "@/lib/fem";

function runChecks() {
  const b = analyseBuilding();
  const plate = navierPlate({ a: 2, b: 1.5, t: 0.012, q: 20e3, E: 200e9, nu: 0.3, nx: 64, ny: 48 });
  const p = sectionProps(0.3, 0.5, 25e9, 0.2);
  const P = new Float64Array(12); P[8] = -10000;
  const c = solveFrame([{ x: 0, y: 0, z: 0 }, { x: 3, y: 0, z: 0 }], [{ a: 0, b: 1, p }],
    [Array(6).fill(true), Array(6).fill(false)], P);
  return { b, plate, fe: -c.u[8] * 1000, exact: (10000 * 27) / (3 * 25e9 * p.Iz) * 1000 };
}

export default function Home() {
  const [r, setR] = useState<ReturnType<typeof runChecks> | null>(null);
  useEffect(() => setR(runChecks()), []);

  if (!r) {
    return (
      <main className="band min-h-svh bg-night text-night-ink">
        <div className="wrap max-w-xl"><p>Solving…</p></div>
      </main>
    );
  }

  const rows: [string, string][] = [
    ["Free DOFs", `${r.b.freeDofs}`],
    ["Bandwidth", `${r.b.bandwidth}`],
    ["Max displacement", `${(r.b.maxDisp * 1000).toFixed(2)} mm`],
    ["Max combined stress", `${r.b.maxStress.toFixed(2)} MPa`],
    ["Roof drift ratio", `1/${(1 / r.b.drift).toFixed(0)}`],
    ["Equilibrium error", `${(r.b.equilibriumError / 1000).toFixed(4)} kN`],
    ["Solve time", `${r.b.solveMs.toFixed(0)} ms`],
    ["Plate centre deflection", `${(r.plate.maxW * 1000).toFixed(2)} mm`],
    ["Plate max von Mises", `${r.plate.maxStress.toFixed(1)} MPa`],
    ["Cantilever FE vs exact", `${r.fe.toFixed(5)} / ${r.exact.toFixed(5)} mm`],
  ];

  return (
    <main className="band min-h-svh bg-night text-night-ink">
      <div className="wrap max-w-xl">
        <h1 className="text-4xl font-extrabold">Solver check</h1>
        <table className="mt-6 w-full text-sm">
          <tbody>
            {rows.map(([k, v]) => (
              <tr key={k} className="border-b border-night-line">
                <td className="py-2 text-night-mute">{k}</td>
                <td className="py-2 text-right font-semibold">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}