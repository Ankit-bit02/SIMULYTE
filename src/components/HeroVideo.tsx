"use client";

import { useEffect, useRef } from "react";

type Chip = { label: string; value: string };

/** Looping product video in an app-window frame, with two floating facts. */
export function HeroVideo({
  src, poster, width, height, label, chips,
}: { src: string; poster: string; width: number; height: number; label: string; chips: Chip[] }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      return;
    }
    // Only play while visible, to save battery and CPU.
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), {
      threshold: 0.2,
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    // Never taller than the screen: at most 880 px wide, and narrower on short screens (the video is 16:10).
    <div className="relative mx-auto w-full max-w-[880px]" style={{ maxWidth: "min(880px, calc((100svh - 140px) * 1.6))" }}>
      {/* glow behind the window */}
      <div aria-hidden="true" className="absolute -inset-x-10 -bottom-10 top-16 -z-10 rounded-[48px] bg-[radial-gradient(60%_60%_at_50%_40%,rgba(0,119,178,.25),transparent_70%)] blur-2xl" />

      <div className="overflow-hidden rounded-[20px] border border-white/70 bg-white shadow-[0_30px_80px_-30px_rgba(1,59,112,.45),0_0_0_1px_rgba(1,59,112,.06)]">
        <div className="flex h-9 items-center gap-1.5 border-b border-rule-2 bg-[#f7fafd] px-4" aria-hidden="true">
          <i className="size-2.5 rounded-full bg-[#f2b8b5]" />
          <i className="size-2.5 rounded-full bg-[#f5dc9b]" />
          <i className="size-2.5 rounded-full bg-[#a9dcc6]" />
          <span className="mx-auto rounded-md bg-white px-3 py-0.5 font-mono text-[11px] text-soft">app.simulyte.com</span>
        </div>
        <video
          ref={ref}
          className="block h-auto w-full"
          width={width}
          height={height}
          poster={poster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={label}
        >
          <source src={src} type="video/mp4" />
        </video>
      </div>

      {chips.map((c, i) => (
        <div
          key={c.label}
          className={`absolute hidden rounded-2xl border border-white/80 bg-white/90 px-4 py-3 shadow-[0_16px_40px_-18px_rgba(1,59,112,.5)] backdrop-blur md:block ${
            i === 0 ? "-left-8 top-[38%] lg:-left-14" : "-right-6 bottom-[16%] lg:-right-12"
          }`}
        >
          <div className="text-xs text-soft">{c.label}</div>
          <div className="mt-0.5 text-[17px] font-semibold text-navy">{c.value}</div>
        </div>
      ))}
    </div>
  );
}