import type { BuildingResult } from "./building";
import type { PlateResult } from "./plate";
import type { Vec3 } from "./fem";
import { jet } from "./colormap";

export type ResultMode = "stress" | "disp" | "axial" | "mesh" | "plain" | "material";

export interface BuildingMeshOptions {
  mode: ResultMode;
  deform?: number;          // 1 = deformation drawn at 7.5% of model size
  range?: [number, number]; // shared colour range (for comparisons)
  maxDispRef?: number;      // shared deformation reference (m)
  offsetX?: number;         // shift model along X (m)
  meshLines?: boolean;      // draw every element ring and plate cell
}

export interface MeshData {
  positions: Float32Array;
  colors: Float32Array;
  lines: Float32Array;
  ghost: Float32Array;
  nodes: Vec3[];
  supports: Vec3[];
  loadOrigins: Vec3[];
}

export function modeRange(r: BuildingResult, mode: ResultMode): [number, number] {
  if (mode === "stress") return [0, r.maxStress];
  if (mode === "axial") return [r.minAxial, 0];
  if (mode === "disp") return [0, r.maxDisp * 1000 * 1.05];
  return [0, 1];
}

type RGB = [number, number, number];

export function buildingMesh(r: BuildingResult, o: BuildingMeshOptions): MeshData {
  const { nodes, u, members, slabs, plate, bounds } = r;
  const c = bounds.center, dx = o.offsetX ?? 0;
  const sf = o.deform ? (o.deform * 0.075 * bounds.size) / (o.maxDispRef ?? r.maxDisp) : 0;
  const range = o.range ?? modeRange(r, o.mode);
  const P = (x: number, y: number, z: number): Vec3 => [x - c[0] + dx, z, -(y - c[1])];
  const color = (v: number): RGB => jet((v - range[0]) / (range[1] - range[0] || 1));
  const grey: RGB = o.mode === "mesh" ? [0.42, 0.48, 0.56] : [0.62, 0.68, 0.75];

  const pos: number[] = [], col: number[] = [], lin: number[] = [], ghost: number[] = [];
  const quad = (A: Vec3, B: Vec3, C: Vec3, D: Vec3, ca: RGB, cb: RGB, cc: RGB, cd: RGB) => {
    pos.push(...A, ...B, ...C, ...A, ...C, ...D);
    col.push(...ca, ...cb, ...cc, ...ca, ...cc, ...cd);
  };

  // members: rectangular tubes along the deformed centreline
  for (const m of members) {
    const a = nodes[m.a], b = nodes[m.b], l = m.l, hy = m.depth / 2, hz = m.width / 2;
    const rings: Vec3[][] = [], cs: RGB[] = [];
    for (let k = 0; k <= 6; k++) {
      const s = k / 6, d = m.disp[k];
      const cx = a.x + (b.x - a.x) * s + sf * d[0];
      const cy = a.y + (b.y - a.y) * s + sf * d[1];
      const cz = a.z + (b.z - a.z) * s + sf * d[2];
      rings.push(
        ([[1, 1], [-1, 1], [-1, -1], [1, -1]] as const).map(([p, q]) =>
          P(cx + l[1][0] * p * hy + l[2][0] * q * hz, cy + l[1][1] * p * hy + l[2][1] * q * hz, cz + l[1][2] * p * hy + l[2][2] * q * hz),
        ),
      );
      cs.push(
        o.mode === "stress" ? color(m.combined[k])
        : o.mode === "axial" ? color(m.axial[k])
        : o.mode === "disp" ? color(Math.hypot(...d) * 1000)
        : o.mode === "material" ? (m.type === "column" ? [0.23, 0.51, 0.96] : [0.08, 0.72, 0.65])
        : grey,
      );
    }
    for (let k = 0; k < 6; k++)
      for (let j = 0; j < 4; j++) {
        const j2 = (j + 1) % 4;
        quad(rings[k][j], rings[k + 1][j], rings[k + 1][j2], rings[k][j2], cs[k], cs[k + 1], cs[k + 1], cs[k]);
      }
    const step = o.meshLines ? 1 : 3;
    for (let k = 0; k <= 6; k += step)
      for (let j = 0; j < 4; j++) lin.push(...rings[k][j], ...rings[k][(j + 1) % 4]);
    ghost.push(...P(a.x, a.y, a.z), ...P(b.x, b.y, b.z));
  }

  // slabs: bilinear frame displacement + exact plate deflection
  const n = plate.nx;
  for (const s of slabs) {
    const C = s.map((i) => nodes[i]);
    const U = s.map((i) => [u[i * 6], u[i * 6 + 1], u[i * 6 + 2]]);
    const G: Vec3[] = [], GC: RGB[] = [];
    for (let j = 0; j <= n; j++)
      for (let i = 0; i <= n; i++) {
        const fa = i / n, fb = j / n;
        const wts = [(1 - fa) * (1 - fb), fa * (1 - fb), fa * fb, (1 - fa) * fb];
        const X = [0, 1, 2].map((d) => wts.reduce((acc, w, q) => acc + w * [C[q].x, C[q].y, C[q].z][d], 0));
        const D = [0, 1, 2].map((d) => wts.reduce((acc, w, q) => acc + w * U[q][d], 0));
        const idx = j * (n + 1) + i;
        D[2] -= plate.w[idx];
        G.push(P(X[0] + sf * D[0], X[1] + sf * D[1], X[2] + sf * D[2] + 0.13));
        GC.push(
          o.mode === "stress" ? color(plate.vonMises[idx])
          : o.mode === "disp" ? color(Math.hypot(D[0], D[1], D[2]) * 1000)
          : o.mode === "axial" ? [0.35, 0.42, 0.52]
          : o.mode === "mesh" ? [0.3, 0.36, 0.44]
          : [0.55, 0.6, 0.67],
        );
      }
    for (let j = 0; j < n; j++)
      for (let i = 0; i < n; i++) {
        const q = j * (n + 1) + i;
        quad(G[q], G[q + 1], G[q + n + 2], G[q + n + 1], GC[q], GC[q + 1], GC[q + n + 2], GC[q + n + 1]);
      }
    const st = o.meshLines ? 1 : 2;
    for (let j = 0; j <= n; j += st) for (let i = 0; i < n; i++) lin.push(...G[j * (n + 1) + i], ...G[j * (n + 1) + i + 1]);
    for (let i = 0; i <= n; i += st) for (let j = 0; j < n; j++) lin.push(...G[j * (n + 1) + i], ...G[(j + 1) * (n + 1) + i]);
  }

  const xMin = Math.min(...nodes.map((nd) => nd.x));
  return {
    positions: new Float32Array(pos),
    colors: new Float32Array(col),
    lines: new Float32Array(lin),
    ghost: new Float32Array(ghost),
    nodes: nodes.map((nd) => P(nd.x + sf * u[nd.id * 6], nd.y + sf * u[nd.id * 6 + 1], nd.z + sf * u[nd.id * 6 + 2])),
    supports: nodes.filter((nd) => nd.level === 0).map((nd) => P(nd.x, nd.y, -0.09)),
    loadOrigins: nodes.filter((nd) => nd.level > 0 && nd.x === xMin).map((nd) => P(nd.x - 2.6, nd.y, nd.z)),
  };
}

export function plateMesh(p: PlateResult, field: "stress" | "deflection", exaggeration = 1) {
  const n = p.nx, m = p.ny;
  const sc = (0.12 / (p.maxW || 1)) * exaggeration;
  const range: [number, number] = field === "deflection" ? [0, p.maxW * 1000] : [0, p.maxStress];
  const at = (i: number, j: number): Vec3 => [(i / n - 0.5) * p.a, -p.w[j * (n + 1) + i] * sc, (j / m - 0.5) * p.b];
  const val = (i: number, j: number) => (field === "deflection" ? p.w[j * (n + 1) + i] * 1000 : p.vonMises[j * (n + 1) + i]);
  const col = (i: number, j: number) => jet((val(i, j) - range[0]) / (range[1] - range[0]));
  const pos: number[] = [], cols: number[] = [], lin: number[] = [];
  for (let j = 0; j < m; j++)
    for (let i = 0; i < n; i++) {
      const A = at(i, j), B = at(i + 1, j), C = at(i + 1, j + 1), D = at(i, j + 1);
      pos.push(...A, ...B, ...C, ...A, ...C, ...D);
      cols.push(...col(i, j), ...col(i + 1, j), ...col(i + 1, j + 1), ...col(i, j), ...col(i + 1, j + 1), ...col(i, j + 1));
    }
  for (let j = 0; j <= m; j++) for (let i = 0; i < n; i++) lin.push(...at(i, j), ...at(i + 1, j));
  for (let i = 0; i <= n; i++) for (let j = 0; j < m; j++) lin.push(...at(i, j), ...at(i, j + 1));
  return { positions: new Float32Array(pos), colors: new Float32Array(cols), lines: new Float32Array(lin), range };
}