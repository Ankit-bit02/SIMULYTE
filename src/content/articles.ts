export type ArticleCategory = "article" | "tutorial" | "docs" | "research" | "release" | "case";

export const categoryLabels: Record<ArticleCategory, string> = {
  article: "Technical articles", tutorial: "Tutorials", docs: "Documentation",
  research: "Research", release: "Release notes", case: "Case studies",
};

export interface Article {
  slug: string;
  category: ArticleCategory;
  title: string;
  summary: string;
  date: string;      // ISO
  minutes: number;
  body: string[];    // paragraphs; empty for live case studies
  live?: boolean;    // body built from live solver results
}

export const articles: Article[] = [
  { slug: "stiffness-matrix", category: "article", date: "2026-11-20", minutes: 6,
    title: "What a stiffness matrix actually tells you",
    summary: "A plain explanation of [K]{u} = {F}, and why every number in K is a physical stiffness.",
    body: [
      "A stiffness matrix lists how hard a structure pushes back when you move one of its degrees of freedom. Entry Kij is the force at DOF i when DOF j moves by one unit and every other DOF is held still.",
      "For a single beam, those entries come straight from beam theory: EA/L for stretching, 12EI/L³ for sideways movement, 4EI/L for rotation. Nothing in the matrix is empirical.",
      "Assembling a whole building adds each member's contribution at the nodes it touches. The global matrix is mostly zeros, because each node connects to only a few members, which is why banded and sparse solvers work so well.",
      "A useful check: an unsupported structure has a singular K. It can move as a rigid body with no resistance. Supports remove those motions, and the solver can then find a unique displacement.",
    ] },
  { slug: "first-frame", category: "tutorial", date: "2026-11-18", minutes: 8,
    title: "Your first frame analysis in five steps",
    summary: "Generate a frame, add supports and loads, solve, and read the results.",
    body: [
      "Start from the sample five-storey frame: three bays each way, 450 mm columns and 300 × 450 mm beams.",
      "Check that every base node is fixed. Without supports the solver reports a singular matrix instead of a result.",
      "Enable gravity and add a lateral load. Run the simulation and watch the log: mesh, assembly, factorisation, recovery.",
      "Switch the contour between combined stress and displacement. The deformation is exaggerated; the true maximum displacement is printed next to it.",
      "Save the result as a scenario, change the column size, rerun, and compare the two.",
    ] },
  { slug: "verification", category: "article", date: "2026-11-15", minutes: 5,
    title: "Why we verify against closed-form solutions",
    summary: "How exact textbook answers keep a finite element solver honest.",
    body: [
      "A solver can produce plausible pictures and still be wrong. The only reliable defence is to run it on problems whose exact answers are known.",
      "For a cantilever with a tip load, beam theory gives δ = PL³/3EI. A correct frame element reproduces it to rounding error. The technology page runs that test live.",
      "We keep a growing suite: axial bars, fixed-ended beams, propped cantilevers, plates, natural frequencies and single-oscillator time histories. Every solver change has to pass all of them before release.",
    ] },
  { slug: "model-schema", category: "docs", date: "2026-11-12", minutes: 4,
    title: "Model JSON schema, version 0.1",
    summary: "Structure of the model file: nodes, members, sections, materials, supports and loads.",
    body: [
      "A model file is JSON with a schema_version field, so older files keep opening as the format grows.",
      "nodes is a list of id, x, y and z in metres. members list two node ids, a section id and a material id. supports map node ids to fixed, pinned, roller or free.",
      "load_cases hold gravity settings, point loads, member loads and lateral or seismic definitions. Results return as separate JSON with the solver version and an input hash.",
    ] },
  { slug: "cracked-sections", category: "research", date: "2026-11-08", minutes: 7,
    title: "Cracked-section stiffness in RC frames: a practical note",
    summary: "How stiffness modifiers for columns and beams change periods and drift.",
    body: [
      "Reinforced concrete cracks under service loads, so its effective stiffness is lower than the gross section suggests. Common practice reduces column inertia to about 70% and beam inertia to about 35%.",
      "Lower stiffness lengthens natural periods and increases drift. Stresses from gravity loads change much less, because they depend mainly on equilibrium.",
      "Our platform applies these factors as an option and uses the gross section modulus for stress, so the stiffness reduction does not distort stress values.",
    ] },
  { slug: "release-0-1", category: "release", date: "2026-11-29", minutes: 3,
    title: "Prototype release 0.1",
    summary: "Linear static, modal and linear time-history analysis in the browser.",
    body: [
      "First public prototype of the Structural Simulation Platform.",
      "Included: 3D frame generator, materials, supports, gravity, point, member, lateral, wind and ground-motion loads; linear static, modal and time-history analysis; contours, comparison and a verification tab.",
      "Known limits: no rigid diaphragm, no shells, no design checks. See the roadmap for what comes next.",
    ] },
  { slug: "modal-reading", category: "tutorial", date: "2026-11-05", minutes: 6,
    title: "Reading a modal analysis: periods and mass participation",
    summary: "What the first modes tell you about how a building will sway.",
    body: [
      "Modal analysis finds the shapes a structure naturally vibrates in, and the period of each.",
      "The first two modes of a regular frame are usually sway in each horizontal direction; the third is often twist. Long periods mean a flexible building.",
      "Mass participation shows how much of the building's mass moves in each mode. Seismic practice asks for enough modes to capture most of the mass in each direction.",
    ] },
  { slug: "column-size-case", category: "case", date: "2026-11-27", minutes: 4, live: true,
    title: "Illustrative case: comparing column sizes on a five-storey frame",
    summary: "Two scenarios solved live in the browser, side by side.",
    body: [] },
];

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });