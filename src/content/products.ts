export const capabilityGroups: { area: string; items: string[] }[] = [
  {
    area: "Model",
    items: [
      "Three-step setup: shape, structure, site",
      "Typical buildings to start from",
      "Rectangular, skewed and radial grids",
      "Openings, balconies and staircases on the plan",
      "Shear walls and lift cores",
      "Flat slabs with drop panels",
      "Steel frames, bracing and truss roofs",
      "Table editor, undo and redo",
    ],
  },
  {
    area: "Analysis",
    items: [
      "Linear static analysis with an equilibrium check",
      "Modal analysis and mass participation",
      "NBC 105:2020 equivalent static and response spectrum",
      "Storey drift at ULS and SLS",
      "Torsion, soft storey and other irregularity checks",
      "P-Δ stability check",
      "IS 875 Part 3 wind, including roofs",
    ],
  },
  {
    area: "Design",
    items: [
      "IS 456 beams, columns and slabs",
      "IS 13920 ductile detailing and joint checks",
      "IS 800 steel members and connections",
      "Shear walls and coupling beams",
      "Staircases",
      "Bars chosen, spaced, lapped and anchored",
      "Auto-sizing of failing members",
    ],
  },
  {
    area: "Foundations",
    items: ["Isolated and combined footings", "Raft with ground beams", "Pile foundations from a borehole log", "Tie beams at plinth level"],
  },
  {
    area: "Outputs",
    items: [
      "Full calculation report (PDF)",
      "A1 structural drawings: PDF and DXF",
      "Bar bending schedule and quantities",
      "Drawing viewer with notes, clouds and revisions",
      "ETABS .e2k export and result comparison",
      "View the building in AR on a phone or laptop",
    ],
  },
  {
    area: "Quality",
    items: ["22 benchmarks with known answers on every release", "Plain-language verdicts with the numbers behind them", "Guided tour for new users"],
  },
];

export const analysisTypes: { name: string; text: string }[] = [
  { name: "Linear static", text: "Solves [K]{u} = {F} for every load case and combination: displacements, member forces and reactions, with an equilibrium check on every run." },
  { name: "Modal", text: "Natural periods, mode shapes and mass participation, shown moving in 3D." },
  { name: "NBC 105:2020 seismic", text: "Equivalent static and response spectrum methods, chosen automatically where the code allows, with drift, torsion, irregularity and P-Δ checks." },
  { name: "IS 875 wind", text: "Wind pressures on the walls and roof, carried into the design load combinations." },
];

export const productWorkflow: [string, string][] = [
  ["Model", "describe the grid, storeys, structure and site, or start from a typical building."],
  ["Analyse", "see whether it sways, twists or has a soft storey, in plain words and in numbers."],
  ["Design", "every member, joint, slab, stair and footing is checked and its bars are chosen."],
  ["Outputs", "download the report, the drawings and the quantities, or open the building in ETABS."],
];

export const formats: { format: string; use: string }[] = [
  { format: "Model file (JSON)", use: "Save and open buildings" },
  { format: "Calculation report (PDF)", use: "Submission and checking" },
  { format: "Structural drawings (PDF, A1 or A3)", use: "Printing for site" },
  { format: "Structural drawings (DXF)", use: "AutoCAD, BricsCAD, LibreCAD" },
  { format: "Any DXF drawing", use: "View the architect's plans in the app" },
  { format: "ETABS model (.e2k)", use: "Independent check in ETABS" },
  { format: "3D model (glTF, USDZ)", use: "Augmented reality" },
];

export const specs: [string, string][] = [
  ["Seismic code", "NBC 105:2020"],
  ["Concrete design", "IS 456:2000, IS 13920:2016"],
  ["Steel design", "IS 800:2007"],
  ["Loads", "IS 875 Parts 1–3"],
  ["Elements", "3D frame elements with rigid zones and releases"],
  ["Solver", "Direct stiffness method"],
  ["Units", "kN, m and mm, MPa"],
  ["Verification", "22 benchmarks, 102 checked values per release"],
];

export const requirements: [string, string][] = [
  ["Browser", "Latest Chrome, Edge, Firefox or Safari"],
  ["Graphics", "Any computer with WebGL"],
  ["Memory", "8 GB RAM recommended"],
  ["Saving", "Buildings are saved automatically in your browser"],
];
