// 3D Euler–Bernoulli frame finite element solver (direct stiffness method, banded Cholesky)

export type Vec3 = [number, number, number];
export type Mat3 = [Vec3, Vec3, Vec3];
export interface Point { x: number; y: number; z: number }

export interface SectionProps {
  A: number; Iy: number; Iz: number; J: number;
  E: number; G: number; Sy: number; Sz: number;
}

export interface ElementInput {
  a: number;            // start node index
  b: number;            // end node index
  p: SectionProps;
  w?: Vec3;             // uniform load in global axes, N/m
}

export interface SolvedElement extends ElementInput {
  L: number;
  l: Mat3;              // rows: local x, y, z unit vectors in global coords
  k: Float64Array[];    // 12x12 local stiffness
  wl: Vec3;             // uniform load in local axes
  Q: number[];          // equivalent nodal loads, local
  dofs: number[];
}

export interface FemResult {
  u: Float64Array;      // nodal displacements (6 per node)
  R: Float64Array;      // nodal residual / reaction forces
  elements: SolvedElement[];
  forces: { ul: Float64Array; f: Float64Array }[]; // local end displacements and forces
  freeDofs: number;
  bandwidth: number;
}

export const DOF_NAMES = ["Ux", "Uy", "Uz", "Rx", "Ry", "Rz"] as const;

export class SingularMatrixError extends Error {
  constructor(public node: number, public dof: number) {
    super(`Singular stiffness matrix at node ${node} (${DOF_NAMES[dof]}): the structure is unstable or unsupported.`);
  }
}

/** Rectangular section. b = width (local z), h = depth (local y). */
export function sectionProps(b: number, h: number, E: number, nu: number, stiffnessFactor = 1): SectionProps {
  const a = Math.max(b, h), c = Math.min(b, h);
  return {
    A: b * h,
    Iz: (b * h ** 3) / 12 * stiffnessFactor,
    Iy: (h * b ** 3) / 12 * stiffnessFactor,
    J: a * c ** 3 * (1 / 3 - 0.21 * (c / a) * (1 - c ** 4 / (12 * a ** 4))),
    E,
    G: E / (2 * (1 + nu)),
    Sz: (b * h * h) / 6,
    Sy: (h * b * b) / 6,
  };
}

function localAxes(p: Point, q: Point): { L: number; l: Mat3 } {
  const d: Vec3 = [q.x - p.x, q.y - p.y, q.z - p.z];
  const L = Math.hypot(...d);
  const x = d.map((v) => v / L) as Vec3;
  const ref: Vec3 = Math.abs(x[2]) > 0.999 ? [1, 0, 0] : [0, 0, 1];
  const dot = ref[0] * x[0] + ref[1] * x[1] + ref[2] * x[2];
  let y = ref.map((v, i) => v - dot * x[i]) as Vec3;
  const n = Math.hypot(...y);
  y = y.map((v) => v / n) as Vec3;
  const z: Vec3 = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]];
  return { L, l: [x, y, z] };
}

function localStiffness(p: SectionProps, L: number): Float64Array[] {
  const k = Array.from({ length: 12 }, () => new Float64Array(12));
  const s = (i: number, j: number, v: number) => { k[i][j] = v; k[j][i] = v; };
  const { E, G, A, Iy, Iz, J } = p;
  const a = (E * A) / L, t = (G * J) / L;
  const z1 = (12 * E * Iz) / L ** 3, z2 = (6 * E * Iz) / L ** 2, z3 = (4 * E * Iz) / L, z4 = (2 * E * Iz) / L;
  const y1 = (12 * E * Iy) / L ** 3, y2 = (6 * E * Iy) / L ** 2, y3 = (4 * E * Iy) / L, y4 = (2 * E * Iy) / L;
  s(0, 0, a); s(6, 6, a); s(0, 6, -a);
  s(3, 3, t); s(9, 9, t); s(3, 9, -t);
  s(1, 1, z1); s(1, 5, z2); s(1, 7, -z1); s(1, 11, z2); s(5, 5, z3); s(5, 7, -z2); s(5, 11, z4);
  s(7, 7, z1); s(7, 11, -z2); s(11, 11, z3);
  s(2, 2, y1); s(2, 4, -y2); s(2, 8, -y1); s(2, 10, -y2); s(4, 4, y3); s(4, 8, y2); s(4, 10, y4);
  s(8, 8, y1); s(8, 10, y2); s(10, 10, y3);
  return k;
}

function globalStiffness(k: Float64Array[], l: Mat3): Float64Array[] {
  const kT = Array.from({ length: 12 }, () => new Float64Array(12));
  const g = Array.from({ length: 12 }, () => new Float64Array(12));
  for (let i = 0; i < 12; i++)
    for (let j = 0; j < 12; j++) {
      const B = 3 * Math.floor(j / 3), c = j % 3;
      kT[i][j] = k[i][B] * l[0][c] + k[i][B + 1] * l[1][c] + k[i][B + 2] * l[2][c];
    }
  for (let i = 0; i < 12; i++)
    for (let j = 0; j < 12; j++) {
      const A = 3 * Math.floor(i / 3), c = i % 3;
      g[i][j] = l[0][c] * kT[A][j] + l[1][c] * kT[A + 1][j] + l[2][c] * kT[A + 2][j];
    }
  return g;
}

export function toLocal(l: Mat3, v: ArrayLike<number>): Float64Array {
  const o = new Float64Array(12);
  for (let b = 0; b < 12; b += 3)
    for (let i = 0; i < 3; i++) o[b + i] = l[i][0] * v[b] + l[i][1] * v[b + 1] + l[i][2] * v[b + 2];
  return o;
}

export function toGlobal(l: Mat3, v: ArrayLike<number>): Float64Array {
  const o = new Float64Array(12);
  for (let b = 0; b < 12; b += 3)
    for (let j = 0; j < 3; j++) o[b + j] = l[0][j] * v[b] + l[1][j] * v[b + 1] + l[2][j] * v[b + 2];
  return o;
}

/** Solve [K]{u} = {F}. fixed[node][dof] = true means restrained. loads = nodal loads (6 per node, N and N·m). */
export function solveFrame(nodes: Point[], input: ElementInput[], fixed: boolean[][], loads: Float64Array): FemResult {
  const nd = nodes.length * 6;
  const map = new Int32Array(nd).fill(-1);
  const inv: number[] = [];
  nodes.forEach((_, i) => { for (let d = 0; d < 6; d++) if (!fixed[i][d]) { map[i * 6 + d] = inv.length; inv.push(i * 6 + d); } });
  const nf = inv.length;

  const elements: SolvedElement[] = input.map((e) => {
    const { L, l } = localAxes(nodes[e.a], nodes[e.b]);
    const k = localStiffness(e.p, L);
    const w = e.w ?? [0, 0, 0];
    const wl = [0, 1, 2].map((i) => l[i][0] * w[0] + l[i][1] * w[1] + l[i][2] * w[2]) as Vec3;
    const Q = [
      (wl[0] * L) / 2, (wl[1] * L) / 2, (wl[2] * L) / 2, 0, (-wl[2] * L * L) / 12, (wl[1] * L * L) / 12,
      (wl[0] * L) / 2, (wl[1] * L) / 2, (wl[2] * L) / 2, 0, (wl[2] * L * L) / 12, (-wl[1] * L * L) / 12,
    ];
    const dofs: number[] = [];
    for (let d = 0; d < 6; d++) dofs.push(e.a * 6 + d);
    for (let d = 0; d < 6; d++) dofs.push(e.b * 6 + d);
    return { ...e, L, l, k, wl, Q, dofs };
  });

  // half-bandwidth
  let bw = 0;
  for (const e of elements) {
    let mn = Infinity, mx = -1;
    for (const d of e.dofs) { const j = map[d]; if (j >= 0) { mn = Math.min(mn, j); mx = Math.max(mx, j); } }
    if (mx >= 0) bw = Math.max(bw, mx - mn);
  }
  const W = bw + 1;

  // assemble banded upper triangle: K[i*W + (j-i)]
  const K = new Float64Array(nf * W);
  for (const e of elements) {
    const kg = globalStiffness(e.k, e.l);
    for (let a = 0; a < 12; a++) {
      const i = map[e.dofs[a]];
      if (i < 0) continue;
      for (let b = 0; b < 12; b++) {
        const j = map[e.dofs[b]];
        if (j < i) continue;
        K[i * W + j - i] += kg[a][b];
      }
    }
  }

  // load vector: nodal loads + equivalent member loads
  const F = Float64Array.from(loads);
  for (const e of elements) {
    const Qg = toGlobal(e.l, e.Q);
    e.dofs.forEach((d, a) => (F[d] += Qg[a]));
  }

  // banded Cholesky K = U^T U
  const U = Float64Array.from(K);
  for (let i = 0; i < nf; i++) {
    let s = U[i * W];
    for (let k = Math.max(0, i - bw); k < i; k++) { const v = U[k * W + i - k]; s -= v * v; }
    if (!(s > 1e-10 * K[i * W])) throw new SingularMatrixError(Math.floor(inv[i] / 6), inv[i] % 6);
    const dg = Math.sqrt(s);
    U[i * W] = dg;
    const jm = Math.min(nf - 1, i + bw);
    for (let j = i + 1; j <= jm; j++) {
      let t = U[i * W + j - i];
      for (let k = Math.max(0, j - bw); k < i; k++) t -= U[k * W + i - k] * U[k * W + j - k];
      U[i * W + j - i] = t / dg;
    }
  }

  // forward and back substitution
  const y = new Float64Array(nf), x = new Float64Array(nf);
  for (let i = 0; i < nf; i++) {
    let s = F[inv[i]];
    for (let k = Math.max(0, i - bw); k < i; k++) s -= U[k * W + i - k] * y[k];
    y[i] = s / U[i * W];
  }
  for (let i = nf - 1; i >= 0; i--) {
    let s = y[i];
    const jm = Math.min(nf - 1, i + bw);
    for (let j = i + 1; j <= jm; j++) s -= U[i * W + j - i] * x[j];
    x[i] = s / U[i * W];
  }

  const u = new Float64Array(nd);
  inv.forEach((d, j) => (u[d] = x[j]));

  // member end forces and reactions
  const R = new Float64Array(nd);
  const forces = elements.map((e) => {
    const ul = toLocal(e.l, e.dofs.map((d) => u[d]));
    const f = new Float64Array(12);
    for (let i = 0; i < 12; i++) {
      let s = 0;
      for (let j = 0; j < 12; j++) s += e.k[i][j] * ul[j];
      f[i] = s - e.Q[i];
    }
    const fg = toGlobal(e.l, f);
    e.dofs.forEach((d, a) => (R[d] += fg[a]));
    return { ul, f };
  });
  for (let d = 0; d < nd; d++) R[d] -= loads[d];

  return { u, R, elements, forces, freeDofs: nf, bandwidth: bw };
}

/** Displacement at stations along the member (Hermite cubic + exact fixed-end UDL term), global axes, metres. */
export function memberShape(e: SolvedElement, ul: Float64Array, stations = 6): Vec3[] {
  const L = e.L, out: Vec3[] = [];
  for (let i = 0; i <= stations; i++) {
    const s = i / stations;
    const N1 = 1 - 3 * s * s + 2 * s ** 3, N2 = s - 2 * s * s + s ** 3, N3 = 3 * s * s - 2 * s ** 3, N4 = -s * s + s ** 3;
    const q = (L ** 4 * s * s * (1 - s) ** 2) / 24 / e.p.E;
    const ux = (1 - s) * ul[0] + s * ul[6];
    const vy = N1 * ul[1] + N2 * L * ul[5] + N3 * ul[7] + N4 * L * ul[11] + (e.wl[1] * q) / e.p.Iz;
    const wz = N1 * ul[2] - N2 * L * ul[4] + N3 * ul[8] - N4 * L * ul[10] + (e.wl[2] * q) / e.p.Iy;
    out.push([0, 1, 2].map((j) => e.l[0][j] * ux + e.l[1][j] * vy + e.l[2][j] * wz) as Vec3);
  }
  return out;
}

/** Extreme-fibre stresses at stations, MPa. axial: tension positive. combined = |N/A| + |My|/Sy + |Mz|/Sz. */
export function memberStress(e: SolvedElement, f: Float64Array, stations = 6) {
  const combined: number[] = [], axial: number[] = [];
  for (let i = 0; i <= stations; i++) {
    const x = (i / stations) * e.L;
    const N = -f[0] - e.wl[0] * x;
    const Mz = -f[5] + x * f[1] + (e.wl[1] * x * x) / 2;
    const My = -(f[4] + x * f[2] + (e.wl[2] * x * x) / 2);
    const sa = N / e.p.A;
    axial.push(sa / 1e6);
    combined.push((Math.abs(sa) + Math.abs(My) / e.p.Sy + Math.abs(Mz) / e.p.Sz) / 1e6);
  }
  return { combined, axial };
}