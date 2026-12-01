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
    <section className="border-b border-rule-2">
      <div
        className={`shell grid items-center gap-12 pb-20 pt-16 md:gap-14 md:pb-24 md:pt-22 ${
          aside ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]" : ""
        }`}
      >
        <div className="min-w-0">
          {badge && (
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-rule bg-white px-3 py-1 text-[13px] text-body">
              <i className="size-1.5 rounded-full bg-[#16A34A]" />
              {badge}
            </span>
          )}
          <h1 className="max-w-[18ch] text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] md:text-[44px]">
            {title}
          </h1>
          <p className="mt-5 max-w-[52ch] text-lg text-body">{lead}</p>
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        {aside && <div className="min-w-0">{aside}</div>}
      </div>
    </section>
  );
}