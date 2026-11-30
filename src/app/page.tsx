import Image from "next/image";
import Link from "next/link";
import {
  hero,
  platform,
  plate,
  steps,
  verified,
  homeIndustries,
  featuredResources,
} from "@/content/home";

const h2 = "text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] md:text-[40px]";
const btnDark =
  "rounded-lg bg-fg px-5 py-3 text-[15px] font-medium text-white transition-colors hover:bg-black";
const btnLight =
  "rounded-lg border border-field bg-white px-5 py-[11px] text-[15px] font-medium text-fg transition-colors hover:border-fg";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Platform />
      <Plate />
      <Steps />
      <Verified />
      <Industries />
      <Resources />
      <Cta />
    </>
  );
}

/* ---------------- Hero ---------------- */

function Hero() {
  const w = hero.window;
  return (
    <section className="shell flex flex-wrap items-center gap-12 pb-24 pt-16 md:gap-14 md:pt-22">
      <div className="min-w-0 flex-[1.1_1_480px]">
        <h1 className="text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] md:text-[36px]">
          {hero.title[0]} <br className="hidden sm:block" />
          {hero.title[1]}
        </h1>
        <p className="mt-5 max-w-[440px] text-lg text-body">{hero.lead}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className={btnDark}>Request a demo</Link>
          <Link href="/products" className={btnLight}>Explore the platform</Link>
        </div>
        <div className="mt-11 flex flex-wrap gap-x-7 gap-y-2 text-[13px] text-soft">
          {hero.tags.map((t) => <span key={t}>{t}</span>)}
        </div>
      </div>

      {/* product window */}
      <div className="min-w-0 flex-[1.3_1_520px] overflow-hidden rounded-[14px] border border-[#E2E5EA] bg-white shadow-[0_1px_2px_rgba(16,24,40,.04),0_12px_32px_-12px_rgba(16,24,40,.12)]">
        <div className="flex h-11 items-center gap-4 border-b border-rule-2 px-4 text-[13px]">
          <span className="hidden font-medium sm:inline">{w.project}</span>
          <span className="hidden text-faint sm:inline">/</span>
          <div className="flex gap-1">
            {w.tabs.map((t, i) => (
              <span key={t} className={i === 0 ? "rounded-md bg-chip px-2.5 py-1 font-medium" : "px-2.5 py-1 text-soft"}>
                {t}
              </span>
            ))}
          </div>
          <span className="ml-auto flex items-center gap-1.5 text-xs text-[#15803D]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
            Solved
          </span>
        </div>

        <div className="flex">
          <div className="hidden w-12 flex-col items-center gap-3.5 border-r border-rule-2 py-3 text-faint sm:flex" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 21V9l9-6 9 6v12M9 21v-7h6v7" /></svg>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 4h16v16H4zM4 12h16M12 4v16" /></svg>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 3v14M6 11l6 6 6-6M4 21h16" /></svg>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2457F5" strokeWidth="1.6"><path d="M3 12c3-6 6-6 9 0s6 6 9 0" /></svg>
          </div>

          <div className="relative h-[340px] flex-1 bg-[#FCFDFE] bg-[linear-gradient(#EEF1F6_1px,transparent_1px),linear-gradient(90deg,#EEF1F6_1px,transparent_1px)] bg-[size:28px_28px] md:h-[440px]">
            <div className="absolute inset-y-5 left-5 right-[110px] top-7">
              <Image
                src={w.image.src}
                width={w.image.width}
                height={w.image.height}
                alt={w.image.alt}
                priority
                sizes="(min-width: 1024px) 520px, 80vw"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="absolute right-4 top-4 rounded-lg border border-rule bg-white px-3 py-2.5 font-mono text-[11px] text-body">
              <div className="mb-1.5 font-sans font-medium text-fg">|u| mm</div>
              <div className="grid grid-cols-[10px_auto] items-center gap-x-2 leading-4">
                {w.legend.map((l) => (
                  <div key={l.value} className="contents">
                    <i className="h-4" style={{ background: l.color }} />
                    <span>{l.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <dl className="grid grid-cols-2 border-t border-rule-2 md:grid-cols-4">
          {w.kpis.map((k, i) => (
            <div
              key={k.label}
              className={`px-4 py-3.5 ${i % 2 === 0 ? "border-r border-rule-2" : ""} ${i < 2 ? "border-b border-rule-2 md:border-b-0" : ""} ${i === 1 ? "md:border-r" : ""}`}
            >
              <dt className="text-xs text-soft">{k.label}</dt>
              <dd className="mt-0.5 font-mono text-xl">
                {k.value} {k.unit && <span className="text-xs text-soft">{k.unit}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ---------------- Platform ---------------- */

function Platform() {
  return (
    <section id="platform" className="border-y border-rule-2 bg-subtle">
      <div className="shell py-20 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className={`${h2} max-w-[520px]`}>{platform.title}</h2>
          <p className="max-w-[400px] text-body">{platform.lead}</p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {platform.cards.map((c) => (
            <article key={c.title} className="overflow-hidden rounded-[14px] border border-rule bg-white">
              <div className="flex h-60 items-center justify-center bg-[#F5F7FA] p-4">
                <Image
                  src={c.image.src}
                  width={c.image.width}
                  height={c.image.height}
                  alt={c.image.alt}
                  sizes="(min-width: 768px) 380px, 90vw"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="px-[22px] pb-6 pt-5">
                <h3 className="text-lg font-semibold">{c.title}</h3>
                <p className="mt-1.5 text-[15px] text-body">{c.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Plate ---------------- */

function Plate() {
  return (
    <section className="shell flex flex-wrap items-center gap-16 py-24 md:py-[104px]">
      <div className="flex h-[300px] min-w-0 flex-[1.5_1_520px] items-center justify-center rounded-2xl bg-[#F5F7FA] p-6 md:h-[420px]">
        <Image
          src={plate.image.src}
          width={plate.image.width}
          height={plate.image.height}
          alt={plate.image.alt}
          sizes="(min-width: 1024px) 680px, 90vw"
          className="h-full w-full object-contain"
        />
      </div>
      <div className="min-w-0 flex-[1_1_320px]">
        <h2 className={h2}>{plate.title}</h2>
        <p className="mt-4 text-body">{plate.lead}</p>
        <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-7">
          {plate.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="mt-0.5 text-[13px] text-soft">{s.label}</dt>
              <dd className="font-mono text-[30px] tracking-[-0.02em]">
                {s.value}
                {s.unit && <span className="text-[15px] text-soft"> {s.unit}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ---------------- How it works ---------------- */

function Steps() {
  return (
    <section className="border-t border-rule-2">
      <div className="shell py-20 md:py-22">
        <h2 className={h2}>How it works</h2>
        <ol className="mt-11 grid grid-cols-2 border-t border-rule sm:grid-cols-3 lg:grid-cols-5">
          {steps.map((s) => (
            <li key={s.title} className="pr-6 pt-6">
              <div className="font-mono text-[13px] text-accent">{s.title}</div>
              <p className="mt-2.5 text-[15px] text-body">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- Verified ---------------- */

function Verified() {
  const th = "px-3 py-3.5 font-medium border-b border-rule-2 text-right";
  const td = "px-3 py-3.5 text-right";
  return (
    <section id="verified" className="border-y border-rule-2 bg-subtle">
      <div className="shell flex flex-wrap items-center gap-14 py-20 md:py-24">
        <div className="min-w-0 flex-[1_1_320px]">
          <h2 className={h2}>{verified.title}</h2>
          <p className="mt-4 max-w-[380px] text-body">{verified.lead}</p>
          <Link href="/technology" className="mt-7 inline-block font-medium text-accent hover:underline">
            How we verify →
          </Link>
        </div>
        <div className="min-w-0 flex-[1.4_1_520px] overflow-x-auto rounded-[14px] border border-rule bg-white">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="text-left text-xs text-soft">
                <th className="border-b border-rule-2 px-5 py-3.5 font-medium">Benchmark</th>
                <th className={th}>Solver</th>
                <th className={th}>Exact</th>
                <th className={`${th} pr-5`}>Error</th>
              </tr>
            </thead>
            <tbody className="font-mono">
              {verified.rows.map((r, i) => {
                const line = i < verified.rows.length - 1 ? "border-b border-chip" : "";
                return (
                  <tr key={r.name} className={line}>
                    <td className="whitespace-nowrap px-5 py-3.5 font-sans">{r.name}</td>
                    <td className={`${td} whitespace-nowrap`}>{r.solver}</td>
                    <td className={`${td} whitespace-nowrap`}>{r.exact}</td>
                    <td className={`${td} pr-5 text-[#15803D]`}>{r.error}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Industries ---------------- */

function Industries() {
  return (
    <section id="industries" className="shell py-20 md:py-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className={h2}>Built for structural work.</h2>
        <Link href="/industries" className="font-medium text-accent hover:underline">All industries →</Link>
      </div>
      <ul className="mt-10 grid border-t border-rule md:grid-cols-2 md:gap-x-8 lg:grid-cols-3">
        {homeIndustries.map((ind) => (
          <li key={ind.name} className="flex items-center justify-between border-b border-rule py-[22px]">
            <span className="text-[17px] font-medium">{ind.name}</span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs ${
                ind.status === "Available" ? "bg-[#ECFDF3] text-[#15803D]" : "bg-[#FEF6E7] text-[#92400E]"
              }`}
            >
              {ind.status}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------------- Resources ---------------- */

function Resources() {
  return (
    <section className="border-t border-rule-2">
      <div className="shell py-20 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className={h2}>From the knowledge center</h2>
          <Link href="/resources" className="font-medium text-accent hover:underline">All resources →</Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {featuredResources.map((r) => (
            <Link
              key={r.title}
              href={r.href}
              className="block rounded-[14px] border border-rule p-6 transition-colors hover:border-field hover:bg-subtle"
            >
              <div className="text-[13px] text-soft">{r.kind} · {r.minutes} min</div>
              <h3 className="mt-3 text-[19px] font-semibold leading-[1.3]">{r.title}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- CTA ---------------- */

function Cta() {
  return (
    <section className="shell pb-24">
      <div className="flex flex-wrap items-center justify-between gap-8 rounded-[20px] bg-tint px-8 py-12 md:px-14 md:py-16">
        <div>
          <h2 className={h2}>See it on your own model.</h2>
          <p className="mt-3 text-body">A 30-minute walkthrough with our team.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact" className={btnDark}>Request a demo</Link>
          <Link href="/contact" className={btnLight}>Contact sales</Link>
        </div>
      </div>
    </section>
  );
}