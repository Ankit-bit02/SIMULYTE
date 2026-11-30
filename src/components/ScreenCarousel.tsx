"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ResultViewer, type ViewerScene } from "./ResultViewer";

const screens: { caption: string; label: string; scene: ViewerScene; legend?: boolean }[] = [
  { caption: "Model: generated frame, fixed supports, lateral load arrows", label: "Model view with supports and loads",
    scene: { kind: "building", mode: "plain", supports: true, loads: true }, legend: false },
  { caption: "Results: combined stress with mesh lines", label: "Combined stress results",
    scene: { kind: "building", mode: "stress", deform: 0.8, meshLines: true } },
  { caption: "Results: displacement magnitude", label: "Displacement results",
    scene: { kind: "building", mode: "disp", deform: 1.3, ghost: true } },
  { caption: "Results: plate bending stress", label: "Plate von Mises stress", scene: { kind: "plate", field: "stress" } },
  { caption: "Compare: two scenarios on one scale", label: "Scenario comparison", scene: { kind: "compare" } },
];

export function ScreenCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const go = (dir: number) => {
    const el = track.current;
    const slide = el?.querySelector<HTMLElement>("[data-slide]");
    if (el && slide) el.scrollBy({ left: dir * (slide.offsetWidth + 16), behavior: "smooth" });
  };

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-[clamp(30px,4vw,52px)] font-bold">Product screens</h2>
        <div className="flex gap-2">
          <button type="button" onClick={() => go(-1)} aria-label="Previous screen"
            className="grid size-11 place-items-center rounded-full border border-[#33455b] text-white hover:border-white"><ArrowLeft size={18} /></button>
          <button type="button" onClick={() => go(1)} aria-label="Next screen"
            className="grid size-11 place-items-center rounded-full border border-[#33455b] text-white hover:border-white"><ArrowRight size={18} /></button>
        </div>
      </div>
      <div
        ref={track}
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
        className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
        aria-label="Product screens"
      >
        {screens.map((s) => (
          <figure key={s.caption} data-slide className="w-[min(86%,780px)] shrink-0 snap-start">
            <ResultViewer className="h-[clamp(300px,40vw,420px)] rounded-[18px] border border-night-line"
              label={s.label} scene={s.scene} legend={s.legend ?? true} />
            <figcaption className="mt-2.5 text-[13px] text-night-mute">{s.caption}</figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}