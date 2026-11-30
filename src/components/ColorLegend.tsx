import { fmtLegend, jetHex } from "@/lib/colormap";

export function ColorLegend({ title, unit, range }: { title: string; unit: string; range: [number, number] }) {
  const steps = 10;
  return (
    <div className="pointer-events-none absolute right-3 top-3 rounded-xl border border-night-line bg-night/85 px-3 py-2.5 text-[11.5px] text-[#c9d3de]">
      <div className="font-semibold text-white">
        {title} <span className="font-normal text-night-mute">{unit}</span>
      </div>
      <div className="mt-1.5 grid grid-cols-[14px_auto] items-center gap-x-2">
        {Array.from({ length: steps }, (_, i) => {
          const t = 1 - i / (steps - 1);
          const v = range[0] + (range[1] - range[0]) * t;
          return [
            <i key={`c${i}`} className="block h-[15px]" style={{ background: jetHex(t) }} />,
            <span key={`v${i}`}>{fmtLegend(v, range)}</span>,
          ];
        })}
      </div>
    </div>
  );
}