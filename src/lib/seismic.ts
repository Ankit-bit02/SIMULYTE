// Single-degree-of-freedom oscillator under a deterministic synthetic ground motion.
// Newmark average acceleration (beta = 1/4, gamma = 1/2).

export function sdofSeismic({
  period = 0.9, damping = 0.05, pga = 0.25, dt = 0.01, steps = 1200, dominantHz = 2.2, seed = 7,
} = {}) {
  const w = (2 * Math.PI) / period;
  const ag = new Float64Array(steps);
  let s = seed;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const comps: [number, number, number][] = [];
  for (let f = 0.4; f <= 10; f += 0.2) {
    const r = f / dominantHz;
    comps.push([f, 1 / Math.sqrt((1 - r * r) ** 2 + (1.2 * r) ** 2) / Math.max(f, 0.4) ** 0.3, 2 * Math.PI * rnd()]);
  }
  for (let i = 0; i < steps; i++) {
    const t = i * dt;
    const env = t < 1.5 ? (t / 1.5) ** 2 : t < 5.4 ? 1 : Math.exp(-0.6 * (t - 5.4));
    let v = 0;
    for (const [f, a, ph] of comps) v += a * Math.sin(2 * Math.PI * f * t + ph);
    ag[i] = v * env;
  }
  let peak = 0;
  ag.forEach((v) => (peak = Math.max(peak, Math.abs(v))));
  for (let i = 0; i < steps; i++) ag[i] *= (pga * 9.81) / peak;

  const a1 = 4 / (dt * dt), a2 = 4 / dt, c = 2 * damping * w, kh = w * w + a1 + (2 / dt) * c;
  const disp = new Float64Array(steps);
  let x = 0, v = 0, a = -ag[0];
  for (let i = 1; i < steps; i++) {
    const p = -ag[i] + a1 * x + a2 * v + a + c * ((2 / dt) * x + v);
    const xn = p / kh;
    const an = a1 * (xn - x) - a2 * v - a;
    v = v + (dt * (a + an)) / 2;
    x = xn;
    a = an;
    disp[i] = x;
  }
  return { ag, disp, dt, steps };
}