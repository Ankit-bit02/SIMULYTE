import { legal, type LegalKey } from "@/content/legal";

export function LegalPage({ doc }: { doc: LegalKey }) {
  const d = legal[doc];
  return (
    <main className="band">
      <article className="wrap max-w-[780px]">
        <h1 className="text-[clamp(34px,4.6vw,56px)] font-extrabold">{d.title}</h1>
        <p className="mt-3 text-[13px] text-mute">Sample text for the prototype. Have the final version reviewed before launch.</p>
        {d.sections.map(([h, p]) => (
          <section key={h} className="mt-8">
            <h2 className="text-[24px] font-bold">{h}</h2>
            <p className="mt-2 text-[17px] leading-relaxed">{p}</p>
          </section>
        ))}
      </article>
    </main>
  );
}