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
      "Start from the sample five-storey frame: three bays each way, 450 mm columns and 300 × 450 mm beams. Each floor level is set up as a storey with a rigid diaphragm.",
      "Check that every base node is fixed. Without supports the solver reports a singular matrix instead of a result.",
      "Add dead and live loads to the beams and set the seismic parameters: zone factor, importance class and soil type. SIMULYTE builds the NBC 105:2020 load combinations for you.",
      "Run the analysis and watch the log: assembly, factorisation, modal solution, recovery. Switch the contour between combined stress and displacement; the deformation is exaggerated, and the true maximum is printed next to it.",
      "Save the result as a scenario, change the column size, rerun, and compare the two. When you are happy, run the design and open the calculation report.",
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
    title: "Model JSON schema, version 1.0",
    summary: "Structure of the model file: nodes, members, sections, materials, supports and loads.",
    body: [
      "A model file is JSON with a schema_version field, so older files keep opening as the format grows.",
      "nodes is a list of id, x, y and z in metres. members list two node ids, a section id, a material id and a type (beam, column or brace). supports map node ids to their restraints.",
      "storeys group the floor levels and their rigid diaphragms. load_cases and loads hold dead, live, wind and earthquake definitions, and seismic holds the NBC 105:2020 parameters.",
      "Results return as separate JSON with the solver version and an input hash, so every report can be traced back to the exact model that produced it.",
    ] },
  { slug: "cracked-sections", category: "research", date: "2026-11-08", minutes: 7,
    title: "Cracked-section stiffness in RC frames: a practical note",
    summary: "How stiffness modifiers for columns and beams change periods and drift.",
    body: [
      "Reinforced concrete cracks under service loads, so its effective stiffness is lower than the gross section suggests. Common practice reduces column inertia to about 70% and beam inertia to about 35%.",
      "Lower stiffness lengthens natural periods and increases drift. Stresses from gravity loads change much less, because they depend mainly on equilibrium.",
      "SIMULYTE applies these factors as an option and uses the gross section modulus for stress, so the stiffness reduction does not distort stress values.",
    ] },
  { slug: "release-1-0", category: "release", date: "2026-12-09", minutes: 3,
    title: "SIMULYTE 1.0",
    summary: "Analysis to NBC 105:2020, RC design to IS 456 and IS 13920, and calculation reports.",
    body: [
      "SIMULYTE 1.0 takes a building from model to signed-off calculations in one tool.",
      "Modelling: 3D frame and shell elements, storey generator, rigid floor diaphragms, concrete and steel libraries, spring supports, and DXF and IFC import.",
      "Analysis: linear static, modal, P-Δ and linear time history, with the NBC 105:2020 equivalent static and response spectrum methods, accidental torsion, storey drift and irregularity checks.",
      "Design: IS 456:2000 beam and column design, IS 13920:2016 ductile detailing with bars and hoops chosen for you, strong-column / weak-beam and joint shear checks, and IS 800:2007 steel member checks.",
      "Output: PDF calculation reports, CSV results and DXF drawings. Available in the browser and as a Windows desktop edition, with team workspaces for consultancies.",
    ] },
  { slug: "nbc105-methods", category: "article", date: "2026-12-05", minutes: 7,
    title: "Equivalent static or response spectrum? Choosing an NBC 105:2020 method",
    summary: "When the code lets you use the equivalent static method, and what the response spectrum method adds.",
    body: [
      "NBC 105:2020 allows the equivalent static method for buildings up to 15 m tall, for buildings with a fundamental period under 0.5 s, and for regular buildings under 40 m. Everything else needs a dynamic method.",
      "The equivalent static method takes the period from the empirical formula, builds the base shear from the spectral shape factor, and distributes it up the height with an exponent k between 1 and 2. Accidental torsion is added with a 10% eccentricity.",
      "The response spectrum method uses the building's own modes. SIMULYTE adds modes until 90% of the mass participates, combines them with CQC, and scales the result up if the dynamic base shear falls below the static one, as the code requires.",
      "Whichever method you use, SIMULYTE checks storey drift at the ultimate and serviceability limit states, flags soft storeys, mass, geometric and torsional irregularity, and tells you which method the code permits for your building.",
    ] },
  { slug: "rc-design-workflow", category: "tutorial", date: "2026-12-02", minutes: 8,
    title: "From analysis to reinforcement: RC design in SIMULYTE",
    summary: "How beams and columns are designed to IS 456 and detailed to IS 13920, step by step.",
    body: [
      "Design starts from the NBC 105:2020 combinations. For every member, SIMULYTE records the internal forces along its length in every combination, so a column sees its axial force together with the moments that act at the same time.",
      "Beams are designed in three zones: each end quarter and the middle half. Each zone gets top steel for hogging, bottom steel for sagging and stirrups for shear. Columns get the least steel that satisfies the biaxial interaction at both ends in every combination.",
      "IS 13920 detailing then raises the steel where ductility needs it: minimum steel on both faces, bottom steel at the supports at least half the top steel, and stirrups designed for the shear the beam develops when both ends reach their moment capacity.",
      "Finally the areas become bars. SIMULYTE picks bar sizes that fit in one layer, chooses hoop sizes and spacing, then checks strong-column / weak-beam and joint shear with the bars actually provided.",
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