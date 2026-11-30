import {
  memberShape, memberStress, sectionProps, solveFrame,
  type Mat3, type Point, type Vec3,
} from "./fem";
import { navierPlate, type PlateResult } from "./plate";

export interface BuildingConfig {
  floors: number;
  baysX: number;
  baysY: number;
  length: number;        // m, X
  width: number;         // m, Y
  groundHeight: number;  // m
  storeyHeight: number;  // m
  column: number;        // m, square
  beam: [number, number];// m, width x depth
  slab: number;          // m
  lateralRoofKN: number; // triangular lateral load, kN at roof level (X)
}

export const sampleBuilding: BuildingConfig = {
  floors: 5, baysX: 3, baysY: 3, length: 15, width: 13.5,
  groundHeight: 3.6, storeyHeight: 3.2,
  column: 0.45, beam: [0.3, 0.45], slab: 0.125, lateralRoofKN: 60,
};

// Illustrative material and load assumptions
const E = 25e9, NU = 0.2, RHO = 2500, G = 9.81;
const SDL = 1500, LL = 3000;                 // N/m²
const CRACK_COL = 0.7, CRACK_BEAM = 0.35;    // cracked-section stiffness factors

export interface BuildingNode extends Point { id: number; level: number }

export interface MemberResult {
  type: "column" | "beam";
  a: number; b: number;
  l: Mat3;
  width: number; depth: number;
  disp: Vec3[];        // m, at 7 stations
  combined: number[];  // MPa
  axial: number[];     // MPa, tension +
  f: Float64Array;     // local end forces
}

export interface BuildingResult {
  config: BuildingConfig;
  nodes: BuildingNode[];
  slabs: [number, number, number, number][];
  members: MemberResult[];
  u: Float64Array;
  plate: PlateResult;
  maxStress: number;
  minAxial: number;
  maxDisp: number;     // m
  drift: number;       // roof drift ratio
  height: number;
  baseRx: number; baseRz: number;
  appliedLateral: number; totalGravity: number;
  equilibriumError: number;
  freeDofs: number; bandwidth: number; solveMs: number;
  bounds: { center: Vec3; size: number };
}

export function analyseBuilding(cfg: BuildingConfig = sampleBuilding): BuildingResult {
  const t0 = performance.now();
  const nx = cfg.baysX + 1, ny = cfg.baysY + 1;
  const dx = cfg.length / cfg.baysX, dy = cfg.width / cfg.baysY;
  const z = (k: number) => (k === 0 ? 0 : cfg.groundHeight + (k - 1) * cfg.storeyHeight);
  const id = (k: number, i: number, j: number) => k * nx * ny + j * nx + i;

  const nodes: BuildingNode[] = [];
  for (let k = 0; k <= cfg.floors; k++)
    for (let j = 0; j < ny; j++)
      for (let i = 0; i < nx; i++) nodes.push({ id: nodes.length, x: i * dx, y: j * dy, z: z(k), level: k });

  type Raw = { type: "column" | "beam"; a: number; b: number; width: number; depth: number; trib: number };
  const raw: Raw[] = [];
  const slabs: [number, number, number, number][] = [];
  for (let k = 1; k <= cfg.floors; k++) {
    for (let j = 0; j < ny; j++)
      for (let i = 0; i < nx; i++)
        raw.push({ type: "column", a: id(k - 1, i, j), b: id(k, i, j), width: cfg.column, depth: cfg.column, trib: 0 });
    for (let j = 0; j < ny; j++)
      for (let i = 0; i < cfg.baysX; i++)
        raw.push({ type: "beam", a: id(k, i, j), b: id(k, i + 1, j), width: cfg.beam[0], depth: cfg.beam[1],
          trib: ((j > 0 ? dy : 0) + (j < cfg.baysY ? dy : 0)) / 4 });
    for (let i = 0; i < nx; i++)
      for (let j = 0; j < cfg.baysY; j++)
        raw.push({ type: "beam", a: id(k, i, j), b: id(k, i, j + 1), width: cfg.beam[0], depth: cfg.beam[1],
          trib: ((i > 0 ? dx : 0) + (i < cfg.baysX ? dx : 0)) / 4 });
    for (let j = 0; j < cfg.baysY; j++)
      for (let i = 0; i < cfg.baysX; i++) slabs.push([id(k, i, j), id(k, i + 1, j), id(k, i + 1, j + 1), id(k, i, j + 1)]);
  }

  const q = cfg.slab * RHO * G + SDL + LL; // slab area load, N/m²
  const input = raw.map((m) => ({
    a: m.a, b: m.b,
    p: sectionProps(m.width, m.depth, E, NU, m.type === "column" ? CRACK_COL : CRACK_BEAM),
    w: [0, 0, -(RHO * m.width * m.depth * G + m.trib * q)] as Vec3,
  }));

  const fixed = nodes.map((n) => Array(6).fill(n.level === 0));
  const loads = new Float64Array(nodes.length * 6);
  const height = z(cfg.floors);
  let appliedLateral = 0;
  for (let k = 1; k <= cfg.floors; k++) {
    const level = nodes.filter((n) => n.level === k);
    const F = (cfg.lateralRoofKN * 1000 * z(k)) / height;
    appliedLateral += F;
    level.forEach((n) => (loads[n.id * 6] += F / level.length));
  }

  const res = solveFrame(nodes, input, fixed, loads);

  let maxStress = 0, minAxial = 0, maxDisp = 0;
  const members: MemberResult[] = res.elements.map((e, i) => {
    const { combined, axial } = memberStress(e, res.forces[i].f);
    const disp = memberShape(e, res.forces[i].ul);
    combined.forEach((v) => (maxStress = Math.max(maxStress, v)));
    axial.forEach((v) => (minAxial = Math.min(minAxial, v)));
    disp.forEach((d) => (maxDisp = Math.max(maxDisp, Math.hypot(...d))));
    return { type: raw[i].type, a: e.a, b: e.b, l: e.l, width: raw[i].width, depth: raw[i].depth,
      disp, combined, axial, f: res.forces[i].f };
  });

  const plate = navierPlate({ a: dx, b: dy, t: cfg.slab, q, E, nu: NU, nx: 8, ny: 8 });
  maxStress = Math.max(maxStress, plate.maxStress);

  let baseRx = 0, baseRz = 0, totalGravity = 0;
  nodes.forEach((n) => { if (n.level === 0) { baseRx += res.R[n.id * 6]; baseRz += res.R[n.id * 6 + 2]; } });
  res.elements.forEach((e) => (totalGravity += -(e.w?.[2] ?? 0) * e.L));

  const roof = nodes.filter((n) => n.level === cfg.floors);
  const drift = Math.max(...roof.map((n) => Math.abs(res.u[n.id * 6]))) / height;

  const mn: Vec3 = [Infinity, Infinity, Infinity], mx: Vec3 = [-Infinity, -Infinity, -Infinity];
  nodes.forEach((n) => [n.x, n.y, n.z].forEach((v, i) => { mn[i] = Math.min(mn[i], v); mx[i] = Math.max(mx[i], v); }));

  return {
    config: cfg, nodes, slabs, members, u: res.u, plate,
    maxStress, minAxial, maxDisp, drift, height,
    baseRx, baseRz, appliedLateral, totalGravity,
    equilibriumError: Math.max(Math.abs(baseRz - totalGravity), Math.abs(baseRx + appliedLateral)),
    freeDofs: res.freeDofs, bandwidth: res.bandwidth, solveMs: performance.now() - t0,
    bounds: { center: mn.map((v, i) => (v + mx[i]) / 2) as Vec3, size: Math.hypot(...mx.map((v, i) => v - mn[i])) },
  };
}