import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { CtaPanel } from "@/components/CtaPanel";
import { PageHero } from "@/components/PageHero";
import { ResultViewer } from "@/components/ResultViewer";
import { ScreenCarousel } from "@/components/ScreenCarousel";
import { analysisTypes, capabilities, codes, formats, productWorkflow, requirements, specs } from "@/content/products";
import { altBand, card, h2, sectionLead, sectionY, stepNum } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Structural Simulation Platform",
  description: "Structural analysis and RC design for buildings in Nepal: NBC 105:2020 seismic analysis, IS 456 and IS 13920 design, 3D results and calculation reports.",
};

export default function ProductsPage() {
  const half = Math.ceil(capabilities.length / 2);

  return (
    <>
      <PageHero
        badge="Version 1.0"
        title="Structural Simulation Platform"
        lead="Model a building, analyse it to NBC 105:2020, design every beam and column to IS 456 and IS 13920, and issue the calculation report. In the browser or on the desktop."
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
        <p className={sectionLead}>Everything from the first gridline to the signed calculation report, in one tool.</p>
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {[
            { title: "Modelling and analysis", items: capabilities.slice(0, half) },
            { title: "Design, results and output", items: capabilities.slice(half) },
          ].map((group) => (
            <div key={group.title} className={card}>
              <div className="border-b border-rule-2 px-6 py-4">
                <h3 className="font-semibold">{group.title}</h3>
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
        <h2 className={h2}>Analysis and design</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {analysisTypes.map((a) => (
            <article key={a.name} className={`${card} p-6`}>
              <span className="inline-block rounded-full bg-[#EEF3FF] px-2.5 py-0.5 text-xs font-medium text-accent">{a.tag}</span>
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
                      <td className="px-6 py-3.5 text-right text-soft">{f.use}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Design codes */}
      <section id="codes" className={`shell scroll-mt-20 ${sectionY}`}>
        <h2 className={h2}>Design codes</h2>
        <p className={sectionLead}>Each clause is implemented against worked examples and checked by the verification suite on every release.</p>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {codes.map((c) => (
            <article key={c.code} className={`${card} p-6`}>
              <h3 className="font-mono text-sm text-accent">{c.code}</h3>
              <p className="mt-1 text-lg font-semibold">{c.title}</p>
              <p className="mt-2 text-[15px] text-body">{c.text}</p>
            </article>
          ))}
        </div>
      </section>

      <CtaPanel title="See the platform on your own model." />
    </>
  );
}