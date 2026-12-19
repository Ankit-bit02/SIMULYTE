"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AppShot } from "./AppShot";
import { h2 } from "@/lib/ui";

const screens: { src: string; caption: string; alt: string }[] = [
  { src: "/images/app/start.webp", caption: "Start from a typical building, or describe your own", alt: "Start screen with typical buildings" },
  { src: "/images/app/wizard.webp", caption: "Three short steps: shape, structure and site", alt: "New building wizard, structure step" },
  { src: "/images/home/app-model.webp", caption: "The building in six parts; the 3D model follows every change", alt: "Model step with the building parts and the 3D frame" },
  { src: "/images/app/analyse.webp", caption: "Is it safe? Sway, twist and soft storey in plain words", alt: "Analyse step with earthquake verdicts" },
  { src: "/images/app/seismic.webp", caption: "Bending moments, with every NBC 105 number one click away", alt: "Bending moment diagrams and the NBC 105 seismic panel" },
  { src: "/images/app/design-fix.webp", caption: "Whatever fails is red, and listed with its fix", alt: "Design step with failing joints in red" },
  { src: "/images/app/outputs.webp", caption: "Report, drawings, ETABS model and quantities", alt: "Outputs step, ready to build" },
  { src: "/images/app/drawing-beams.webp", caption: "A1 drawing sheets, viewed and marked up in the app", alt: "Beam details drawing sheet" },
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
          <p className="mt-3 text-body">Taken from the app, on a four-storey house in Kathmandu.</p>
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
          <figure key={s.src} data-slide className="w-[min(86%,720px)] shrink-0 snap-start">
            <AppShot src={s.src} alt={s.alt} />
            <figcaption className="mt-3 text-[13px] text-soft">{s.caption}</figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
