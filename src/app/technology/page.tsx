import type { Metadata } from "next";
import { CantileverCheck } from "@/components/CantileverCheck";
import { PageHero } from "@/components/PageHero";
import { ResultViewer } from "@/components/ResultViewer";
import { SolverPipeline } from "@/components/SolverPipeline";

export const metadata: Metadata = {
  title: "Technology",
  description: "Finite element analysis, numerical solvers, physics-based modelling and scientific visualization behind the platform.",
};

const h2 = "text-[clamp(30px,4vw,52px)] font-bold";
const eq = "mt-4 overflow-x-auto whitespace-nowrap rounded-xl border border-line bg-white px-5 py-4 font-[Cambria_Math,STIX_Two_Math,Georgia,serif] text-[19px]";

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
    <main>
      <PageHero
        title="The technology behind the results."
        lead="Numerical methods, a tested solver and honest visualization. This page shows the equations the platform actually uses."
        aside={
          <ResultViewer className="h-[clamp(320px,36vw,400px)] rounded-[18px] border border-night-line"
            label="Frame discretised into nodes and elements" legend={false}
            scene={{ kind: "building", mode: "mesh", nodes: true, supports: true }} yaw={-0.55} pitch={0.42} distance={1.75} />
        }
      />

      {/* Computational engineering + FEA */}
      <section id="computational" className="band scroll-mt-20">
        <div className="wrap grid items-start gap-[clamp(28px,5vw,72px)] md:grid-cols-2">
          <div>
            <h2 className={h2}>Computational engineering</h2>
            <p className="mt-4 text-[17px]">
              Physical laws are written as equations. For most real structures those equations have no neat closed-form answer, so we
              divide the problem into many small pieces whose behaviour is known exactly, and let the computer solve them together.
            </p>
            <p className="mt-3 text-[17px]">
              The result is an approximation, and a good one only if the method is sound and the software is tested. That is why
              verification is part of the product.
            </p>
          </div>
          <div id="fea" className="scroll-mt-20">
            <h2 className={h2}>Finite element analysis</h2>
            <p className="mt-4 text-[17px]">
              A frame is discretised into <b>nodes</b>, points where displacements are calculated, and <b>elements</b>, the members between
              them. Each 3D node has six degrees of freedom: three translations and three rotations. Each element&apos;s stiffness is known from
              beam theory; assembling them all gives one large system of equations for the whole structure.
            </p>
          </div>
        </div>
      </section>

      {/* Numerical solvers */}
      <section id="solvers" className="band scroll-mt-20 bg-white">
        <div className="wrap">
          <h2 className={h2}>Numerical solvers</h2>
          <p className="mt-3 max-w-[60ch] text-[19px] text-mute">Select a step of the solver pipeline to see what it does.</p>
          <SolverPipeline />
        </div>
      </section>

      {/* Live verification */}
      <section id="verify" className="band scroll-mt-20">
        <div className="wrap"><CantileverCheck /></div>
      </section>

      {/* Physics + visualization */}
      <section id="physics" className="band scroll-mt-20 bg-white">
        <div className="wrap grid items-start gap-[clamp(28px,5vw,72px)] md:grid-cols-2">
          <div>
            <h2 className={h2}>Physics-based modelling</h2>
            <p className="mt-4 text-[17px]">
              Response depends on geometry, material, supports and loads. Stiffness grows with Young&apos;s modulus E and with the cube of a
              beam&apos;s depth, so a small change in section can change deflection a lot.
            </p>
            <div className={eq}>σ = N / A ± M<sub>y</sub> / S<sub>y</sub> ± M<sub>z</sub> / S<sub>z</sub> &nbsp;&nbsp; ε = σ / E</div>
            <p className="mt-5 text-[17px]">
              Plates follow Kirchhoff theory. For a simply supported plate under uniform pressure, the Navier series gives the exact
              deflection used in the plate images on this site:
            </p>
            <div className={eq}>
              w(x,y) = Σ<sub>m,n odd</sub> 16q sin(mπx/a) sin(nπy/b) / [π⁶ D m n ((m/a)² + (n/b)²)²]
            </div>
          </div>
          <div id="visualization" className="scroll-mt-20">
            <h2 className={h2}>Scientific visualization</h2>
            <p className="mt-4 text-[17px]">
              Numbers become pictures without changing them. Contours use a continuous colour scale with a legend in real units.
              Deformed shapes are exaggerated for visibility, and the true maximum displacement is always printed beside the picture.
            </p>
            <p className="mt-3 text-[17px]">
              Between nodes, the deformed shape follows the element&apos;s own cubic shape functions, and slabs add the exact plate
              deflection, so the drawing matches the mathematics.
            </p>
            <ResultViewer className="mt-6 h-[300px] rounded-[18px]" label="Plate deflection contour"
              scene={{ kind: "plate", field: "deflection" }} yaw={-0.5} pitch={0.5} distance={2.4} />
          </div>
        </div>
      </section>

      {/* R&D */}
      <section id="rnd" className="band scroll-mt-20 bg-night text-night-ink">
        <div className="wrap">
          <h2 className={h2}>Research and development</h2>
          <p className="mt-3 max-w-[60ch] text-[19px] text-night-mute">Our research direction, in the order we plan to work on it.</p>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {research.map(([t, d]) => (
              <div key={t} className="rounded-[18px] border border-night-line bg-night-2 p-[26px]">
                <h3 className="text-[21px] font-bold">{t}</h3>
                <p className="mt-2 text-night-mute">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}