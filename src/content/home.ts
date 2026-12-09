export const hero = {
  titleStart: "Know how a",
  rotating: ["building", "school block", "hospital wing", "steel frame"],
  titleEnd: "behaves before it is built.",
  lead: "Model a building, analyse it to NBC 105:2020, design the reinforcement to IS 456 and IS 13920, and check every number against the physics.",
  video: { src: "/videos/hero-model.mp4", poster: "/videos/hero-model-poster.webp", width: 1280, height: 880 },
  chips: [
    { label: "Benchmarks", value: "0.000% error" },
    { label: "Design codes", value: "NBC 105 · IS 456 · IS 13920" },
  ],
};

export const methods = [
  "3D frame and shell elements",
  "Rigid floor diaphragms",
  "NBC 105:2020 equivalent static",
  "Response spectrum · CQC",
  "P-Δ and time history",
  "IS 456:2000 RC design",
  "IS 13920:2016 ductile detailing",
  "Equilibrium check on every run",
  "PDF reports · DXF drawings",
];

export const workflow = {
  title: "From a blank grid to a checked answer.",
  lead: "Four steps on one model, with nothing hidden between the input and the design.",
  steps: [
    {
      n: "01",
      title: "Model",
      text: "Generate a frame from storeys, bays and spans, or import DXF and IFC, then edit any member, section or support.",
      facts: ["Storey generator and DXF / IFC import", "Concrete and steel library", "Rigid floor diaphragms"],
      image: { src: "/images/home/platform-model.webp", width: 1200, height: 745, alt: "Two-storey industrial frame mesh with nodes and supports" },
    },
    {
      n: "02",
      title: "Analyse",
      text: "Run static, modal, NBC 105:2020 response spectrum, P-Δ or time history. Every run checks that loads and reactions balance.",
      facts: ["Equivalent static · Response spectrum", "Drift and irregularity checks", "Equilibrium check"],
      image: { src: "/images/home/platform-analyse.webp", width: 900, height: 858, alt: "Twelve-storey tower coloured by axial stress" },
    },
    {
      n: "03",
      title: "Compare",
      text: "Save scenarios and compare them on one colour scale, then design the reinforcement for the option you choose.",
      facts: ["Shared colour scale", "Side-by-side views", "Peak values called out"],
      image: { src: "/images/home/platform-compare.webp", width: 1300, height: 738, alt: "Two eight-storey frames compared on one displacement scale" },
    },
    {
      n: "04",
      title: "Inspect",
      text: "Read stress where it happens, in frames and shells, with a legend in real units. Then issue the calculation report.",
      facts: ["Von Mises stress", "Deflection in mm", "PDF report and DXF drawings"],
      image: { src: "/images/home/plate-stress.webp", width: 1600, height: 900, alt: "Steel plate coloured by von Mises stress" },
    },
  ],
};

export const verified = {
  title: "Results you can check.",
  lead: "Every solver release is tested against exact textbook solutions before it ships.",
  rows: [
    { name: "Cantilever, tip load", solver: "1.1520 mm", exact: "1.1520 mm", error: "0.000%" },
    { name: "Column, axial load", solver: "0.4267 mm", exact: "0.4267 mm", error: "0.000%" },
    { name: "Fixed beam, uniform load", solver: "0.8640 mm", exact: "0.8640 mm", error: "0.000%" },
  ],
};
