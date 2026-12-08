import Link from "next/link";
import { ArrowUpRight, Building2, Factory, GraduationCap, Landmark, Mountain, Zap } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { CountUp } from "@/components/CountUp";
import { CtaPanel } from "@/components/CtaPanel";
import { HeroVideo } from "@/components/HeroVideo";
import { MethodStrip } from "@/components/MethodStrip";
import { RotatingWord } from "@/components/RotatingWord";
import { StatusTag } from "@/components/StatusTag";
import { WorkflowScroll } from "@/components/WorkflowScroll";
import { articles, categoryLabels } from "@/content/articles";
import { faq } from "@/content/faq";
import { hero, methods, verified, workflow } from "@/content/home";
import { industries } from "@/content/industries";
import { h2, sectionLead, sectionY } from "@/lib/ui";

export default function HomePage() {
  return (
    <>
      <Hero />
      <MethodStrip items={methods} />
      <Workflow />
      <Verified />
      <Industries />
      <Resources />
      <Faq />
      <CtaPanel />
    </>
  );
}

/* ---------------- Hero ---------------- */

function Hero() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#d3e8f5_0%,#e3f0f9_45%,#ffffff_100%)]">
      {/* blueprint grid, fading out towards the bottom */}
      <div aria-hidden="true" className="blueprint absolute inset-0 [mask-image:linear-gradient(180deg,#000_0%,#000_40%,transparent_85%)]" />
      <div className="shell relative pb-20 pt-16 md:pb-28 md:pt-24">
        <div className="mx-auto max-w-[880px] text-center">
          <h1 className="text-[38px] font-semibold leading-[1.08] tracking-[-0.03em] text-fg md:text-[60px]">
            {hero.titleStart}{" "}
            <span className="block sm:inline">
              <RotatingWord words={hero.rotating} />
            </span>
            <br className="hidden sm:block" />
            {hero.titleEnd}
          </h1>
          <p className="mx-auto mt-6 max-w-[54ch] text-lg text-body md:text-xl">{hero.lead}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact?tab=demo">Book a demo</ButtonLink>
            <ButtonLink href="/products" variant="secondary">
              Explore the platform
            </ButtonLink>
          </div>
        </div>

        <div className="mt-16 md:mt-20">
          <HeroVideo {...hero.video} chips={hero.chips} />
        </div>
      </div>
    </section>
  );
}

/* ---------------- Workflow (pinned scroll) ---------------- */

function Workflow() {
  return (
    <section id="platform" className={`shell scroll-mt-20 ${sectionY}`}>
      <div className="max-w-[640px]">
        <h2 className={h2}>{workflow.title}</h2>
        <p className={sectionLead}>{workflow.lead}</p>
      </div>
      <WorkflowScroll steps={workflow.steps} />
    </section>
  );
}

/* ---------------- Verified (navy band) ---------------- */

const stats = [
  { value: 0, decimals: 3, suffix: "%", label: "Error against exact solutions" },
  { value: 3, decimals: 0, suffix: "", label: "Analysis types: static, modal, time history" },
  { value: 12, decimals: 0, suffix: "", label: "Degrees of freedom per frame element" },
  { value: 100, decimals: 0, suffix: "%", label: "Runs with an equilibrium check" },
];

function Verified() {
  return (
    <section id="verified" className="bg-navy-deep relative overflow-hidden text-white">
      <div aria-hidden="true" className="blueprint-dark absolute inset-0 [mask-image:radial-gradient(70%_80%_at_70%_30%,#000,transparent)]" />
      <div className={`shell relative ${sectionY}`}>
        <div className="grid items-end gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-[30px] font-semibold leading-[1.12] tracking-[-0.025em] md:text-[42px]">{verified.title}</h2>
          </div>
          <p className="max-w-[46ch] text-lg text-white/70 lg:justify-self-end">{verified.lead}</p>
        </div>

        <dl className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-[#023566]/80 p-6 backdrop-blur">
              <dd className="font-mono text-[40px] font-medium tracking-[-0.02em] text-white">
                <CountUp value={s.value} decimals={s.decimals} suffix={s.suffix} />
              </dd>
              <dt className="mt-1 text-sm text-white/65">{s.label}</dt>
            </div>
          ))}
        </dl>

        <div className="mt-6 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.04]">
          <table className="w-full min-w-[560px] border-collapse text-sm">
            <thead>
              <tr className="text-left text-xs text-white/55">
                <th className="px-6 py-4 font-medium">Benchmark</th>
                <th className="px-4 py-4 text-right font-medium">Solver</th>
                <th className="px-4 py-4 text-right font-medium">Exact</th>
                <th className="px-6 py-4 text-right font-medium">Error</th>
              </tr>
            </thead>
            <tbody className="font-mono">
              {verified.rows.map((r) => (
                <tr key={r.name} className="border-t border-white/10">
                  <td className="px-6 py-4 font-sans text-white">{r.name}</td>
                  <td className="px-4 py-4 text-right text-white/80">{r.solver}</td>
                  <td className="px-4 py-4 text-right text-white/80">{r.exact}</td>
                  <td className="px-6 py-4 text-right text-mint-2">{r.error}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Link href="/technology" className="mt-8 inline-flex items-center gap-1.5 font-semibold text-mint-2 hover:text-white">
          How we verify <ArrowUpRight size={17} />
        </Link>
      </div>
    </section>
  );
}

/* ---------------- Industries ---------------- */

const industryLook: Record<string, { icon: typeof Building2; bg: string }> = {
  civil: { icon: Building2, bg: "bg-[linear-gradient(160deg,#eaf4fb,#ffffff)]" },
  infrastructure: { icon: Landmark, bg: "bg-[linear-gradient(160deg,#e8f6f0,#ffffff)]" },
  academic: { icon: GraduationCap, bg: "bg-[linear-gradient(160deg,#eef1fb,#ffffff)]" },
  hydropower: { icon: Zap, bg: "bg-[linear-gradient(160deg,#f2f6fa,#ffffff)]" },
  geotechnical: { icon: Mountain, bg: "bg-[linear-gradient(160deg,#fdf3ea,#ffffff)]" },
  mechanical: { icon: Factory, bg: "bg-[linear-gradient(160deg,#f3f1fa,#ffffff)]" },
};

function Industries() {
  const ordered = [...industries].sort((a, b) => (a.status === b.status ? 0 : a.status === "supported" ? -1 : 1));
  return (
    <section id="industries" className={`shell ${sectionY}`}>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-[620px]">
          <h2 className={h2}>Built for structural work, honest about the rest.</h2>
          <p className={sectionLead}>What the platform does well today, and what is still on the roadmap.</p>
        </div>
        <ButtonLink href="/industries" variant="secondary" arrow>
          All industries
        </ButtonLink>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {ordered.map((ind) => {
          const look = industryLook[ind.slug] ?? industryLook.civil;
          const Icon = look.icon;
          return (
            <Link
              key={ind.slug}
              href="/industries"
              data-reveal
              className={`group flex flex-col rounded-2xl border border-rule p-6 transition-all duration-300 hover:-translate-y-1 hover:border-navy/20 hover:shadow-[0_20px_40px_-24px_rgba(1,59,112,.45)] ${look.bg}`}
            >
              <div className="flex items-start justify-between">
                <span className="grid size-11 place-items-center rounded-xl bg-white text-navy shadow-[0_4px_12px_-6px_rgba(1,59,112,.35)]">
                  <Icon size={21} strokeWidth={1.7} />
                </span>
                <StatusTag status={ind.status === "supported" ? "available" : "planned"} />
              </div>
              <h3 className="mt-6 text-lg font-semibold">{ind.cardTitle}</h3>
              <p className="mt-2 flex-1 text-[15px] text-body">{ind.summary}</p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-navy">
                Learn more <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------- Resources ---------------- */

function Resources() {
  const latest = [...articles].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#f4f9fd_0%,#e7f1fa_100%)]">
      <div className={`shell ${sectionY}`}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className={h2}>Learn the method, not just the buttons.</h2>
            <p className={sectionLead}>Articles, tutorials and release notes from the team.</p>
          </div>
          <ButtonLink href="/resources" variant="secondary" arrow>
            All resources
          </ButtonLink>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {latest.map((a) => (
            <Link
              key={a.slug}
              href={`/resources/${a.slug}`}
              data-reveal
              className="group flex flex-col rounded-2xl border border-white bg-white/80 p-6 shadow-[0_1px_2px_rgba(14,23,38,.04)] backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_20px_40px_-24px_rgba(1,59,112,.4)]"
            >
              <div className="flex items-center justify-between text-[13px]">
                <span className="rounded-full bg-chip px-2.5 py-0.5 font-medium text-navy">{categoryLabels[a.category]}</span>
                <span className="font-mono text-soft">{a.minutes} min</span>
              </div>
              <h3 className="mt-5 text-[19px] font-semibold leading-[1.3]">{a.title}</h3>
              <p className="mt-2 flex-1 text-[15px] text-body">{a.summary}</p>
              <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-navy">
                Read <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */

function Faq() {
  return (
    <section className={`shell ${sectionY}`}>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
        <div>
          <h2 className={h2}>Common questions</h2>
          <p className="mt-4 text-body">
            Something else?{" "}
            <Link href="/contact" className="font-semibold text-navy underline decoration-mint decoration-2 underline-offset-4">
              Ask our team
            </Link>
            .
          </p>
        </div>
        <div className="divide-y divide-rule border-y border-rule">
          {faq.map(([q, a], i) => (
            <details key={q} className="group" open={i === 0}>
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-5 text-[17px] font-semibold [&::-webkit-details-marker]:hidden">
                <span>{q}</span>
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-rule text-navy transition-all duration-300 group-open:rotate-45 group-open:border-mint group-open:bg-mint group-open:text-white">
                  +
                </span>
              </summary>
              <p className="-mt-1 pb-6 pr-12 text-body">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}