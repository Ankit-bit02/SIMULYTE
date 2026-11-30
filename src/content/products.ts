import type { Status } from "@/components/StatusTag";

export const capabilities: { name: string; area: string; status: Status }[] = [
  { name: "3D frame modelling and generator", area: "Model", status: "available" },
  { name: "Per-member section and material editing", area: "Model", status: "available" },
  { name: "Concrete, steel and reinforcement library", area: "Materials", status: "available" },
  { name: "Cracked and transformed sections", area: "Materials", status: "available" },
  { name: "Fixed, pinned and roller supports", area: "Supports", status: "available" },
  { name: "Gravity, point, member, lateral and wind loads", area: "Loads", status: "available" },
  { name: "Earthquake ground motion input", area: "Loads", status: "available" },
  { name: "Linear static, modal and linear time history", area: "Analysis", status: "available" },
  { name: "Stress, strain and displacement contours", area: "Results", status: "available" },
  { name: "Scenario comparison", area: "Results", status: "available" },
  { name: "Verification test suite", area: "Quality", status: "available" },
  { name: "NBC 105:2020 response spectrum", area: "Analysis", status: "planned" },
  { name: "Rigid diaphragms and P-Δ", area: "Analysis", status: "planned" },
  { name: "Shell elements for slabs and walls", area: "Elements", status: "planned" },
  { name: "RC and steel design checks", area: "Design", status: "planned" },
  { name: "PDF reports and CSV export", area: "Output", status: "planned" },
  { name: "DXF and IFC import", area: "Interop", status: "planned" },
  { name: "Team workspaces and offline desktop", area: "Platform", status: "planned" },
];

export const analysisTypes: { name: string; text: string; status: Status }[] = [
  { name: "Linear static", status: "available",
    text: "Solves [K]{u} = {F} for displacements, member forces, stresses, strains and reactions, with an equilibrium check on every run." },
  { name: "Modal", status: "available",
    text: "Natural periods, mode shapes and mass participation from the generalised eigenproblem." },
  { name: "Linear seismic time history", status: "available",
    text: "Modal superposition with Newmark integration under a defined ground acceleration. Educational, not code-certified." },
  { name: "Response spectrum, P-Δ and nonlinear pushover", status: "planned",
    text: "On the roadmap after the verification gates below." },
];

export const productWorkflow: [string, string][] = [
  ["Model", "generate a frame from floors, bays and spans, then edit members."],
  ["Configure", "assign concrete or steel, section sizes and cracked stiffness."],
  ["Constrain", "fixed, pinned or roller supports."],
  ["Load", "gravity, point, member, lateral, wind and ground motion."],
  ["Solve", "watch each solver step and its log."],
  ["Inspect", "contours, deformed shape, reactions and member forces."],
  ["Compare and report", "save scenarios and generate a calculation report."],
];

export const formats: { format: string; use: string; status: Status }[] = [
  { format: "Model JSON (versioned schema)", use: "Input and output", status: "available" },
  { format: "Results JSON", use: "Output", status: "available" },
  { format: "PDF calculation report", use: "Output", status: "planned" },
  { format: "CSV and Excel results", use: "Output", status: "planned" },
  { format: "DXF, IFC", use: "Geometry import", status: "planned" },
];

export const specs: [string, string][] = [
  ["Element type", "3D Euler–Bernoulli frame, 12 DOF"],
  ["Plates", "Kirchhoff plate, Navier series solution"],
  ["Solver", "Direct stiffness method, banded Cholesky factorisation"],
  ["Eigen solver", "Subspace iteration with Rayleigh–Ritz"],
  ["Time integration", "Newmark average acceleration"],
  ["Sections", "Rectangular; cracked and transformed options"],
  ["Units", "SI internally; kN, mm and MPa shown"],
  ["Verification", "Closed-form benchmark suite, equilibrium check per run"],
];

export const requirements: [string, string][] = [
  ["Browser", "Latest two versions of Chrome, Edge, Firefox or Safari"],
  ["Graphics", "WebGL 2 capable GPU"],
  ["Memory", "8 GB RAM recommended"],
  ["Connection", "Broadband for cloud solving; offline desktop edition planned"],
];

export const roadmap: { version: string; theme: string; text: string; status: Status }[] = [
  { version: "Version 1", theme: "Learn and check", status: "current",
    text: "Frame analysis, modal, time history, scenarios and the verification suite." },
  { version: "Version 1.x", theme: "Code-ready analysis", status: "planned",
    text: "Rigid diaphragm, P-Δ, NBC 105:2020 response spectrum and load combinations." },
  { version: "Version 2", theme: "Professional design", status: "planned",
    text: "Shells, RC and steel design checks, IFC import and team workspaces." },
  { version: "Version 3", theme: "Platform", status: "planned",
    text: "Nonlinear pushover, soil springs, more design codes and a public API." },
];