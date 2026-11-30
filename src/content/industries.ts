export type SupportStatus = "supported" | "future";

export interface Industry {
  slug: string;
  name: string;
  cardTitle: string;
  summary: string;
  status: SupportStatus;
  challenges: string[];
  applications: string[];
  capabilities: string[];
}

export const industries: Industry[] = [
  { slug: "civil", name: "Civil engineering", cardTitle: "Structural and civil engineering", status: "supported",
    summary: "Analyse building frames under gravity, wind and earthquake loads before construction.",
    challenges: ["Concrete and steel frames that must resist gravity, wind and earthquakes", "Checking sway and stress in early design", "Comparing column and beam sizes quickly"],
    applications: ["Frame analysis under combined loads", "Seismic response of multi-storey buildings", "Section-size studies"],
    capabilities: ["3D frame model and generator", "Linear static, modal, time history", "Stress, strain, deformation, reactions"] },
  { slug: "infrastructure", name: "Construction and infrastructure", cardTitle: "Infrastructure development", status: "supported",
    summary: "Use frame models to study structural options for public buildings and facilities.",
    challenges: ["Many building types under one programme", "Reviewing designs from different consultants", "Communicating structural behaviour to non-engineers"],
    applications: ["Independent re-analysis of simple frames", "Visual results for review meetings", "Scenario comparison of alternatives"],
    capabilities: ["Frame analysis, comparison and visual results today", "Bridges, plates and shells planned"] },
  { slug: "hydropower", name: "Hydropower", cardTitle: "Hydropower and energy", status: "future",
    summary: "Powerhouse frames can be studied today; dams, tunnels and penstocks need future element types.",
    challenges: ["Powerhouse and switchyard structures", "Seismic demand in mountain regions", "Large concrete structures with complex geometry"],
    applications: ["Powerhouse building frames under seismic loading", "Future: solid and shell models for intakes and dams"],
    capabilities: ["Frame elements for powerhouse buildings", "Solid elements and fluid loads planned"] },
  { slug: "geotechnical", name: "Geotechnical engineering", cardTitle: "Geotechnical engineering", status: "future",
    summary: "Soil and foundation modelling is on the roadmap. Supports are treated as ideal today.",
    challenges: ["Foundation flexibility changes how frames carry load", "Slope and retaining structures", "Soil–structure interaction under earthquakes"],
    applications: ["Future: spring supports for foundation flexibility", "Future: soil–structure interaction"],
    capabilities: ["Ideal fixed, pinned and roller supports today", "Elastic spring supports planned"] },
  { slug: "mechanical", name: "Mechanical engineering", cardTitle: "Mechanical engineering", status: "future",
    summary: "Steel frames and supports can be modelled today; machine parts need solid elements that are planned.",
    challenges: ["Equipment support frames and platforms", "Vibration of supporting structures", "Component stress in machine parts"],
    applications: ["Steel support frames under static loads", "Natural frequencies of support structures", "Future: solid-element component analysis"],
    capabilities: ["Steel frames, modal analysis", "Solid elements planned"] },
  { slug: "academic", name: "Academic research", cardTitle: "Research and education", status: "supported",
    summary: "A transparent solver for teaching structural analysis and earthquake engineering.",
    challenges: ["Students rarely see the full chain from equations to results", "Expensive licences limit access", "Assignments need reproducible models"],
    applications: ["Classroom demonstrations of FEA and dynamics", "Verification exercises against hand calculations", "Research prototypes built on a tested core"],
    capabilities: ["Open method, verification tests, scenario comparison", "Classroom licensing planned"] },
];