export interface Industry {
  slug: string;
  name: string;
  cardTitle: string;
  summary: string;
  challenges: string[];
  applications: string[];
  capabilities: string[];
  /** Its own page, when it has one. */
  page?: string;
}

export const industries: Industry[] = [
  { slug: "consultancy", name: "Structural consultancies", cardTitle: "Structural consultancies", page: "/practice",
    summary: "Design houses, apartments, schools and sheds to NBC 105 and the IS codes, and run the firm around them: quotations, permits, site and invoices.",
    challenges: ["Many small buildings, each needing a full design", "Reports and drawings take longer than the analysis", "Quotations, permits and payments tracked in notebooks and spreadsheets"],
    applications: ["Residential and commercial RC buildings", "Steel sheds and warehouses", "From the client's enquiry to the last invoice"],
    capabilities: ["NBC 105 analysis and IS 456 / 13920 / 800 design", "Calculation report and A1 drawings", "Practice management and client portal"] },
  { slug: "municipality", name: "Municipalities and checking engineers", cardTitle: "Permit review", page: "/municipalities",
    summary: "A review desk for submitted designs: check each building again independently, comment on its members and issue the decision letter. Free for municipalities.",
    challenges: ["Designs arrive from many consultants in many formats", "Little time to check each one", "Calculations are hard to follow"],
    applications: ["Independent check of submitted buildings", "Comments back to the firm, round after round", "Decision letters on the municipality's letterhead"],
    capabilities: ["Review desk with one reviewer per case", "Design check: members, joints and drift, worst first", "Return, approve or reject with a letter"] },
  { slug: "contractor", name: "Contractors and developers", cardTitle: "Contractors and developers",
    summary: "Quantities and bar bending schedules straight from the design, and drawings the site team can read.",
    challenges: ["Steel and concrete quantities needed early", "Bar bending done by hand on site", "Drawings that leave questions open"],
    applications: ["Concrete and steel quantities by bar size", "Bar bending schedule for the whole building", "Marked-up drawings with revisions"],
    capabilities: ["Bar bending schedule and quantities", "A1 drawings in PDF and DXF", "Notes, clouds and revisions on sheets"] },
  { slug: "public", name: "Schools, hospitals and public buildings", cardTitle: "Public buildings",
    summary: "Buildings where people gather or that must work after an earthquake, designed with the right importance factor.",
    challenges: ["Higher earthquake demand for important buildings", "Large open halls and long spans", "Many similar blocks across a programme"],
    applications: ["Importance factors 1.25 and 1.5 (NBC 105)", "Flat slabs and long-span steel roofs", "Typical blocks reused and changed quickly"],
    capabilities: ["NBC 105 importance classes", "Flat slabs, walls and steel roofs", "Templates and quick edits"] },
  { slug: "industrial", name: "Industrial and steel structures", cardTitle: "Industrial and steel",
    summary: "Warehouses, factories and workshops in steel, with bracing, truss roofs and wind on the roof.",
    challenges: ["Light roofs where wind uplift governs", "Bracing layouts that change the whole frame", "Connections and base plates"],
    applications: ["Portal frames and braced frames", "Truss roofs with IS 875 roof wind", "Steel floors on RC storeys"],
    capabilities: ["IS 800 members, connections and base plates", "IS 875 Part 3 wind", "Steel quantities"] },
  { slug: "academic", name: "Engineering colleges", cardTitle: "Teaching and research", page: "/colleges",
    summary: "Classes, assignments and marking around a real building design, from loads to drawings, with every formula and clause in view.",
    challenges: ["Students rarely see a complete building design", "Expensive licences limit access", "Hand calculations stop at one member"],
    applications: ["Assignments on real buildings, with the tools you allow", "Marking with comments on members", "Checking hand calculations against the software"],
    capabilities: ["Classes with join codes", "Assignments with locked tools", "Outputs watermarked for educational use"] },
];