import { Activity, Building2, Cpu, Eye, Layers, Network, type LucideIcon } from "lucide-react";

export const technologies: { title: string; text: string; href: string; icon: LucideIcon }[] = [
  { title: "Finite element analysis", text: "Divides a structure into elements and nodes, then solves the stiffness equations of the whole system.", href: "/technology#fea", icon: Network },
  { title: "Structural mechanics", text: "Beam and plate theory relate loads, internal forces and displacements.", href: "/technology#physics", icon: Building2 },
  { title: "Computational modeling", text: "Geometry, materials and supports become a numerical model the solver can read.", href: "/technology#computational", icon: Cpu },
  { title: "Material behavior analysis", text: "Young's modulus, density and cracking factors change how members carry load.", href: "/technology#physics", icon: Layers },
  { title: "Dynamic simulation", text: "Natural periods, mode shapes and response to ground shaking over time.", href: "/solutions#seismic", icon: Activity },
  { title: "Advanced visualization", text: "Contours, deformed shapes and comparisons rendered straight from solver output.", href: "/technology#visualization", icon: Eye },
];

export const workflow = [
  { title: "Model", short: "Create or import a structural model.", detail: "Generate a frame from floors, bays and spans. Every node and member is editable, and fixed supports sit at the base." },
  { title: "Configure", short: "Assign materials and properties.", detail: "Columns (blue) and beams (teal) carry their own sections and materials: Young's modulus, density and a cracked-stiffness factor." },
  { title: "Simulate", short: "Apply forces and run the analysis.", detail: "Gravity and a triangular lateral load are applied, the global stiffness matrix is assembled, and the system is solved." },
  { title: "Analyze", short: "Examine stress, strain and deformation.", detail: "Combined stress is coloured along every member, and slabs show plate bending stress from the exact plate solution." },
  { title: "Optimize", short: "Evaluate alternatives.", detail: "Compare scenarios on one scale. Reducing columns from 450 to 350 mm raises peak stress, shown here side by side." },
];

export const differentiators = [
  { title: "Physics-based numerical computation", text: "Results come from assembling and solving the stiffness equations, never from lookup tables or animation." },
  { title: "Engineering-focused workflows", text: "Model, configure, simulate, analyse, compare: the order an engineer already thinks in." },
  { title: "Interactive 3D visualization", text: "Rotate, select and inspect members, with true values printed beside exaggerated deformation." },
  { title: "Scenario-based analysis", text: "Save configurations with their full inputs and outputs, then compare them side by side." },
  { title: "Accessible engineering tools", text: "Runs in a browser and explains its method, so students and small firms can use it too." },
  { title: "Extensible simulation architecture", text: "The solver is a separate, tested package, ready for new elements, codes and analysis types." },
];

export const researchAreas = [
  "Computational mechanics", "Numerical modelling", "Structural dynamics",
  "Material simulation", "Scientific computing", "Engineering visualization",
];