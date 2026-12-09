export const faq: [string, string][] = [
  ["Which design codes does SIMULYTE follow?", "NBC 105:2020 for seismic analysis and load combinations, IS 456:2000 for reinforced concrete design, IS 13920:2016 for ductile detailing and IS 800:2007 for steel member checks."],
  ["How do you know the results are correct?", "The solver is tested against exact closed-form solutions and worked code examples, and must pass every test before a release. Each run also checks that applied loads and reactions balance."],
  ["What analysis types are available?", "Linear static, modal, NBC 105:2020 equivalent static and response spectrum, P-Δ and linear seismic time history, for 3D frames with shell elements and rigid floor diaphragms."],
  ["Does it design the reinforcement?", "Yes. Every RC beam and column is designed to IS 456, detailed to IS 13920 with bars and hoop spacing chosen for you, and checked for strong-column / weak-beam and joint shear."],
  ["Can I import my existing models?", "Yes. SIMULYTE reads DXF and IFC geometry and its own versioned JSON model format, and exports results to CSV, PDF reports and DXF drawings."],
  ["Who is responsible for the final design?", "As with any engineering software, results must be reviewed, and designs prepared and signed, by a qualified engineer."],
  ["Is there an academic licence?", "Yes. Students use SIMULYTE free, and universities can license it for courses and departments. Contact us with your student numbers."],
];
