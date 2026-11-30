import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { PageHero } from "@/components/PageHero";
import { ResultViewer } from "@/components/ResultViewer";
import { ScreenCarousel } from "@/components/ScreenCarousel";
import { StatusTag } from "@/components/StatusTag";
import { analysisTypes, capabilities, formats, productWorkflow, requirements, roadmap, specs } from "@/content/products";

export const metadata: Metadata = {
  title: "Structural Simulation Platform",
  description: "Browser-based finite element analysis for building frames: static, modal and seismic time history, with 3D results.",
};

const h2 = "text-[clamp(30px,4vw,52px)] font-bold";
const th = "border-b border-line px-2 py-3 text-left text-sm font-semibold text-mute";
const td = "border-b border-line px-2 py-3 align-top";

export default function ProductsPage() {
  return (
    <main>
      <PageHero
        badge="Early-stage platform"
        title="Structural Simulation Platform"
        lead="A browser-based finite element tool for building frames. Build a model, apply loads, solve, and inspect the physical response in 3D."
        aside={
          <ResultViewer className="h-[clamp(320px,38vw,440px)] rounded-[18px] border border-night-line"
            label="Displacement contour of the frame" scene={{ kind: "building", mode: "disp", deform: 1.3, ghost: true }}
            yaw={-0.85} pitch={0.32} distance={1.75} />
        }
      >
        <ButtonLink href="/contact?tab=demo" variant="light">Request a demo</ButtonLink>
        <ButtonLink href="/technology" variant="outlineDark">How the solver works</ButtonLink>
      </PageHero>

      {/* Capabilities */}
      <section id="capabilities" className="band scroll-mt-20">
        <div className="wrap">
          <h2 className={h2}>Main capabilities</h2>
          <p className="mt-3 text-mute">Available means it exists in the current platform. Planned means it does not yet.</p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full border-collapse text-[15px]">
              <thead><tr><th className={th}>Capability</th><th className={th}>Area</th><th className={th}>Status</th></tr></thead>
              <tbody>
                {capabilities.map((c) => (
                  <tr key={c.name}><td className={td}>{c.name}</td><td className={td}>{c.area}</td><td className={td}><StatusTag status={c.status} /></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Screens */}
      <section className="band bg-night text-night-ink">
        <div className="wrap"><ScreenCarousel /></div>
      </section>

      {/* Analysis + workflow + formats */}
      <section id="analysis" className="band scroll-mt-20">
        <div className="wrap grid items-start gap-[clamp(28px,5vw,72px)] md:grid-cols-2">
          <div>
            <h2 className={h2}>Supported analysis types</h2>
            <div className="mt-6 grid gap-3">
              {analysisTypes.map((a) => (
                <div key={a.name} className="rounded-[18px] border border-line bg-white p-6">
                  <StatusTag status={a.status} />
                  <h3 className="mt-2.5 text-[21px] font-bold">{a.name}</h3>
                  <p className="mt-1.5 text-mute">{a.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className={h2}>Engineering workflow</h2>
            <ol className="mt-6 list-decimal space-y-1.5 pl-5 text-[17px]">
              {productWorkflow.map(([k, v]) => <li key={k}><b>{k}:</b> {v}</li>)}
            </ol>
            <h3 className="mt-10 text-[21px] font-bold">Input and output formats</h3>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full border-collapse text-[15px]">
                <thead><tr><th className={th}>Format</th><th className={th}>Use</th><th className={th}>Status</th></tr></thead>
                <tbody>
                  {formats.map((f) => (
                    <tr key={f.format}><td className={td}>{f.format}</td><td className={td}>{f.use}</td><td className={td}><StatusTag status={f.status} /></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Specs + requirements */}
      <section className="band bg-white">
        <div className="wrap grid items-start gap-[clamp(28px,5vw,72px)] md:grid-cols-2">
          {([["Technical specifications", specs], ["System requirements", requirements]] as const).map(([title, rows]) => (
            <div key={title}>
              <h2 className={h2}>{title}</h2>
              <table className="mt-6 w-full border-collapse text-[15px]">
                <tbody>
                  {rows.map(([k, v]) => (
                    <tr key={k}><td className={`${td} w-[40%] text-mute`}>{k}</td><td className={td}>{v}</td></tr>
                  ))}
                </tbody>
              </table>
              {title === "System requirements" && <p className="mt-3 text-[13px] text-mute">Requirements are targets for the production release.</p>}
            </div>
          ))}
        </div>
      </section>

      {/* Roadmap */}
      <section id="roadmap" className="band scroll-mt-20">
        <div className="wrap">
          <h2 className={h2}>Product roadmap</h2>
          <p className="mt-3 text-mute">Each stage ships only after its verification gate passes.</p>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {roadmap.map((r) => (
              <div key={r.version} className="rounded-[18px] border border-line bg-white p-6">
                <StatusTag status={r.status} />
                <h3 className="mt-3 text-[21px] font-bold">{r.version}</h3>
                <p className="mt-1 font-semibold">{r.theme}</p>
                <p className="mt-2 text-mute">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="band bg-night text-night-ink">
        <div className="wrap flex flex-wrap items-center justify-between gap-6">
          <h2 className={h2}>See the platform on your own model.</h2>
          <ButtonLink href="/contact?tab=demo" variant="light">Request a demo</ButtonLink>
        </div>
      </section>
    </main>
  );
}