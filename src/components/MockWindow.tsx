/**
 * A drawn screen of the SIMULYTE app in the same light window frame as the screenshots (AppShot). Used where a real
 * screenshot isn't in place yet; the content is plain HTML, so it stays sharp at any size.
 */
export function MockWindow({ title, children, className = "" }: { title?: string; children: React.ReactNode; className?: string }) {
  return (
    <div
      role="img"
      aria-label={title}
      className={`overflow-hidden rounded-[14px] border border-rule bg-white text-left shadow-[0_18px_44px_-22px_rgba(1,59,112,.35)] ${className}`}
    >
      <div className="flex h-7 items-center gap-1.5 border-b border-rule-2 bg-[#f7fafd] px-3" aria-hidden="true">
        <i className="size-2 rounded-full bg-[#f2b8b5]" />
        <i className="size-2 rounded-full bg-[#f5dc9b]" />
        <i className="size-2 rounded-full bg-[#a9dcc6]" />
      </div>
      <div aria-hidden="true" className="select-none">{children}</div>
    </div>
  );
}

/** The app's top bar with its links, the given one active. */
export function MockTopBar({ links, active }: { links: string[]; active: string }) {
  return (
    <div className="flex h-10 items-center gap-1 border-b border-[#E4E7EE] px-3">
      <span className="mr-2 text-[11px] font-bold tracking-[0.08em] text-[#0A0F1E]">SIMULYTE</span>
      {links.map((l) => (
        <span key={l} className={`rounded-md px-2 py-1 text-[10px] font-medium ${l === active ? "bg-[#EEF2FF] text-[#2F5BFF]" : "text-[#3A4256]"}`}>{l}</span>
      ))}
      <span className="ml-auto size-5 rounded-full bg-[#EEF2FF]" />
    </div>
  );
}

const tones = {
  blue: "bg-[#EEF2FF] text-[#2F5BFF]",
  green: "bg-[#E8F7EE] text-[#16884A]",
  amber: "bg-[#FFF6E5] text-[#9A5B00]",
  red: "bg-[#FDF2F2] text-[#B42323]",
  grey: "bg-[#F5F6F9] text-[#5B6478]",
};

export function MockBadge({ tone, children }: { tone: keyof typeof tones; children: React.ReactNode }) {
  return <span className={`inline-flex h-4.5 items-center rounded-full px-1.5 text-[9px] font-semibold whitespace-nowrap ${tones[tone]}`}>{children}</span>;
}