"use client";

import { useState } from "react";
import { ResultViewer } from "./ResultViewer";
import { useSimResults } from "@/lib/results";
import { modeRange, type ResultMode } from "@/lib/meshes";

const MODES: { id: ResultMode; label: string; legend?: string }[] = [
  { id: "disp", label: "Displacement", legend: "|u| mm" },
  { id: "stress", label: "Stress", legend: "σ MPa" },
  { id: "axial", label: "Axial", legend: "N/A MPa" },
  { id: "mesh", label: "Mesh" },
];

// jet stops, top (max) to bottom (min)
const STOPS = ["#B4000E", "#FF5A00", "#F5D300", "#5EE38A", "#00B4F0", "#0A1E9C"];

const fmt = (v: number) => (Math.abs(v) >= 100 ? v.toFixed(0) : Math.abs(v) >= 10 ? v.toFixed(1) : v.toFixed(2));

export function HeroWindow() {
  const [mode, setMode] = useState<ResultMode>("disp");
  const s = useSimResults();
  const m = s?.main;
  const current = MODES.find((x) => x.id === mode)!;

  const range = m && mode !== "mesh" ? modeRange(m, mode) : null;
  const legendValues = range
    ? STOPS.map((_, i) => range[1] - ((range[1] - range[0]) * i) / (STOPS.length - 1))
    : [];

  const kpis: { label: string; value: string; unit: string }[] = [
    { label: "Max displacement", value: m ? (m.maxDisp * 1000).toFixed(2) : "—", unit: "mm" },
    { label: "Max stress", value: m ? m.maxStress.toFixed(2) : "—", unit: "MPa" },
    { label: "Roof drift", value: m ? `1/${(1 / m.drift).toFixed(0)}` : "—", unit: "" },
    { label: "Solved in", value: m ? m.solveMs.toFixed(0) : "—", unit: "ms" },
  ];

  return (
    <div className="min-w-0 flex-[1.3_1_520px] overflow-hidden rounded-[14px] border border-[#E2E5EA] bg-white shadow-[0_1px_2px_rgba(16,24,40,.04),0_12px_32px_-12px_rgba(16,24,40,.12)]">
      {/* title bar */}
      <div className="flex h-11 items-center gap-4 border-b border-rule-2 px-4 text-[13px]">
        <span className="hidden font-medium xl:inline">Kathmandu Structural Lab</span>
        <span className="hidden text-faint xl:inline">/</span>
        <div className="flex gap-1 overflow-x-auto" role="group" aria-label="Result view">
          {MODES.map((x) => (
            <button
              key={x.id}
              type="button"
              aria-pressed={mode === x.id}
              onClick={() => setMode(x.id)}
              className={`whitespace-nowrap rounded-md px-2.5 py-1 transition-colors ${
                mode === x.id ? "bg-chip font-medium text-fg" : "text-soft hover:text-fg"
              }`}
            >
              {x.label}
            </button>
          ))}
        </div>
        <span className="ml-auto flex shrink-0 items-center gap-1.5 text-xs text-[#15803D]">
          <span className={`h-1.5 w-1.5 rounded-full ${m ? "bg-[#16A34A]" : "animate-pulse bg-[#F59E0B]"}`} />
          {m ? "Solved" : "Solving"}
        </span>
      </div>

      <div className="flex">
        {/* tool rail */}
        <div className="hidden w-12 flex-col items-center gap-3.5 border-r border-rule-2 py-3 text-faint sm:flex" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 21V9l9-6 9 6v12M9 21v-7h6v7" /></svg>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 4h16v16H4zM4 12h16M12 4v16" /></svg>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 3v14M6 11l6 6 6-6M4 21h16" /></svg>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2457F5" strokeWidth="1.6"><path d="M3 12c3-6 6-6 9 0s6 6 9 0" /></svg>
        </div>

        {/* live viewport */}
        <div className="relative h-[340px] flex-1 md:h-[440px]">
          <ResultViewer
            theme="light"
            className="h-full"
            label="Live 3D finite element model of a five-storey frame. Drag to rotate."
            scene={{
              kind: "building",
              mode,
              deform: mode === "mesh" ? 0 : mode === "axial" ? 0.2 : 0.35,
              nodes: mode === "mesh",
              supports: mode === "mesh",
            }}
            yaw={-0.72}
            pitch={0.12}
            distance={2.55}
            fov={22}
            autoRotate
            interactive
            legend={false}
          />

          {range && (
            <div className="pointer-events-none absolute right-4 top-4 rounded-lg border border-rule bg-white/95 px-3 py-2.5 font-mono text-[11px] text-body">
              <div className="mb-1.5 font-sans font-medium text-fg">{current.legend}</div>
              <div className="grid grid-cols-[10px_auto] items-center gap-x-2 leading-4">
                {STOPS.map((c, i) => (
                  <div key={c} className="contents">
                    <i className="h-4" style={{ background: c }} />
                    <span>{fmt(legendValues[i])}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <span className="pointer-events-none absolute bottom-3 left-4 text-xs text-faint">
            Drag to rotate · deformation exaggerated
          </span>
        </div>
      </div>

      {/* KPIs */}
      <dl className="grid grid-cols-2 border-t border-rule-2 md:grid-cols-4">
        {kpis.map((k, i) => (
          <div
            key={k.label}
            className={`px-4 py-3.5 ${i % 2 === 0 ? "border-r border-rule-2" : ""} ${i < 2 ? "border-b border-rule-2 md:border-b-0" : ""} ${i === 1 ? "md:border-r" : ""}`}
          >
            <dt className="text-xs text-soft">{k.label}</dt>
            <dd className="mt-0.5 font-mono text-xl">
              {k.value} {k.unit && <span className="text-xs text-soft">{k.unit}</span>}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}