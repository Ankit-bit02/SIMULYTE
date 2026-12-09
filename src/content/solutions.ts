import type { ViewerScene } from "@/components/ResultViewer";

export interface Solution {
  id: string;
  title: string;
  lead: string;
  text: string;
  points: string[];
  visual: { type: "viewer"; scene: ViewerScene; label: string } | { type: "seismic" };
}

export const solutions: Solution[] = [
  {
    id: "structural",
    title: "Structural analysis",
    lead: "Understand how structural components respond to applied physical forces.",
    text: "Apply dead, live, wind and earthquake loads, and see displacements, member forces, stresses and support reactions for every element. Equilibrium is checked on every run.",
    points: ["Linear static and P-Δ analysis", "Member forces along every member", "Reaction forces with equilibrium check"],
    visual: { type: "viewer", label: "Combined stress on the frame", scene: { kind: "building", mode: "stress", deform: 0.8 } },
  },
  {
    id: "seismic",
    title: "Seismic analysis",
    lead: "Analyse buildings for earthquakes to NBC 105:2020.",
    text: "Calculate natural periods and mode shapes, then run the equivalent static or response spectrum method with accidental torsion, check storey drift and irregularity, or integrate a ground motion record over time.",
    points: ["Equivalent static and response spectrum (CQC)", "Storey drift, torsion and irregularity checks", "Linear time history by modal superposition"],
    visual: { type: "seismic" },
  },
  {
    id: "material",
    title: "Material analysis",
    lead: "Explore how material properties change the physical response.",
    text: "Change Young's modulus, density or cracked-section factors and rerun. Axial stress shows how columns carry gravity load down to the supports.",
    points: ["Editable concrete and steel library", "Cracked and transformed sections", "Axial, bending and combined stress"],
    visual: { type: "viewer", label: "Axial stress in the members", scene: { kind: "building", mode: "axial", deform: 0.4 } },
  },
  {
    id: "optimization",
    title: "Structural optimization",
    lead: "Compare alternative configurations and design the one you choose.",
    text: "Save each configuration as a scenario with its inputs and results, compare peak stress, drift and steel quantities on a shared scale, then design and detail the reinforcement.",
    points: ["Scenario saving with full inputs", "Side-by-side views on one scale", "IS 456 design and IS 13920 detailing"],
    visual: { type: "viewer", label: "Two column sizes compared on one stress scale", scene: { kind: "compare" } },
  },
  {
    id: "education",
    title: "Research and education",
    lead: "An environment for engineering experimentation and computational learning.",
    text: "See the mesh, the equations and the verification tests. Students can predict a result by hand and check it against the solver.",
    points: ["Visible nodes, elements and DOFs", "Closed-form verification tests", "Step-by-step solver log"],
    visual: { type: "viewer", label: "Finite element mesh with nodes and supports", scene: { kind: "building", mode: "mesh", nodes: true, supports: true } },
  },
];