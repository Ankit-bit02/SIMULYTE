export const hero = {
  title: ["Know how a structure behaves", "before it is built."],
  lead: "Finite element analysis for building frames, in the browser. Model, load, solve, and check every result.",
  tags: ["3D frame FEA", "Static · Modal · Seismic", "Checked against exact solutions"],
  window: {
    project: "Kathmandu Structural Lab",
    tabs: ["Displacement", "Stress", "Mesh"],
    image: { src: "/images/home/hero-frame.webp", width: 986, height: 991, alt: "Five-storey frame coloured by displacement" },
    legend: [
      { color: "#B4000E", value: "12.6" },
      { color: "#FF5A00", value: "9.8" },
      { color: "#F5D300", value: "7.0" },
      { color: "#5EE38A", value: "4.2" },
      { color: "#00B4F0", value: "1.4" },
      { color: "#0A1E9C", value: "0.0" },
    ],
    kpis: [
      { label: "Max displacement", value: "12.03", unit: "mm" },
      { label: "Max stress", value: "7.65", unit: "MPa" },
      { label: "Roof drift", value: "1/1431", unit: "" },
      { label: "Solved in", value: "45", unit: "ms" },
    ],
  },
};

export const platform = {
  title: "One workflow from model to answer.",
  lead: "Build the frame, apply loads, solve. Every view below is a real solver result.",
  cards: [
    {
      title: "Model",
      text: "Frames from floors and spans. Every member editable.",
      image: { src: "/images/home/platform-model.webp", width: 1200, height: 745, alt: "Two-storey industrial frame mesh with nodes and supports" },
    },
    {
      title: "Analyse",
      text: "Static, modal and seismic time history.",
      image: { src: "/images/home/platform-analyse.webp", width: 900, height: 858, alt: "Twelve-storey tower coloured by axial stress" },
    },
    {
      title: "Compare",
      text: "Scenarios side by side, on one scale.",
      image: { src: "/images/home/platform-compare.webp", width: 1300, height: 738, alt: "Two eight-storey frames compared on one displacement scale" },
    },
  ],
};

export const plate = {
  title: "See stress where it happens.",
  lead: "A 2.0 × 1.5 m steel plate under 20 kPa, solved exactly.",
  image: { src: "/images/home/plate-stress.webp", width: 1600, height: 900, alt: "Steel plate coloured by von Mises stress" },
  stats: [
    { value: "131", unit: "MPa", label: "Peak von Mises stress" },
    { value: "21.2", unit: "mm", label: "Centre deflection" },
    { value: "3,185", unit: "", label: "Mesh nodes" },
    { value: "100", unit: "", label: "Series terms" },
  ],
};

export const steps = [
  { title: "Model", text: "Generate or draw the frame." },
  { title: "Configure", text: "Assign materials and supports." },
  { title: "Simulate", text: "Apply loads and solve." },
  { title: "Analyse", text: "Read stress, strain and drift." },
  { title: "Optimise", text: "Compare and choose." },
];

export const verified = {
  title: "Results you can check.",
  lead: "Every solver release is tested against exact textbook solutions before it ships.",
  rows: [
    { name: "Cantilever, tip load", solver: "1.1520 mm", exact: "1.1520 mm", error: "0.000%" },
    { name: "Column, axial load", solver: "0.4267 mm", exact: "0.4267 mm", error: "0.000%" },
    { name: "Fixed beam, uniform load", solver: "0.8640 mm", exact: "0.8640 mm", error: "0.000%" },
  ],
};

export const homeIndustries: { name: string; status: "Available" | "Planned" }[] = [
  { name: "Civil and structural", status: "Available" },
  { name: "Infrastructure", status: "Available" },
  { name: "Research and education", status: "Available" },
  { name: "Hydropower", status: "Planned" },
  { name: "Geotechnical", status: "Planned" },
  { name: "Mechanical", status: "Planned" },
];

export const featuredResources = [
  { kind: "Article", minutes: 6, title: "What a stiffness matrix actually tells you", href: "/resources" },
  { kind: "Tutorial", minutes: 8, title: "Your first frame analysis in five steps", href: "/resources" },
  { kind: "Article", minutes: 5, title: "Why we verify against closed-form solutions", href: "/resources" },
];