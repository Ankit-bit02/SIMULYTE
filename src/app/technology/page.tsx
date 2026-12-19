import type { Metadata } from "next";
import { AppShot } from "@/components/AppShot";
import { CantileverCheck } from "@/components/CantileverCheck";
import { CtaPanel } from "@/components/CtaPanel";
import { PageHero } from "@/components/PageHero";
import { ResultViewer } from "@/components/ResultViewer";
import { SolverPipeline } from "@/components/SolverPipeline";
import { benchmarkRun, benchmarks } from "@/content/benchmarks";
import { altBand, card, h2, sectionLead, sectionY } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Technology",
  description: "The finite element engine behind SIMULYTE: the solver, NBC 105 seismic analysis, IS code design, and the benchmarks every release must pass.",
};

const eq =
  "mt-5 overflow-x-auto whitespace-nowrap rounded-xl border border-rule-2 bg-subtle px-5 py-4 font-[Cambria_Math,STIX_Two_Math,Georgia,serif] text-[18px]";

const engine = [
  ["Analysis", "3D frame elements with rigid joint zones and end releases, solved by the direct stiffness method for every load case and combination."],
  ["Earthquake (NBC 105:2020)", "Period, base shear and storey forces; modal and response spectrum analysis; drift, torsion, irregularity and P-Δ checks."],
  ["Wind (IS 875 Part 3)", "Design wind pressures on the walls and the roof, including uplift on light roofs."],
  ["Concrete design (IS 456, IS 13920)", "Beams, columns, slabs, walls and stairs; strong column and weak beam; joint shear; confining hoops; laps and anchorage."],
  ["Steel design (IS 800)", "Members, bracing, connections, base plates and truss roofs, with the seismic checks for steel frames."],
  ["Foundations", "Isolated and combined footings, rafts with ground beams, and piles from a borehole log."],
]

export default function TechnologyPage() {
  return (
    <>
      <PageHero
        title="The technology behind the results."
        lead="A tested finite element engine with the codes built in. This page shows the methods SIMULYTE uses and how they are checked."
        aside={<AppShot src="/images/app/seismic.webp" alt="Bending moments in 3D beside SIMULYTE's NBC 105 seismic panel" priority />}
      />

      {/* Computational engineering + FEA */}
      <section id="computational" className={`shell scroll-mt-20 ${sectionY}`}>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className={h2}>Computational engineering</h2>
            <p className="mt-4 text-body">
              Physical laws are written as equations. For most real structures those equations have no neat closed-form answer, so we
              divide the problem into many small pieces whose behaviour is known exactly, and solve them together.
            </p>
            <p className="mt-3 text-body">
              The result is an approximation, and a good one only if the method is sound and the software is tested. That is why
              verification is part of the product.
            </p>
          </div>
          <div id="fea" className="scroll-mt-20">
            <h2 className={h2}>Finite element analysis</h2>
            <p className="mt-4 text-body">
              A frame is split into <b className="font-medium text-fg">nodes</b>, where displacements are calculated, and{" "}
              <b className="font-medium text-fg">elements</b>, the members between them. Each 3D node has six degrees of freedom: three
              translations and three rotations.
            </p>
            <p className="mt-3 text-body">
              Each element&apos;s stiffness is known from beam theory. Assembling them gives one system of equations for the whole structure.
            </p>
          </div>
        </div>
      </section>

      {/* Numerical solvers */}
      <section id="solvers" className={`scroll-mt-20 ${altBand}`}>
        <div className={`shell ${sectionY}`}>
          <h2 className={h2}>Numerical solvers</h2>
          <p className={sectionLead}>Select a step of the solver pipeline to see what it does.</p>
          <SolverPipeline />
        </div>
      </section>

      {/* Live verification */}
      <section id="verify" className={`shell scroll-mt-20 ${sectionY}`}>
        <CantileverCheck />
      </section>

      {/* Benchmarks */}
      <section id="benchmarks" className={`scroll-mt-20 ${altBand}`}>
        <div className={`shell ${sectionY}`}>
          <h2 className={h2}>Every release, 22 known answers</h2>
          <p className={sectionLead}>
            Before a release ships, the engine solves {benchmarks.length} problems whose answers are known: {benchmarkRun.checks} values in all, from textbook
            beams to NBC 105 base shear and IS 456 design. The last run: {benchmarkRun.passed} passed, {benchmarkRun.failed} failed.
          </p>
          <div className={`${card} mt-10 overflow-x-auto`}>
            <table className="w-full min-w-[760px] border-collapse text-[14px]">
              <thead>
                <tr className="border-b border-rule-2 text-left text-xs text-soft">
                  <th className="px-5 py-3 font-medium">Benchmark</th>
                  <th className="px-3 py-3 font-medium">First check</th>
                  <th className="px-3 py-3 text-right font-medium">Expected</th>
                  <th className="px-3 py-3 text-right font-medium">SIMULYTE</th>
                  <th className="px-3 py-3 text-right font-medium">Checks</th>
                  <th className="px-5 py-3 text-right font-medium">Largest difference</th>
                </tr>
              </thead>
              <tbody>
                {benchmarks.map((b) => (
                  <tr key={b.id} className="border-b border-chip last:border-0">
                    <td className="px-5 py-3">
                      <span className="mr-2 font-mono text-xs text-soft">{b.id}</span>
                      {b.title}
                    </td>
                    <td className="px-3 py-3 text-body">{b.quantity}{b.unit ? `, ${b.unit}` : ""}</td>
                    <td className="px-3 py-3 text-right font-mono">{b.expected}</td>
                    <td className="px-3 py-3 text-right font-mono">{b.computed}</td>
                    <td className="px-3 py-3 text-right font-mono text-soft">{b.checks}</td>
                    <td className="px-5 py-3 text-right font-mono text-[#15803D]">{b.worst}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[13px] text-soft">
            Several design benchmarks are compared with values published in IS 456 and SP 16 tables, which are rounded to two or three figures, so they differ
            by up to about 1%.
          </p>
        </div>
      </section>

      {/* Physics + visualization */}
      <section id="physics" className={`scroll-mt-20 ${altBand}`}>
        <div className={`shell grid items-start gap-12 lg:grid-cols-2 lg:gap-16 ${sectionY}`}>
          <div className="min-w-0">
            <h2 className={h2}>Physics-based modelling</h2>
            <p className="mt-4 text-body">
              Response depends on geometry, material, supports and loads. Stiffness grows with Young&apos;s modulus E and with the cube of
              a beam&apos;s depth, so a small change in section can change deflection a lot.
            </p>
            <div className={`${eq} bg-white`}>
              σ = N / A ± M<sub>y</sub> / S<sub>y</sub> ± M<sub>z</sub> / S<sub>z</sub> &nbsp;&nbsp; ε = σ / E
            </div>
            <p className="mt-6 text-body">
              Plates follow Kirchhoff theory. For a simply supported plate under uniform pressure, the Navier series gives the exact
              deflection used in the plate images on this site:
            </p>
            <div className={`${eq} bg-white`}>
              w(x,y) = Σ<sub>m,n odd</sub> 16q sin(mπx/a) sin(nπy/b) / [π⁶ D m n ((m/a)² + (n/b)²)²]
            </div>
          </div>

          <div id="visualization" className="min-w-0 scroll-mt-20">
            <h2 className={h2}>Scientific visualization</h2>
            <p className="mt-4 text-body">
              Numbers become pictures without changing them. Contours use a continuous colour scale with a legend in real units.
              Deformed shapes are exaggerated for visibility, and the true maximum is always printed beside the picture.
            </p>
            <ResultViewer
              theme="light"
              className="mt-8 h-[320px] rounded-[14px] border border-rule"
              label="Plate deflection contour"
              scene={{ kind: "plate", field: "deflection" }}
              yaw={-0.5}
              pitch={0.5}
              distance={2.4}
              interactive
            />
          </div>
        </div>
      </section>

      {/* R&D */}
      <section id="rnd" className={`shell scroll-mt-20 ${sectionY}`}>
        <h2 className={h2}>Inside the engine</h2>
        <p className={sectionLead}>What runs between your building and the drawings.</p>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {engine.map(([t, d]) => (
            <article key={t} className={`${card} p-6`}>
              <h3 className="text-lg font-semibold">{t}</h3>
              <p className="mt-1.5 text-[15px] text-body">{d}</p>
            </article>
          ))}
        </div>
      </section>

      <CtaPanel title="Want to check the numbers yourself?" text="We'll walk you through the 22 benchmarks and run your own building beside them." />
    </>
  );
}