import type { Metadata } from "next";
import { CantileverCheck } from "@/components/CantileverCheck";
import { CtaPanel } from "@/components/CtaPanel";
import { PageHero } from "@/components/PageHero";
import { ResultViewer } from "@/components/ResultViewer";
import { SolverPipeline } from "@/components/SolverPipeline";
import { altBand, card, h2, sectionLead, sectionY } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Technology",
  description: "Finite element analysis, numerical solvers, physics-based modelling and scientific visualization behind the platform.",
};

const eq =
  "mt-5 overflow-x-auto whitespace-nowrap rounded-xl border border-rule-2 bg-subtle px-5 py-4 font-[Cambria_Math,STIX_Two_Math,Georgia,serif] text-[18px]";

const research = [
  ["Seismic analysis for Nepal", "Response spectrum analysis following NBC 105:2020, with published worked examples reproduced."],
  ["Floor diaphragms and shells", "Rigid diaphragm constraints, then shell elements so slabs and walls carry stiffness."],
  ["Nonlinear behaviour", "P-Δ effects, then material nonlinearity for pushover analysis."],
  ["Faster solving", "Sparse direct solvers and compiled kernels for models with tens of thousands of DOFs."],
  ["Verification at scale", "An open benchmark suite and cross-checks against independent solvers."],
  ["Learning tools", "Interactive explanations that connect the equations to what students see."],
];

export default function TechnologyPage() {
  return (
    <>
      <PageHero
        title="The technology behind the results."
        lead="Numerical methods, a tested solver and honest visualization. This page shows the equations the platform actually uses."
        aside={
          <ResultViewer
            theme="light"
            className="h-[340px] rounded-[14px] border border-rule shadow-[0_12px_32px_-12px_rgba(16,24,40,.12)] md:h-[400px]"
            label="Frame discretised into nodes and elements"
            legend={false}
            scene={{ kind: "building", mode: "mesh", nodes: true, supports: true }}
            yaw={-0.55}
            pitch={0.2}
            distance={1.9}
            fov={24}
            autoRotate
            interactive
          />
        }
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
        <h2 className={h2}>Research and development</h2>
        <p className={sectionLead}>Our research direction, in the order we plan to work on it.</p>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {research.map(([t, d], i) => (
            <article key={t} className={`${card} p-6`}>
              <div className="font-mono text-[13px] text-accent">{String(i + 1).padStart(2, "0")}</div>
              <h3 className="mt-3 text-lg font-semibold">{t}</h3>
              <p className="mt-1.5 text-[15px] text-body">{d}</p>
            </article>
          ))}
        </div>
      </section>

      <CtaPanel title="Want to check the numbers yourself?" text="We'll walk you through the verification suite on your own cases." />
    </>
  );
}