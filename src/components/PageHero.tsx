export function PageHero({
  title, lead, badge, children, aside,
}: {
  title: string;
  lead: string;
  badge?: string;
  children?: React.ReactNode;   // buttons
  aside?: React.ReactNode;      // right-hand visual
}) {
  return (
    <section className="bg-sky-wash relative overflow-hidden">
      <div aria-hidden="true" className="blueprint absolute inset-0 [mask-image:linear-gradient(180deg,#000,transparent_90%)]" />
      <div
        className={`shell relative grid items-center gap-12 pb-20 pt-16 md:gap-14 md:pb-24 md:pt-22 ${
          aside ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]" : ""
        }`}
      >
        <div className="min-w-0">
          <div className="overflow-hidden pb-1">
            <h1 className="animate-rise max-w-[20ch] text-[36px] font-semibold leading-[1.08] tracking-[-0.03em] text-fg md:text-[52px]">
              {title}
            </h1>
          </div>
          <p className="mt-5 max-w-[54ch] text-lg text-body md:text-xl">{lead}</p>
          {badge && <p className="mt-3 text-sm text-soft">{badge}</p>}
          {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
        </div>
        {aside && <div className="min-w-0">{aside}</div>}
      </div>
    </section>
  );
}
