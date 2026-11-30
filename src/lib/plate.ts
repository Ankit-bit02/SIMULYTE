// Kirchhoff plate, simply supported on four edges, uniform pressure: Navier double series

export interface PlateResult {
  a: number; b: number; nx: number; ny: number;
  w: Float64Array;          // deflection, m (row-major, (nx+1)*(ny+1))
  vonMises: Float64Array;   // surface von Mises stress, MPa
  maxW: number;
  maxStress: number;
}

export function navierPlate(opts: {
  a: number; b: number; t: number; q: number; E: number; nu: number; nx: number; ny: number; terms?: number;
}): PlateResult {
  const { a, b, t, q, E, nu, nx, ny, terms = 19 } = opts;
  const D = (E * t ** 3) / (12 * (1 - nu * nu));
  const n = (nx + 1) * (ny + 1);
  const w = new Float64Array(n), vonMises = new Float64Array(n);
  let maxW = 0, maxStress = 0;

  for (let j = 0; j <= ny; j++)
    for (let i = 0; i <= nx; i++) {
      const x = (a * i) / nx, y = (b * j) / ny;
      let W = 0, wxx = 0, wyy = 0, wxy = 0;
      for (let m = 1; m <= terms; m += 2)
        for (let k = 1; k <= terms; k += 2) {
          const amn = (16 * q) / (Math.PI ** 6 * D * m * k * ((m / a) ** 2 + (k / b) ** 2) ** 2);
          const km = (m * Math.PI) / a, kn = (k * Math.PI) / b;
          const sx = Math.sin(km * x), sy = Math.sin(kn * y);
          W += amn * sx * sy;
          wxx -= amn * km * km * sx * sy;
          wyy -= amn * kn * kn * sx * sy;
          wxy += amn * km * kn * Math.cos(km * x) * Math.cos(kn * y);
        }
      const Mx = -D * (wxx + nu * wyy), My = -D * (wyy + nu * wxx), Mxy = -D * (1 - nu) * wxy;
      const s1 = (6 * Mx) / t / t, s2 = (6 * My) / t / t, tau = (6 * Mxy) / t / t;
      const vm = Math.sqrt(s1 * s1 - s1 * s2 + s2 * s2 + 3 * tau * tau) / 1e6;
      const idx = j * (nx + 1) + i;
      w[idx] = W;
      vonMises[idx] = vm;
      maxW = Math.max(maxW, W);
      maxStress = Math.max(maxStress, vm);
    }
  return { a, b, nx, ny, w, vonMises, maxW, maxStress };
}