"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ResultViewer, type ViewerScene } from "./ResultViewer";
import { h2 } from "@/lib/ui";

const screens: { caption: string; label: string; scene: ViewerScene; legend?: boolean }[] = [
  { caption: "Model: generated frame, fixed supports, lateral loads", label: "Model view with supports and loads",
    scene: { kind: "building", mode: "plain", supports: true, loads: true }, legend: false },
  { caption: "Combined stress with mesh lines", label: "Combined stress results",
    scene: { kind: "building", mode: "stress", deform: 0.8, meshLines: true } },
  { caption: "Displacement magnitude", label: "Displacement results",
    scene: { kind: "building", mode: "disp", deform: 1.3, ghost: true } },
  { caption: "Plate bending stress", label: "Plate von Mises stress", scene: { kind: "plate", field: "stress" } },
  { caption: "Two scenarios on one scale", label: "Scenario comparison", scene: { kind: "compare" } },
];

const arrow =
  "grid size-10 place-items-center rounded-lg border border-field bg-white text-fg transition-colors hover:border-fg";

export function ScreenCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const go = (dir: number) => {
    const el = track.current;
    const slide = el?.querySelector<HTMLElement>("[data-slide]");
    if (el && slide) el.scrollBy({ left: dir * (slide.offsetWidth + 20), behavior: "smooth" });
  };

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 className={h2}>Product screens</h2>
          <p className="mt-3 text-body">Every view is rendered live from the solver.</p>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => go(-1)} aria-label="Previous screen" className={arrow}><ArrowLeft size={17} /></button>
          <button type="button" onClick={() => go(1)} aria-label="Next screen" className={arrow}><ArrowRight size={17} /></button>
        </div>
      </div>
      <div
        ref={track}
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
        className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3"
        aria-label="Product screens"
      >
        {screens.map((s) => (
          <figure key={s.caption} data-slide className="w-[min(86%,720px)] shrink-0 snap-start">
            <ResultViewer
              theme="light"
              className="h-[320px] rounded-[14px] border border-rule md:h-[400px]"
              label={s.label}
              scene={s.scene}
              legend={s.legend ?? true}
              autoRotate
              interactive
            />
            <figcaption className="mt-3 text-[13px] text-soft">{s.caption}</figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}