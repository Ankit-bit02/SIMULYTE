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
  { slug: "release-1-0", category: "release", date: "2026-12-19", minutes: 4,
    title: "SIMULYTE 1.0",
    summary: "Structural design of RC and steel buildings to NBC 105:2020 and the IS codes, from the grid to the drawings.",
    body: [
      "SIMULYTE 1.0 takes a building from a blank grid to drawings for site in four steps: Model, Analyse, Design and Outputs. The steps sit at the top of the screen, each with its status, and a card on the left always says what to do next.",
      "Model: a three-step setup (shape, structure, site) or a typical building to start from. Rectangular, skewed and radial grids; openings, balconies and staircases; shear walls and lift cores; flat slabs with drop panels; steel frames with bracing and truss roofs.",
      "Analyse: static analysis for every load case and combination, modal analysis, NBC 105:2020 equivalent static and response spectrum, drift at ULS and SLS, torsion, soft storey and the other irregularity checks, P-Δ, and IS 875 Part 3 wind on walls and roofs.",
      "Design: IS 456 and IS 13920 for beams, columns, joints, slabs, walls and stairs; IS 800 for steel members, connections and base plates; isolated and combined footings, rafts and piles. Whatever fails is listed with what to do about it, and auto-size can grow the members for you.",
      "Outputs: the full calculation report, A1 drawings in PDF and DXF with a viewer for notes, clouds and revisions, the bar bending schedule and quantities, ETABS export and comparison, and augmented reality on a phone or laptop.",
      "Every release runs 22 benchmarks with known answers. This one passed all 102 checked values.",
    ] },
  { slug: "first-house", category: "tutorial", date: "2026-12-18", minutes: 6,
    title: "Design a house in four steps",
    summary: "From a blank start screen to the report and drawings for a four-storey RC house.",
    body: [
      "On the start screen choose New building. Step 1 is the shape: give it a name, set the bays along the front and the side, the number of storeys and their heights. The sketch on the right follows every change.",
      "Step 2 asks what holds the building up. For a house keep RC frame. Step 3 is the site: type the city and SIMULYTE fills in the zone factor from NBC 105 Table 4-5; then choose the soil type and the use. Create building makes the 3D model.",
      "On the Model step the building is shown in six parts: grid and storeys, structure, member sizes, walls and stairs, foundation, and site and loads. Open one to change it and the model is made again.",
      "Click Analyse. The left panel answers \"Is it safe?\": does the building sway too much, does it twist, is a storey soft, do the loads reach the ground. Any red card says what to change.",
      "Click Design, then Run design. Every member, joint, slab, stair and footing is checked. Whatever fails is red in 3D and listed with its fix. Change the sizes on the Model step, or use Fix with auto-size, and design again.",
      "When everything passes, Outputs shows Ready to build. Fill in the title block once, then download the calculation report and the drawings.",
    ] },
  { slug: "kathmandu-house", category: "case", date: "2026-12-17", minutes: 5,
    title: "A four-storey house in Kathmandu: 400 or 550 mm columns?",
    summary: "The default house fails the drift check on soil D. Here is what changes when the columns grow.",
    body: [
      "The building: 4.5, 3.5 and 4.5 m bays along the front, 4 and 5 m along the side, a 3.2 m ground storey and three 3 m storeys, RC frame in M25 with Fe 500 bars, in Kathmandu (Z = 0.35) on soil type D.",
      "With 400 mm columns on the lower floors the analysis says the building sways too much: the ground storey drifts 3.6% of its height along Y, against the NBC 105 limit of 2.5%. The design also finds 28 joints where the columns are too weak for the beams or the joint shear is too high.",
      "On the Model step, Member sizes, the column width and depth go up by 150 mm on every storey, so the bottom columns become 550 mm. The building is made again straight away.",
      "Now the largest drift is 2.03% (Floor 2, along Y), within the limit, and there is no torsional or soft-storey irregularity. The period is 0.612 s, the seismic weight 6685 kN and the base shear 877 kN (Cd = 0.1313).",
      "The design passes: 145 of 145 members, every joint, slab and footing. The bar bending schedule gives 190.4 m³ of concrete and 15.84 t of reinforcement, about 83 kg per m³.",
    ] },
  { slug: "drift-check", category: "article", date: "2026-12-15", minutes: 5,
    title: "Reading the drift check",
    summary: "What storey drift is, why NBC 105 limits it, and what to change when it fails.",
    body: [
      "Storey drift is how far one floor moves sideways relative to the floor below, divided by the storey height. It is the clearest single measure of how much a building sways in an earthquake.",
      "The analysis gives elastic drifts under the reduced design forces. NBC 105 asks for those to be multiplied by the ductility factor, so the design drift represents the real movement in the design earthquake. For an RC moment frame the factor is 4.",
      "SIMULYTE checks the design drift of every storey, in both directions and with the earthquake moved off centre both ways, against 0.025 at the ultimate limit state and 0.006 at the serviceability limit state.",
      "When drift fails, the frame is too flexible. Bigger columns help most, because a column's stiffness grows with the cube of its depth; deeper beams help too. Shear walls or a lift core change the picture entirely.",
    ] },
  { slug: "strong-column", category: "article", date: "2026-12-12", minutes: 6,
    title: "Strong column, weak beam: why joints fail first",
    summary: "The IS 13920 joint checks, and why bigger columns are usually the fix.",
    body: [
      "In a strong earthquake a frame is expected to crack and bend, but where it bends matters. If the beams yield, the floors stay up. If the columns yield, a whole storey can collapse.",
      "IS 13920 therefore asks that at every joint the columns are stronger in bending than the beams that frame into it: the sum of the column moment capacities must be at least 1.2 times the sum of the beam capacities.",
      "The second check is the joint itself, the block of concrete where beams and columns meet. Its shear capacity grows with the joint area, so a bigger column gives a bigger joint.",
      "Both checks point the same way. When joints fail, make the columns bigger before making the beams smaller. In SIMULYTE each failing joint is listed with its ratio and this fix, and auto-size applies it storey by storey.",
    ] },
  { slug: "zone-and-soil", category: "docs", date: "2026-12-10", minutes: 4,
    title: "Choosing the zone factor and the soil type",
    summary: "Where Z comes from, what the four soil types mean, and the importance classes.",
    body: [
      "The zone factor Z is the peak ground acceleration for a 475-year return period. NBC 105:2020 Table 4-5 lists it for 73 cities and municipalities; type one of them in the site step and SIMULYTE fills it in. For anywhere else, read Z from the code's zoning map.",
      "The soil type changes the shape of the spectrum. NBC 105 has four: A, stiff or hard sites; B, medium soils; C, soft soils; D, very soft soils. The code takes the Kathmandu Valley as type D. A soil investigation settles it.",
      "The importance factor is 1.0 for ordinary buildings such as houses, offices and shops, 1.25 for buildings where many people gather, and 1.5 for hospitals and buildings needed after an earthquake.",
    ] },
  { slug: "auto-size", category: "tutorial", date: "2026-12-08", minutes: 4,
    title: "Fixing a design with auto-size",
    summary: "Let SIMULYTE grow the members that fail, and see every change before it is applied.",
    body: [
      "After a design with failures, the next-step card offers Fix with auto-size. It works on member groups, column and beam sizes storey by storey, in 25 mm steps.",
      "Each pass designs the building, grows the groups that fail and, if you allow it, trims the ones with room to spare. When it settles you see every change, the old size and the new one, and why.",
      "Apply makes the building again with the new sizes and designs it; one Undo brings the old building back. Discard leaves it as it was.",
    ] },
  { slug: "verification", category: "research", date: "2026-12-05", minutes: 5,
    title: "Why we verify against known answers",
    summary: "The 22 benchmarks every SIMULYTE release must pass.",
    body: [
      "A program can produce plausible pictures and still be wrong. The only reliable defence is to run it on problems whose answers are known.",
      "SIMULYTE's suite has three parts. Eight analysis benchmarks: beams, a Timoshenko cantilever, a portal frame, P-Δ and natural frequencies. Three seismic ones: NBC 105 base shear for a short and a long period, and storey drifts. Eleven design ones, from the limiting moment of a beam to IS 13920 confining hoops.",
      "Analysis benchmarks agree to within 0.003%. Some design benchmarks are compared with values published in IS 456 and SP 16 tables, which are rounded to two or three figures, so they differ by up to about 1%.",
      "The full table, with every expected and computed value, is on the Technology page.",
    ] },
  { slug: "outputs", category: "docs", date: "2026-12-03", minutes: 4,
    title: "What is in the report and the drawings",
    summary: "The documents SIMULYTE hands over, and what each one is for.",
    body: [
      "The calculation report is a PDF with the codes and assumptions, the loads, the analysis, the earthquake and wind checks, and the design of every member, with the clause for each check. It is written for the municipality and the checking engineer.",
      "The drawings are A1 sheets: the foundation plan and footing details, the column layout and schedule, beam details for each floor, slab reinforcement for each floor, staircase details, and the bar bending schedule. Download them as PDF to print, or DXF for AutoCAD, BricsCAD or LibreCAD.",
      "In the drawing viewer you can add notes, revision clouds and revisions; they are saved with the building and printed on the PDF and DXF.",
      "The same building can be exported to ETABS as an .e2k file, with the same loads and combinations, and the ETABS results pasted back for a side-by-side comparison.",
    ] },
];

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });