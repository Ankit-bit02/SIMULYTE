export interface Solution {
  id: string;
  title: string;
  lead: string;
  text: string;
  points: string[];
  image: { src: string; alt: string };
}

export const solutions: Solution[] = [
  {
    id: "seismic",
    title: "Earthquake design to NBC 105",
    lead: "Know whether the building is safe in the design earthquake, and why.",
    text: "Pick the city and the soil, and SIMULYTE applies NBC 105:2020: the period, base shear and storey forces, modal and response spectrum analysis, drift, torsion, soft storey and P-Δ. The answer comes first in plain words; every number behind it is one click away.",
    points: ["Zone factor by city (NBC 105 Table 4-5)", "Equivalent static and response spectrum", "Drift, irregularity and stability checks"],
    image: { src: "/images/app/seismic.webp", alt: "Bending moments in 3D beside the NBC 105 seismic panel" },
  },
  {
    id: "rc",
    title: "RC building design",
    lead: "Every beam, column, joint and slab, designed and detailed.",
    text: "Members are designed for all load combinations to IS 456 and detailed for ductility to IS 13920: strong columns and weak beams, joint shear, confining hoops, laps and anchorage. Whatever fails is red in 3D and listed with what to do about it, and auto-size can grow the members for you.",
    points: ["IS 456 design and IS 13920 detailing", "Bars chosen, spaced and lapped", "Auto-sizing of failing members"],
    image: { src: "/images/app/design-fix.webp", alt: "Failing joints shown in red, each with its fix" },
  },
  {
    id: "walls",
    title: "Taller buildings with walls and cores",
    lead: "Apartments and offices that need more than a frame.",
    text: "Add a lift core or shear walls, or use flat slabs with drop panels. The walls are designed in and out of plane, coupling beams are checked, and the share of earthquake force the walls take is compared with the system you chose.",
    points: ["Shear walls, L-walls and lift cores", "Dual and wall systems (NBC 105)", "Flat slabs, punching shear and drop panels"],
    image: { src: "/images/app/core.webp", alt: "Six-storey apartment with a concrete lift core" },
  },
  {
    id: "steel",
    title: "Steel buildings and sheds",
    lead: "Warehouses, factories and steel floors on RC storeys.",
    text: "Steel moment frames and braced frames are designed to IS 800, with connections, base plates and truss roofs. Wind on the walls and roof follows IS 875 Part 3, including uplift.",
    points: ["IS 800 members and connections", "Bracing: X, chevron, V and single diagonal", "Truss roofs with IS 875 roof wind"],
    image: { src: "/images/app/steel.webp", alt: "Steel warehouse with a truss roof" },
  },
  {
    id: "drawings",
    title: "Drawings and documents for site",
    lead: "What the municipality, the checking engineer and the contractor need.",
    text: "The full calculation report, A1 drawings with the foundation plan, column and beam details, slab and stair reinforcement, and the bar bending schedule. View and mark them up in the app, then download PDF or DXF.",
    points: ["Calculation report with code clauses", "A1 drawings in PDF and DXF", "Bar bending schedule and quantities"],
    image: { src: "/images/app/drawing-beams.webp", alt: "Beam details drawing sheet in the drawing viewer" },
  },
  {
    id: "education",
    title: "Teaching and checking",
    lead: "See how a building is designed, step by step.",
    text: "A guided tour designs a house from scratch and explains each step with its formulas. Students and reviewers can follow every number to its clause, and compare the result with ETABS on the same building.",
    points: ["Guided tour with concept cards", "Formulas and clauses in the report", "ETABS export and comparison"],
    image: { src: "/images/app/analyse.webp", alt: "Plain-language earthquake verdicts" },
  },
];
