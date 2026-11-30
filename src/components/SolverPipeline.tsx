"use client";

import { useState } from "react";

const Sub = ({ children }: { children: React.ReactNode }) => <sub className="text-[0.7em]">{children}</sub>;

function StiffnessMatrix() {
  const cells = ["12", "6L", "−12", "6L", "6L", "4L²", "−6L", "2L²", "−12", "−6L", "12", "−6L", "6L", "2L²", "−6L", "4L²"];
  return (
    <span className="inline-flex items-center gap-3">
      <span className="inline-grid grid-cols-4 gap-x-3.5 gap-y-0.5 border-x-2 border-current px-2 text-right text-[15px]">
        {cells.map((c, i) => <span key={i}>{c}</span>)}
      </span>
      <span>× EI / L³</span>
    </span>
  );
}

const steps: { name: string; sub: string; text: string; eq: React.ReactNode }[] = [
  { name: "Validate", sub: "Inputs", text: "Geometry, materials, supports and loads are checked before solving. A zero modulus, a missing support or no loads stops the run with a named error.",
    eq: <>E &gt; 0, &nbsp; 0 ≤ ν &lt; 0.5, &nbsp; at least one restrained node</> },
  { name: "Mesh", sub: "Nodes and elements", text: "The frame becomes nodes with 6 degrees of freedom each, and 12-DOF frame elements between them.",
    eq: <>DOFs = 6 × nodes</> },
  { name: "Element K", sub: "Stiffness", text: "Each element gets a 12 × 12 stiffness matrix from beam theory: axial, torsion and bending in two planes. The bending block about z is:",
    eq: <StiffnessMatrix /> },
  { name: "Transform", sub: "Global axes", text: "Local matrices are rotated into global coordinates with the direction cosines of each member.",
    eq: <>K<Sub>e</Sub> = Tᵀ k T</> },
  { name: "Assemble", sub: "Global K", text: "All element matrices are added into one banded global stiffness matrix.",
    eq: <>[K] = Σ A<Sub>e</Sub>ᵀ K<Sub>e</Sub> A<Sub>e</Sub></> },
  { name: "Solve", sub: "[K]{u} = {F}", text: "Supported DOFs are removed and the system is factorised by Cholesky. A zero pivot means the structure is unstable, so the solver stops instead of guessing.",
    eq: <>K<Sub>ff</Sub> = UᵀU, &nbsp; Uᵀy = F, &nbsp; Uu = y</> },
  { name: "Recover", sub: "Forces and stresses", text: "Member forces, stresses, strains and reactions are recovered, and equilibrium is checked.",
    eq: <>f = k T u − f<Sub>FE</Sub>, &nbsp; σ = N/A ± M/S, &nbsp; ε = σ/E</> },
];

export function SolverPipeline() {
  const [i, setI] = useState(5);
  const s = steps[i];

  function onKey(e: React.KeyboardEvent) {
    if (e.key === "ArrowRight") setI((v) => (v + 1) % steps.length);
    if (e.key === "ArrowLeft") setI((v) => (v + steps.length - 1) % steps.length);
  }

  return (
    <>
      <div role="tablist" aria-label="Solver pipeline" onKeyDown={onKey}
        className="mt-6 grid grid-cols-2 gap-1.5 sm:grid-cols-4 lg:grid-cols-7">
        {steps.map((st, k) => (
          <button key={st.name} role="tab" type="button" aria-selected={k === i} tabIndex={k === i ? 0 : -1} onClick={() => setI(k)}
            className={`min-h-[76px] rounded-xl border p-3 text-left text-[13px] transition-colors ${k === i ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink"}`}>
            <b className="mb-0.5 block font-display text-[15px]">{k + 1}. {st.name}</b>
            {st.sub}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="mt-4 rounded-[18px] border border-line bg-white p-[26px]">
        <h3 className="text-[21px] font-bold">{i + 1}. {s.name}: {s.sub}</h3>
        <p className="mt-2">{s.text}</p>
        <div className="mt-4 overflow-x-auto whitespace-nowrap rounded-xl border border-line bg-paper px-5 py-4 font-[Cambria_Math,STIX_Two_Math,Georgia,serif] text-[19px]">
          {s.eq}
        </div>
      </div>
    </>
  );
}