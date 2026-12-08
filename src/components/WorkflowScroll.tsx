"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Step = {
  n: string;
  title: string;
  text: string;
  facts: string[];
  image: { src: string; width: number; height: number; alt: string };
};

/**
 * Pinned visual on the left; the steps scroll past on the right.
 * The step nearest the middle of the screen becomes active and its picture fades in.
 */
export function WorkflowScroll({ steps }: { steps: Step[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
      {/* pinned picture (desktop) */}
      <div className="hidden lg:block">
        <div className="sticky top-28">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-rule bg-[linear-gradient(160deg,#f6fafd,#e8f2fa)]">
            <div aria-hidden="true" className="blueprint absolute inset-0 opacity-70" />
            {steps.map((s, i) => (
              <Image
                key={s.n}
                src={s.image.src}
                width={s.image.width}
                height={s.image.height}
                alt={s.image.alt}
                sizes="(min-width: 1024px) 620px, 0px"
                className={`absolute inset-0 h-full w-full object-contain p-8 transition-all duration-700 ${
                  i === active ? "scale-100 opacity-100" : "scale-[0.97] opacity-0"
                }`}
              />
            ))}
            <div className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-navy shadow-sm">
              {steps[active].title}
            </div>
          </div>
          {/* progress */}
          <div className="mt-5 flex gap-2" aria-hidden="true">
            {steps.map((s, i) => (
              <span key={s.n} className="h-1 flex-1 overflow-hidden rounded-full bg-rule">
                <span
                  className={`block h-full rounded-full bg-[linear-gradient(90deg,#0077b2,#4cc38a)] transition-transform duration-500 ${
                    i <= active ? "translate-x-0" : "-translate-x-full"
                  }`}
                />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* steps */}
      <ol className="lg:pt-[6vh]">
        {steps.map((s, i) => (
          <li
            key={s.n}
            data-index={i}
            ref={(el) => { refs.current[i] = el; }}
            className={`relative border-l-2 pb-14 pl-10 transition-colors duration-500 last:pb-0 lg:min-h-[48vh] lg:last:min-h-[30vh] ${
              i === active ? "border-mint" : "border-mint lg:border-rule"
            }`}
          >
            <span
              className={`absolute -left-[17px] top-1 grid size-8 place-items-center rounded-full border-2 bg-white text-sm font-semibold transition-colors duration-500 ${
                i === active ? "border-mint text-navy" : "border-mint text-navy lg:border-rule lg:text-soft"
              }`}
            >
              {i + 1}
            </span>
            <h3
              className={`text-[28px] font-semibold tracking-[-0.02em] transition-colors duration-500 md:text-[34px] ${
                i === active ? "text-fg" : "text-fg lg:text-fg/35"
              }`}
            >
              {s.title}
            </h3>
            <p className={`mt-3 max-w-[46ch] text-lg transition-colors duration-500 ${i === active ? "text-body" : "text-body lg:text-body/50"}`}>
              {s.text}
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {s.facts.map((f) => (
                <li key={f} className="rounded-full border border-rule bg-white px-3 py-1 text-[13px] text-body">
                  {f}
                </li>
              ))}
            </ul>
            {/* picture inline on small screens */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-rule bg-[linear-gradient(160deg,#f6fafd,#e8f2fa)] p-4 lg:hidden">
              <Image src={s.image.src} width={s.image.width} height={s.image.height} alt={s.image.alt} sizes="90vw" className="h-auto w-full" />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
