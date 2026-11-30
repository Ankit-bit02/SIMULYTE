/** Jet colour map, t in [0, 1] → [r, g, b] in [0, 1] */
export function jet(t: number): [number, number, number] {
  const c = Math.max(0, Math.min(1, t));
  const f = (x: number) => Math.max(0, Math.min(1, x));
  return [f(1.5 - Math.abs(4 * c - 3)), f(1.5 - Math.abs(4 * c - 2)), f(1.5 - Math.abs(4 * c - 1))];
}

export const jetHex = (t: number) =>
  "#" + jet(t).map((v) => Math.round(v * 255).toString(16).padStart(2, "0")).join("");

/** Legend number formatting without "-0.0" */
export function fmtLegend(v: number, range: [number, number]) {
  const d = Math.abs(range[1] - range[0]) < 5 ? 2 : 1;
  const s = v.toFixed(d);
  return /^-0\.?0*$/.test(s) ? (0).toFixed(d) : s;
}