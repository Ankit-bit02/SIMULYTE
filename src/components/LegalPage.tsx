import Link from "next/link";
import { legal, type LegalKey } from "@/content/legal";

const docs: { key: LegalKey; label: string; href: string }[] = [
  { key: "privacy" as LegalKey, label: "Privacy", href: "/privacy" },
  { key: "terms" as LegalKey, label: "Terms", href: "/terms" },
  { key: "cookies" as LegalKey, label: "Cookies", href: "/cookies" },
];

export function LegalPage({ doc }: { doc: LegalKey }) {
  const d = legal[doc];
  return (
    <article className="mx-auto max-w-[720px] px-6 pb-24 pt-14 md:px-8 md:pt-16">
      <nav aria-label="Legal documents" className="inline-flex gap-1 rounded-lg border border-rule bg-subtle p-1">
        {docs.map((x) => (
          <Link
            key={x.key}
            href={x.href}
            aria-current={x.key === doc ? "page" : undefined}
            className={`rounded-md px-3.5 py-1.5 text-sm transition-colors ${
              x.key === doc ? "bg-white font-medium text-fg shadow-[0_1px_2px_rgba(16,24,40,.08)]" : "text-soft hover:text-fg"
            }`}
          >
            {x.label}
          </Link>
        ))}
      </nav>

      <h1 className="mt-10 text-[32px] font-semibold leading-[1.12] tracking-[-0.03em] md:text-[42px]">{d.title}</h1>
      <p className="mt-4 rounded-lg bg-subtle px-4 py-3 text-[13px] text-soft">
        Sample text for the prototype. Have the final version reviewed before launch.
      </p>

      <div className="mt-6 border-t border-rule">
        {d.sections.map(([h, p], i) => (
          <section key={h} className="border-b border-rule py-7">
            <h2 className="flex gap-3 text-lg font-semibold">
              <span className="font-mono text-[13px] leading-7 text-accent">{String(i + 1).padStart(2, "0")}</span>
              {h}
            </h2>
            <p className="mt-2 pl-9 text-[16px] leading-[1.75] text-body">{p}</p>
          </section>
        ))}
      </div>
    </article>
  );
}