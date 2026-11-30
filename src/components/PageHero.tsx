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
    <section className="band bg-night text-night-ink bg-[radial-gradient(ellipse_70%_60%_at_80%_0%,rgba(47,107,255,0.14),transparent_70%)]">
      <div className={`wrap grid items-center gap-[clamp(28px,5vw,72px)] ${aside ? "md:grid-cols-2" : ""}`}>
        <div>
          {badge && (
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-night-line bg-[#0f1824] px-3 py-1.5 text-[13px] font-medium">
              <i className="size-2 rounded-full bg-[#22c55e]" />
              {badge}
            </span>
          )}
          <h1 className="text-[clamp(38px,5vw,64px)] font-extrabold">{title}</h1>
          <p className="mt-4 max-w-[60ch] text-[19px] text-night-mute">{lead}</p>
          {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
        </div>
        {aside}
      </div>
    </section>
  );
}