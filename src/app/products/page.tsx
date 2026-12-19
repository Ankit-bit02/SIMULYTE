import type { Metadata } from "next";
import { Check } from "lucide-react";
import { AppShot } from "@/components/AppShot";
import { ButtonLink } from "@/components/ButtonLink";
import { CtaPanel } from "@/components/CtaPanel";
import { PageHero } from "@/components/PageHero";
import { ScreenCarousel } from "@/components/ScreenCarousel";
import { analysisTypes, capabilityGroups, formats, productWorkflow, requirements, specs } from "@/content/products";
import { altBand, card, h2, sectionLead, sectionY, stepNum } from "@/lib/ui";

export const metadata: Metadata = {
  title: "The SIMULYTE platform",
  description:
    "Structural design of RC and steel buildings to NBC 105:2020, IS 456, IS 13920 and IS 800: analysis, member design, foundations, calculation report and A1 drawings.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        title="One building, from grid to drawings."
        lead="SIMULYTE models the building, analyses it for gravity, wind and earthquake, designs every member and footing, and produces the report and drawings for site."
        badge="RC and steel buildings · NBC 105:2020 · IS 456 · IS 13920 · IS 800 · IS 875"
        aside={<AppShot src="/images/app/analyse.webp" alt="SIMULYTE's Analyse step: earthquake verdicts beside the deflected building" priority />}
      >
        <ButtonLink href="/contact?tab=demo">Request a demo</ButtonLink>
        <ButtonLink href="/technology" variant="secondary">How it is checked</ButtonLink>
      </PageHero>

      {/* Capabilities */}
      <section id="capabilities" className={`shell scroll-mt-20 ${sectionY}`}>
        <h2 className={h2}>What it does</h2>
        <p className={sectionLead}>Everything a building design needs, in one place.</p>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {capabilityGroups.map((g) => (
            <div key={g.area} className={`${card} p-6`}>
              <h3 className="text-lg font-semibold">{g.area}</h3>
              <ul className="mt-4 space-y-2.5 border-t border-rule-2 pt-4">
                {g.items.map((c) => (
                  <li key={c} className="flex items-start gap-2.5 text-[15px] text-body">
                    <Check size={16} className="mt-1 shrink-0 text-accent" />
                    {c}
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
        <h2 className={h2}>Analysis</h2>
        <p className={sectionLead}>The design is only as good as the forces behind it.</p>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {analysisTypes.map((a) => (
            <article key={a.name} className={`${card} p-6`}>
              <h3 className="text-lg font-semibold">{a.name}</h3>
              <p className="mt-1.5 text-[15px] text-body">{a.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Workflow */}
      <section className="border-t border-rule-2">
        <div className={`shell ${sectionY}`}>
          <h2 className={h2}>Four steps, always in view</h2>
          <p className={sectionLead}>Each step shows whether it is done, and a card always says what to do next.</p>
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

          {([["Codes and engine", specs], ["System requirements", requirements]] as const).map(([title, rows]) => (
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
            <h3 className="border-b border-rule-2 px-6 py-4 font-semibold">Files in and out</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-[15px]">
                <tbody>
                  {formats.map((f, i) => (
                    <tr key={f.format} className={i < formats.length - 1 ? "border-b border-chip" : ""}>
                      <td className="px-6 py-3.5">{f.format}</td>
                      <td className="px-6 py-3.5 text-soft">{f.use}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <CtaPanel title="See SIMULYTE on your own building." />
    </>
  );
}
