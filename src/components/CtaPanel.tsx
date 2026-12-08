import { ButtonLink } from "./ButtonLink";

/** Line drawing of a frame, used as decoration on the navy panel. */
function FrameSketch() {
  const xs = [20, 120, 220, 320];
  const ys = [40, 110, 180, 250, 320];
  return (
    <svg viewBox="0 0 340 340" className="h-full w-full" fill="none" aria-hidden="true">
      {xs.map((x) => (
        <line key={`c${x}`} x1={x} y1={ys[0]} x2={x} y2={330} stroke="rgba(255,255,255,.28)" strokeWidth="2" />
      ))}
      {ys.map((y) => (
        <line key={`b${y}`} x1={xs[0]} y1={y} x2={xs[3]} y2={y} stroke="rgba(255,255,255,.28)" strokeWidth="2" />
      ))}
      {/* deformed shape */}
      <path
        d={`M20 330 Q22 230 ${20 + 34} 40 M120 330 Q122 230 ${120 + 34} 40 M220 330 Q222 230 ${220 + 34} 40 M320 330 Q322 230 ${320 + 34} 40`}
        stroke="#4cc38a"
        strokeWidth="2.5"
        strokeDasharray="6 6"
      />
      {xs.map((x) => (
        <path key={`s${x}`} d={`M${x - 10} 340 L${x} 330 L${x + 10} 340 Z`} fill="rgba(255,255,255,.45)" />
      ))}
      {ys.slice(0, 4).map((y, i) => (
        <g key={`a${y}`} stroke="#7ce495" strokeWidth="2">
          <line x1={-30 + i * 4} y1={y} x2={8} y2={y} />
          <path d={`M2 ${y - 5} L10 ${y} L2 ${y + 5}`} />
        </g>
      ))}
    </svg>
  );
}

export function CtaPanel({
  title = "See it on your own model.",
  text = "A 30-minute walkthrough with our team.",
  children,
}: { title?: string; text?: string; children?: React.ReactNode }) {
  return (
    <section className="shell py-20 md:py-24">
      <div className="bg-navy-deep relative overflow-hidden rounded-[28px] px-8 py-14 md:px-16 md:py-20">
        <div aria-hidden="true" className="blueprint-dark absolute inset-0 [mask-image:linear-gradient(90deg,transparent_30%,#000)]" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-6 right-10 hidden h-[300px] w-[300px] lg:block">
          <FrameSketch />
        </div>
        <div className="relative max-w-[600px]">
          <h2 className="text-[30px] font-semibold leading-[1.12] tracking-[-0.02em] text-white md:text-[42px]">{title}</h2>
          <p className="mt-4 text-lg text-white/75">{text}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            {children ?? (
              <>
                <ButtonLink href="/contact?tab=demo" variant="mint">Book a demo</ButtonLink>
                <ButtonLink href="/contact" variant="onDark">Contact sales</ButtonLink>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
