/** Slowly scrolling strip of codes and methods. Pauses on hover. */
export function MethodStrip({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t} className="flex items-center whitespace-nowrap text-[15px] font-medium text-body">
          <span className="mx-8 h-4 w-px bg-field" aria-hidden="true" />
          {t}
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="Codes and methods" className="border-y border-rule-2 bg-white py-5">
      <div className="group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="animate-marquee flex w-max group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  );
}