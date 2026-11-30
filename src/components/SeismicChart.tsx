import { sdofSeismic } from "@/lib/seismic";

function path(arr: Float64Array, w: number, h: number) {
  let max = 0;
  arr.forEach((v) => (max = Math.max(max, Math.abs(v))));
  let d = "";
  for (let i = 0; i < arr.length; i += 2) d += `${i ? "L" : "M"}${((i / (arr.length - 1)) * w).toFixed(1)} ${(h / 2 - (arr[i] / max) * h * 0.45).toFixed(1)}`;
  return { d, max };
}

/** Ground acceleration and oscillator response. Deterministic, so it renders the same on server and client. */
export function SeismicChart({ compact = false }: { compact?: boolean }) {
  const r = sdofSeismic();
  const ag = path(r.ag, 600, 100), q = path(r.disp, 600, 100);
  const strips = [
    { label: "Ground acceleration", peak: `${(ag.max / 9.81).toFixed(2)} g`, d: ag.d, color: "#60a5fa" },
    { label: "Oscillator displacement", peak: `${(q.max * 1000).toFixed(1)} mm`, d: q.d, color: "#22d3ee" },
  ];
  if (compact) {
    return (
      <svg viewBox="0 0 600 100" preserveAspectRatio="none" className="h-16 w-full" aria-hidden="true">
        <path d={q.d} fill="none" stroke="#22d3ee" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
      </svg>
    );
  }
  return (
    <div className="flex h-full flex-col justify-center gap-4 bg-night p-4">
      {strips.map((s) => (
        <div key={s.label}>
          <div className="flex justify-between text-xs">
            <span className="font-semibold text-night-ink">{s.label}</span>
            <span className="text-night-mute">peak {s.peak}</span>
          </div>
          <svg viewBox="0 0 600 100" preserveAspectRatio="none" className="mt-1 h-20 w-full" aria-hidden="true">
            {[0, 25, 50, 75, 100].map((y) => (
              <line key={y} x1="0" x2="600" y1={y} y2={y} stroke="#15212f" vectorEffect="non-scaling-stroke" />
            ))}
            <path d={s.d} fill="none" stroke={s.color} strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
      ))}
    </div>
  );
}