export const capabilities: { name: string; area: string }[] = [
  { name: "3D frame modelling and storey generator", area: "Model" },
  { name: "Per-member section and material editing", area: "Model" },
  { name: "Concrete, steel and reinforcement library", area: "Materials" },
  { name: "Cracked and transformed sections", area: "Materials" },
  { name: "Fixed, pinned, roller and spring supports", area: "Supports" },
  { name: "Rigid floor diaphragms", area: "Model" },
  { name: "Shell elements for slabs and walls", area: "Elements" },
  { name: "Dead, live, wind and earthquake load cases", area: "Loads" },
  { name: "NBC 105:2020 load combinations", area: "Loads" },
  { name: "Linear static, modal and P-Δ analysis", area: "Analysis" },
  { name: "NBC 105:2020 equivalent static method", area: "Seismic" },
  { name: "NBC 105:2020 response spectrum (CQC)", area: "Seismic" },
  { name: "Linear seismic time history", area: "Seismic" },
  { name: "Storey drift and irregularity checks", area: "Seismic" },
  { name: "RC beam and column design to IS 456:2000", area: "Design" },
  { name: "Ductile detailing to IS 13920:2016", area: "Design" },
  { name: "Strong-column / weak-beam and joint shear checks", area: "Design" },
  { name: "Steel member checks to IS 800:2007", area: "Design" },
  { name: "Automatic bar selection and hoop spacing", area: "Design" },
  { name: "Stress, strain and displacement contours", area: "Results" },
  { name: "Scenario comparison", area: "Results" },
  { name: "PDF calculation reports and CSV export", area: "Output" },
  { name: "DXF and IFC import, DXF drawing export", area: "Interop" },
  { name: "Team workspaces and desktop edition", area: "Platform" },
  { name: "Verification test suite", area: "Quality" },
];

export const analysisTypes: { name: string; tag: string; text: string }[] = [
  { name: "Linear static", tag: "Analysis",
    text: "Solves [K]{u} = {F} for displacements, member forces, stresses and reactions, with an equilibrium check on every run." },
  { name: "Modal", tag: "Analysis",
    text: "Natural periods, mode shapes and mass participation from the generalised eigenproblem, with rigid floor diaphragms." },
  { name: "Equivalent static and response spectrum", tag: "NBC 105:2020",
    text: "Base shear, storey forces with accidental torsion, CQC modal combination scaled to the static base shear, drift and irregularity checks." },
  { name: "P-Δ and time history", tag: "Advanced",
    text: "Second-order effects from gravity on the displaced frame, and modal time history under recorded or synthetic ground motion." },
  { name: "RC design and detailing", tag: "IS 456 · IS 13920",
    text: "Beam flexure and shear, biaxial column design, ductile detailing, capacity shear, strong-column / weak-beam and joint shear." },
  { name: "Steel member checks", tag: "IS 800:2007",
    text: "Axial, bending and combined checks for steel frames, with utilisation shown on every member." },
];

export const productWorkflow: [string, string][] = [
  ["Model", "generate a frame from storeys, bays and spans, or import a DXF or IFC model."],
  ["Configure", "assign concrete or steel, section sizes, cracked stiffness and floor diaphragms."],
  ["Load", "dead, live, wind and earthquake cases, with NBC 105:2020 combinations built for you."],
  ["Solve", "static, modal, response spectrum, P-Δ or time history, with each solver step logged."],
  ["Check", "storey drift, irregularity and torsion against NBC 105:2020."],
  ["Design", "reinforcement for every beam and column, detailed to IS 13920:2016."],
  ["Report", "a PDF calculation report, CSV results and DXF drawings for the drawing set."],
];

export const formats: { format: string; use: string }[] = [
  { format: "Model JSON (versioned schema)", use: "Import and export" },
  { format: "Results JSON", use: "Export" },
  { format: "PDF calculation report", use: "Export" },
  { format: "CSV and Excel results", use: "Export" },
  { format: "DXF", use: "Geometry import and drawing export" },
  { format: "IFC", use: "Geometry import" },
];

export const specs: [string, string][] = [
  ["Element types", "3D Euler–Bernoulli frame (12 DOF), shell elements"],
  ["Solver", "Direct stiffness method, banded Cholesky factorisation"],
  ["Eigen solver", "Subspace iteration with Rayleigh–Ritz"],
  ["Modal combination", "CQC with 5% damping, 90% mass participation"],
  ["Time integration", "Newmark average acceleration"],
  ["Design codes", "NBC 105:2020, IS 456:2000, IS 13920:2016, IS 800:2007"],
  ["Units", "SI internally; kN, m, mm and MPa shown"],
  ["Verification", "Closed-form benchmark suite, equilibrium check per run"],
];

export const requirements: [string, string][] = [
  ["Browser", "Latest two versions of Chrome, Edge, Firefox or Safari"],
  ["Desktop edition", "Windows 10 or 11, 64-bit"],
  ["Graphics", "WebGL 2 capable GPU"],
  ["Memory", "8 GB RAM recommended"],
  ["Connection", "Broadband for cloud solving; the desktop edition works offline"],
];

export const codes: { code: string; title: string; text: string }[] = [
  { code: "NBC 105:2020", title: "Seismic design of buildings in Nepal",
    text: "Spectral shape factor, equivalent static and response spectrum methods, load combinations, drift limits and irregularity." },
  { code: "IS 456:2000", title: "Plain and reinforced concrete",
    text: "Limit state design of beams and columns: flexure, shear, axial load with biaxial bending, minimum and maximum steel." },
  { code: "IS 13920:2016", title: "Ductile detailing of RC structures",
    text: "Beam and column detailing, special confining hoops, capacity shear, strong-column / weak-beam and joint shear." },
  { code: "IS 800:2007", title: "General construction in steel",
    text: "Member checks for steel frames under axial force, bending and their combination." },
];
