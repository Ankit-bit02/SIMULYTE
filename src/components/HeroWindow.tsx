"use client";

import { useState } from "react";
import { ResultViewer } from "./ResultViewer";
import { SeismicChart } from "./SeismicChart";
import { SimCaption } from "./SimCaption";
import { useSimResults } from "@/lib/results";
import type { ResultMode } from "@/lib/meshes";

const MODES: { id: ResultMode; label: string; field: string }[] = [
  { id: "disp", label: "Displacement", field: "Displacement" },
  { id: "stress", label: "Stress", field: "Combined stress" },
  { id: "axial", label: "Axial", field: "Axial stress" },
  { id: "mesh", label: "Mesh", field: "Mesh" },
];

export function HeroWindow() {
  const [mode, setMode] = useState<ResultMode>("disp");
  const s = useSimResults();
  const m = s?.main;

  const status: [string, string][] = [
    ["Solver", "Direct stiffness"],
    ["Factorisation", "Cholesky"],
    ["Elements", m ? `${m.members.length}` : "—"],
    ["Nodes", m ? `${m.nodes.length}` : "—"],
    ["Free DOFs", m ? `${m.freeDofs}` : "—"],
    ["Bandwidth", m ? `${m.bandwidth}` : "—"],
    ["Equilibrium error", m ? `${(m.equilibriumError / 1000).toFixed(1)} kN` : "—"],
  ];
  const kpis: [string, string, string][] = [
    ["Max displacement", m ? (m.maxDisp * 1000).toFixed(2) : "—", "mm"],
    ["Max combined stress", m ? m.maxStress.toFixed(2) : "—", "MPa"],
    ["Roof drift ratio", m ? `1/${(1 / m.drift).toFixed(0)}` : "—", ""],
    ["Solve time", m ? m.solveMs.toFixed(0) : "—", "ms"],
  ];

  const pressed = (id: ResultMode) => (mode === id ? "bg-[#17233a] text-white" : "text-[#8ea0b3] hover:text-white");

  return (
    <>
      <div className="mt-[clamp(36px,5vw,60px)] overflow-hidden rounded-[18px] border border-night-line bg-[#080d15] text-left text-[12.5px] text-[#c9d3de]">
        {/* title bar */}
        <div className="flex h-11 items-center gap-3.5 border-b border-night-line bg-[#0a111b] px-3.5">
          <span className="flex gap-1.5">
            {[0, 1, 2].map((i) => <i key={i} className="size-2.5 rounded-full bg-[#26354a]" />)}
          </span>
          <span className="hidden font-semibold text-white sm:inline">Kathmandu Structural Lab</span>
          <div className="flex gap-0.5 overflow-x-auto" role="group" aria-label="Result view">
            {MODES.map((x) => (
              <button key={x.id} type="button" aria-pressed={mode === x.id} onClick={() => setMode(x.id)}
                className={`min-h-8 whitespace-nowrap rounded-md px-2.5 font-medium ${pressed(x.id)}`}>
                {x.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid min-h-[470px] grid-cols-1 md:grid-cols-[minmax(0,1fr)_210px] lg:grid-cols-[210px_minmax(0,1fr)_210px]">
          {/* left: status */}
          <aside className="hidden border-r border-night-line p-3.5 lg:block">
            <p className="mb-2 text-[11.5px] font-semibold text-[#7d8fa3]">Simulation status</p>
            <div className="flex justify-between border-b border-[#121c2a] py-1.5">
              <span>Status</span>
              <span className="flex items-center gap-1.5 font-semibold text-[#4ade80]">
                <i className="size-2 rounded-full bg-[#22c55e]" />{m ? "Completed" : "Solving"}
              </span>
            </div>
            {status.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-2 border-b border-[#121c2a] py-1.5">
                <span>{k}</span><b className="whitespace-nowrap font-medium text-white">{v}</b>
              </div>
            ))}
            <p className="mb-1 mt-4 text-[11.5px] font-semibold text-[#7d8fa3]">Seismic response, oscillator (mm)</p>
            <SeismicChart compact />
          </aside>

          {/* viewport */}
          <div className="relative h-[360px] md:h-[470px]">
            <ResultViewer
              className="h-full"
              label="Live 3D finite element model of a five-storey frame. Drag to rotate."
              scene={{ kind: "building", mode, deform: mode === "mesh" ? 0 : mode === "axial" ? 0.2 : 0.35, nodes: mode === "mesh", supports: mode === "mesh" }}
              yaw={-0.72} pitch={0.12} distance={2.55} fov={22}
              autoRotate interactive legend={mode !== "mesh"}
            />
            <span className="pointer-events-none absolute bottom-3 left-3.5 text-xs text-[#8ea0b3]">
              Drag to rotate · deformation slightly exaggerated
            </span>
          </div>

          {/* right: scene explorer */}
          <aside className="hidden border-l border-night-line p-3.5 md:block">
            <p className="mb-2 text-[11.5px] font-semibold text-[#7d8fa3]">Scene explorer</p>
            <div className="text-[#a9b8c8]">
              <div className="px-1.5 py-1">▾ Frame model</div>
              {["Geometry", "Mesh", "Materials", "Boundary conditions", "Loads", "Results"].map((t) => (
                <div key={t} className="py-1 pl-5 pr-1.5">{t}</div>
              ))}
            </div>
            <p className="mb-2 mt-4 text-[11.5px] font-semibold text-[#7d8fa3]">Result fields</p>
            {MODES.map((x) => (
              <button key={x.id} type="button" aria-pressed={mode === x.id} onClick={() => setMode(x.id)}
                className={`flex min-h-[34px] w-full items-center gap-2 rounded-md px-2 text-left ${pressed(x.id)}`}>
                <i className={`size-2.5 rounded-sm ${x.id === "mesh" ? "bg-slate-500" : "bg-gradient-to-r from-blue-900 via-lime-500 to-red-600"}`} />
                {x.field}
              </button>
            ))}
          </aside>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 gap-2.5 border-t border-night-line p-3 md:grid-cols-4">
          {kpis.map(([k, v, u]) => (
            <div key={k} className="rounded-xl border border-night-line bg-[#0c1420] px-3.5 py-3">
              <span className="block text-xs text-[#7d8fa3]">{k}</span>
              <b className="whitespace-nowrap font-display text-2xl font-bold text-white">{v}</b>
              {u && <small className="ml-1 text-xs text-[#7d8fa3]">{u}</small>}
            </div>
          ))}
        </div>

        {/* workflow strip */}
        <div className="flex items-center gap-2.5 overflow-x-auto whitespace-nowrap border-t border-night-line px-4 py-3">
          {["Model", "Simulation", "Post-process", "Reports"].map((t, i) => (
            <span key={t} className="contents">
              {i > 0 && <em className="h-px min-w-6 flex-1 bg-[#22324a]" />}
              <span className="flex items-center gap-2 text-[#8ea0b3]">
                <b className={`grid size-[26px] place-items-center rounded-full border font-semibold text-white ${i === 1 ? "border-brand bg-brand" : "border-[#2a3b52]"}`}>{i + 1}</b>
                {t}
              </span>
            </span>
          ))}
        </div>
      </div>
      <SimCaption kind="hero" className="mt-2.5 text-[13px] text-[#7d8fa3]" />
    </>
  );
}