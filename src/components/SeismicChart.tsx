import { sdofSeismic } from "@/lib/seismic";

function path(arr: Float64Array, w: number, h: number) {
  let max = 0;
  arr.forEach((v) => (max = Math.max(max, Math.abs(v))));
  let d = "";
  for (let i = 0; i < arr.length; i += 2) d += `${i ? "L" : "M"}${((i / (arr.length - 1)) * w).toFixed(1)} ${(h / 2 - (arr[i] / max) * h * 0.45).toFixed(1)}`;
  return { d, max };
}

const THEMES = {
  dark: {
    wrap: "bg-night p-4",
    label: "font-semibold text-night-ink",
    peak: "text-night-mute",
    grid: "#15212f",
    axis: "#15212f",
    colors: ["#60a5fa", "#22d3ee"],
  },
  light: {
    wrap: "bg-white px-6 py-5",
    label: "font-medium text-fg",
    peak: "font-mono text-soft",
    grid: "#EEF1F6",
    axis: "#D5D9E0",
    colors: ["#2457F5", "#F97316"],
  },
} as const;

/** Ground acceleration and oscillator response. Deterministic, so it renders the same on server and client. */
export function SeismicChart({ compact = false, theme = "dark" }: { compact?: boolean; theme?: "dark" | "light" }) {
  const t = THEMES[theme];
  const r = sdofSeismic();
  const ag = path(r.ag, 600, 100), q = path(r.disp, 600, 100);
  const strips = [
    { label: "Ground acceleration", peak: `${(ag.max / 9.81).toFixed(2)} g`, d: ag.d, color: t.colors[0] },
    { label: "Oscillator displacement", peak: `${(q.max * 1000).toFixed(1)} mm`, d: q.d, color: t.colors[1] },
  ];

  if (compact) {
    return (
      <svg viewBox="0 0 600 100" preserveAspectRatio="none" className="h-16 w-full" aria-hidden="true">
        <path d={q.d} fill="none" stroke={t.colors[1]} strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
      </svg>
    );
  }

  return (
    <div className={`flex h-full flex-col justify-center gap-6 ${t.wrap}`}>
      {strips.map((s) => (
        <div key={s.label}>
          <div className="flex items-center justify-between text-xs">
            <span className={`flex items-center gap-2 ${t.label}`}>
              {theme === "light" && <i className="h-0.5 w-3 rounded-full" style={{ background: s.color }} />}
              {s.label}
            </span>
            <span className={t.peak}>peak {s.peak}</span>
          </div>
          <svg viewBox="0 0 600 100" preserveAspectRatio="none" className="mt-2 h-24 w-full" aria-hidden="true">
            {[0, 25, 75, 100].map((y) => (
              <line key={y} x1="0" x2="600" y1={y} y2={y} stroke={t.grid} vectorEffect="non-scaling-stroke" />
            ))}
            <line x1="0" x2="600" y1="50" y2="50" stroke={t.axis} vectorEffect="non-scaling-stroke" />
            <path d={s.d} fill="none" stroke={s.color} strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
      ))}
    </div>
  );
}