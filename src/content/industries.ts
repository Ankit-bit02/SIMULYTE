export interface Industry {
  slug: string;
  name: string;
  cardTitle: string;
  summary: string;
  challenges: string[];
  applications: string[];
  capabilities: string[];
}

export const industries: Industry[] = [
  { slug: "civil", name: "Civil engineering", cardTitle: "Structural and civil engineering",
    summary: "Analyse, design and detail RC and steel buildings to NBC 105:2020, IS 456 and IS 13920.",
    challenges: ["Concrete and steel frames that must resist gravity, wind and earthquakes", "Meeting NBC 105:2020 drift and irregularity limits", "Detailing every beam and column for ductility"],
    applications: ["Seismic analysis of multi-storey buildings", "Beam and column reinforcement design", "Section-size and layout studies"],
    capabilities: ["Equivalent static and response spectrum", "IS 456 design with IS 13920 detailing", "PDF calculation reports and DXF drawings"] },
  { slug: "infrastructure", name: "Construction and infrastructure", cardTitle: "Infrastructure development",
    summary: "Review and compare structural options for public buildings, hospitals, schools and facilities.",
    challenges: ["Many building types under one programme", "Reviewing designs from different consultants", "Communicating structural behaviour to non-engineers"],
    applications: ["Independent re-analysis of consultant designs", "Visual results for review meetings", "Scenario comparison of alternatives"],
    capabilities: ["IFC and DXF model import", "Scenario comparison", "Team workspaces with shared projects"] },
  { slug: "hydropower", name: "Hydropower", cardTitle: "Hydropower and energy",
    summary: "Powerhouse, control and switchyard structures under the high seismic demand of mountain sites.",
    challenges: ["Powerhouse and switchyard structures", "Seismic demand in mountain regions", "Heavy concrete walls and slabs alongside frames"],
    applications: ["Powerhouse frames under response spectrum and time history loading", "Shell models of walls and slabs", "Crane and equipment support frames"],
    capabilities: ["Frame and shell elements", "Time history with recorded ground motion", "RC and steel design checks"] },
  { slug: "geotechnical", name: "Geotechnical engineering", cardTitle: "Geotechnical engineering",
    summary: "Represent foundation flexibility with spring supports and see how it changes the way the frame carries load.",
    challenges: ["Foundation flexibility changes how frames carry load", "Retaining and basement structures", "Soil–structure interaction under earthquakes"],
    applications: ["Spring supports for footing and raft flexibility", "Basement walls as shell elements", "Sensitivity studies of support stiffness"],
    capabilities: ["Elastic spring supports", "Shell elements for walls", "Scenario comparison of support assumptions"] },
  { slug: "mechanical", name: "Mechanical engineering", cardTitle: "Mechanical engineering",
    summary: "Steel platforms, pipe racks and equipment support frames under static and dynamic loads.",
    challenges: ["Equipment support frames and platforms", "Vibration of supporting structures", "Checking steel members against code"],
    applications: ["Steel support frames under static loads", "Natural frequencies of support structures", "Member utilisation checks"],
    capabilities: ["Steel frames and modal analysis", "IS 800:2007 member checks", "CSV results for further processing"] },
  { slug: "academic", name: "Academic research", cardTitle: "Research and education",
    summary: "A transparent solver for teaching structural analysis, earthquake engineering and RC design.",
    challenges: ["Students rarely see the full chain from equations to results", "Expensive licences limit access", "Assignments need reproducible models"],
    applications: ["Classroom demonstrations of FEA and dynamics", "Verification exercises against hand calculations", "Research built on a tested core"],
    capabilities: ["Open method and verification tests", "Free student plan", "Classroom and site licences"] },
];
