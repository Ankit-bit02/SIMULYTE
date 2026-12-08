export const hero = {
  titleStart: "Know how a",
  rotating: ["building", "school block", "hospital wing", "steel frame"],
  titleEnd: "behaves before it is built.",
  lead: "Model a frame, apply loads, solve in the browser, and check every number against the physics.",
  video: { src: "/videos/hero-model.mp4", poster: "/videos/hero-model-poster.webp", width: 1280, height: 880 },
  chips: [
    { label: "Benchmarks", value: "0.000% error" },
    { label: "Runs in", value: "your browser" },
  ],
};

export const methods = [
  "3D frame elements",
  "Linear static analysis",
  "Modal analysis",
  "Newmark time history",
  "Kirchhoff plates · Navier series",
  "Banded Cholesky solver",
  "Equilibrium check on every run",
  "Versioned model JSON",
  "NBC 105:2020 seismic · in development",
];

export const workflow = {
  title: "From a blank grid to a checked answer.",
  lead: "Four steps on one model, with nothing hidden between the input and the result.",
  steps: [
    {
      n: "01",
      title: "Model",
      text: "Generate a frame from floors, bays and spans, then edit any member, section or support.",
      facts: ["Frame generator", "Concrete and steel library", "Fixed, pinned and roller supports"],
      image: { src: "/images/home/platform-model.webp", width: 1200, height: 745, alt: "Two-storey industrial frame mesh with nodes and supports" },
    },
    {
      n: "02",
      title: "Analyse",
      text: "Run static, modal or seismic time-history analysis. Every run checks that loads and reactions balance.",
      facts: ["Static · Modal · Time history", "Solved in your browser", "Equilibrium check"],
      image: { src: "/images/home/platform-analyse.webp", width: 900, height: 858, alt: "Twelve-storey tower coloured by axial stress" },
    },
    {
      n: "03",
      title: "Compare",
      text: "Save scenarios and compare them on one colour scale, so a thinner column is an honest comparison.",
      facts: ["Shared colour scale", "Side-by-side views", "Peak values called out"],
      image: { src: "/images/home/platform-compare.webp", width: 1300, height: 738, alt: "Two eight-storey frames compared on one displacement scale" },
    },
    {
      n: "04",
      title: "Inspect",
      text: "Read stress where it happens. Plates are solved exactly, and every contour has a legend in real units.",
      facts: ["Von Mises stress", "Deflection in mm", "True peaks, never hidden"],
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
