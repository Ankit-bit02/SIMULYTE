import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { CtaPanel } from "@/components/CtaPanel";
import { PageHero } from "@/components/PageHero";
import { ResultViewer } from "@/components/ResultViewer";
import { ScreenCarousel } from "@/components/ScreenCarousel";
import { StatusTag } from "@/components/StatusTag";
import { analysisTypes, capabilities, formats, productWorkflow, requirements, roadmap, specs } from "@/content/products";
import { altBand, card, h2, sectionLead, sectionY, stepNum } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Structural Simulation Platform",
  description: "Browser-based finite element analysis for building frames: static, modal and seismic time history, with 3D results.",
};

export default function ProductsPage() {
  const available = capabilities.filter((c) => c.status === "available");
  const planned = capabilities.filter((c) => c.status !== "available");

  return (
    <>
      <PageHero
        badge="Early-stage platform"
        title="Structural Simulation Platform"
        lead="A browser-based finite element tool for building frames. Build a model, apply loads, solve, and inspect the response in 3D."
        aside={
          <ResultViewer
            theme="light"
            className="h-[340px] rounded-[14px] border border-rule shadow-[0_12px_32px_-12px_rgba(16,24,40,.12)] md:h-[420px]"
            label="Displacement contour of the frame"
            scene={{ kind: "building", mode: "disp", deform: 1.3, ghost: true }}
            yaw={-0.85}
            pitch={0.18}
            distance={1.9}
            fov={24}
            autoRotate
            interactive
          />
        }
      >
        <ButtonLink href="/contact?tab=demo">Request a demo</ButtonLink>
        <ButtonLink href="/technology" variant="secondary">How the solver works</ButtonLink>
      </PageHero>

      {/* Capabilities */}
      <section id="capabilities" className={`shell scroll-mt-20 ${sectionY}`}>
        <h2 className={h2}>Main capabilities</h2>
        <p className={sectionLead}>What exists in the platform today, and what comes next.</p>
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {[
            { title: "Available now", items: available, status: "available" as const },
            { title: "Planned", items: planned, status: "planned" as const },
          ].map((group) => (
            <div key={group.title} className={card}>
              <div className="flex items-center justify-between border-b border-rule-2 px-6 py-4">
                <h3 className="font-semibold">{group.title}</h3>
                <StatusTag status={group.status} />
              </div>
              <ul>
                {group.items.map((c, i) => (
                  <li
                    key={c.name}
                    className={`flex items-baseline justify-between gap-6 px-6 py-3.5 text-[15px] ${i < group.items.length - 1 ? "border-b border-chip" : ""}`}
                  >
                    <span>{c.name}</span>
                    <span className="shrink-0 font-mono text-xs text-soft">{c.area}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Screens */}
      <section className={altBand}>
        <div className={`shell ${sectionY}`}>
          <ScreenCarousel />
        </div>
      </section>

      {/* Analysis types */}
      <section id="analysis" className={`shell scroll-mt-20 ${sectionY}`}>
        <h2 className={h2}>Supported analysis types</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {analysisTypes.map((a) => (
            <article key={a.name} className={`${card} p-6`}>
              <StatusTag status={a.status} />
              <h3 className="mt-4 text-lg font-semibold">{a.name}</h3>
              <p className="mt-1.5 text-[15px] text-body">{a.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Workflow */}
      <section className="border-t border-rule-2">
        <div className={`shell ${sectionY}`}>
          <h2 className={h2}>Engineering workflow</h2>
          <ol className="mt-11 grid border-t border-rule sm:grid-cols-2 lg:grid-cols-4">
            {productWorkflow.map(([k, v], i) => (
              <li key={k} className="border-b border-rule py-6 pr-6">
                <div className="flex items-center gap-3">
                  <span className={stepNum}>{i + 1}</span>
                  <h3 className="font-semibold">{k}</h3>
                </div>
                <p className="mt-2.5 text-[15px] text-body">{v.charAt(0).toUpperCase() + v.slice(1)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Specs, requirements, formats */}
      <section className={altBand}>
        <div className={`shell grid items-start gap-5 lg:grid-cols-2 ${sectionY}`}>
          <div className="lg:col-span-2">
            <h2 className={h2}>Specifications</h2>
          </div>

          {([["Technical", specs], ["System requirements", requirements]] as const).map(([title, rows]) => (
            <div key={title} className={card}>
              <h3 className="border-b border-rule-2 px-6 py-4 font-semibold">{title}</h3>
              <dl>
                {rows.map(([k, v], i) => (
                  <div
                    key={k}
                    className={`grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 px-6 py-3.5 text-[15px] ${i < rows.length - 1 ? "border-b border-chip" : ""}`}
                  >
                    <dt className="text-soft">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              {title === "System requirements" && (
                <p className="border-t border-rule-2 px-6 py-3 text-[13px] text-soft">Targets for the production release.</p>
              )}
            </div>
          ))}

          <div className={`${card} lg:col-span-2`}>
            <h3 className="border-b border-rule-2 px-6 py-4 font-semibold">Input and output formats</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-[15px]">
                <tbody>
                  {formats.map((f, i) => (
                    <tr key={f.format} className={i < formats.length - 1 ? "border-b border-chip" : ""}>
                      <td className="px-6 py-3.5">{f.format}</td>
                      <td className="px-6 py-3.5 text-soft">{f.use}</td>
                      <td className="px-6 py-3.5 text-right"><StatusTag status={f.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section id="roadmap" className={`shell scroll-mt-20 ${sectionY}`}>
        <h2 className={h2}>Product roadmap</h2>
        <p className={sectionLead}>Each stage ships only after its verification gate passes.</p>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {roadmap.map((r) => (
            <article
              key={r.version}
              className={`${card} p-6 ${r.status === "current" ? "border-accent/40 shadow-[inset_0_3px_0_#2457F5]" : ""}`}
            >
              <StatusTag status={r.status} />
              <h3 className="mt-4 font-mono text-sm text-soft">{r.version}</h3>
              <p className="mt-1 text-lg font-semibold">{r.theme}</p>
              <p className="mt-2 text-[15px] text-body">{r.text}</p>
            </article>
          ))}
        </div>
      </section>

      <CtaPanel title="See the platform on your own model." />
    </>
  );
}