export const hero = {
  titleStart: "Design a",
  rotating: ["house", "school block", "hotel", "steel warehouse"],
  titleEnd: "that passes NBC 105.",
  lead: "Describe the building in three short steps. SIMULYTE analyses it, checks it against NBC 105 and the IS codes, sizes every member and draws it for site.",
  video: {
    src: "/videos/hero-app.mp4",
    poster: "/videos/hero-app-poster.webp",
    width: 1600,
    height: 1000,
    label: "SIMULYTE at work: a four-storey house is described in three steps, modelled in 3D, checked for earthquake, designed, and handed over as a report and drawings",
  },
  chips: [
    { label: "Designed to", value: "NBC 105 · IS 456 · IS 13920" },
    { label: "Hands over", value: "Report · Drawings · BBS" },
  ],
};

export const methods = [
  "NBC 105:2020 seismic design",
  "IS 456 · IS 13920 RC design",
  "IS 800 steel design",
  "IS 875 wind",
  "Modal and response spectrum",
  "Drift, torsion and soft storey checks",
  "Slabs, stairs and shear walls",
  "Footings, raft and piles",
  "Auto-sizing of members",
  "Bar bending schedule",
  "A1 drawings · PDF · DXF",
  "ETABS export",
];

export const workflow = {
  title: "From a blank grid to drawings for site.",
  lead: "Four steps on one building. The app always shows where you are and what to do next.",
  steps: [
    {
      n: "01",
      title: "Model",
      text: "Pick a typical building or describe yours: grid, storeys, structure and site. Change any part and the 3D model follows.",
      facts: ["Three-step setup", "RC frame, lift core, flat slab, steel", "NBC 105 zone by city"],
      image: { src: "/images/home/app-model.webp", width: 1600, height: 1000, alt: "Model step: the building in six parts on the left, a four-storey frame in 3D" },
    },
    {
      n: "02",
      title: "Analyse",
      text: "Is it safe? Sway, twist and soft storey are answered in plain words, with the NBC 105 numbers one click away.",
      facts: ["Static, modal, response spectrum", "Drift and regularity checks", "Equilibrium on every run"],
      image: { src: "/images/home/app-analyse.webp", width: 1600, height: 1000, alt: "Analyse step: earthquake verdicts on the left, the deflected frame in 3D" },
    },
    {
      n: "03",
      title: "Design",
      text: "Every beam, column, joint, slab, stair and footing is checked for all load combinations. Whatever fails is listed with what to do about it.",
      facts: ["IS 456 · IS 13920 · IS 800", "Bars chosen and detailed", "Fix with auto-size"],
      image: { src: "/images/home/app-design.webp", width: 1600, height: 1000, alt: "Design step: failing joints in red, each with its fix" },
    },
    {
      n: "04",
      title: "Outputs",
      text: "Download the calculation report and the A1 drawings, check the quantities, or open the same building in ETABS.",
      facts: ["Calculation report (PDF)", "Drawings: PDF and DXF", "Bar bending schedule"],
      image: { src: "/images/home/app-outputs.webp", width: 1600, height: 1000, alt: "Outputs step: ready to build, with the report, drawings and ETABS model" },
    },
  ],
};

export const verified = {
  title: "Results you can check.",
  lead: "Every release runs 22 benchmarks with known answers, from textbook beams to NBC 105 base shear and IS 456 design.",
  rows: [
    { name: "Portal frame, lateral sway", solver: "1.702 mm", exact: "1.702 mm", error: "0.000%" },
    { name: "Cantilever, first natural frequency", solver: "28.380 Hz", exact: "28.380 Hz", error: "0.000%" },
    { name: "NBC 105 period T₁, soil D", solver: "0.487 s", exact: "0.487 s", error: "0.000%" },
    { name: "IS 456 beam steel Ast", solver: "1073.7 mm²", exact: "1073.7 mm²", error: "0.000%" },
  ],
};
