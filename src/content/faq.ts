export const faq: [string, string][] = [
  ["Is this software approved for structural design?", "No. The current platform is an educational and preliminary analysis tool. Structural designs must be prepared and signed by a qualified engineer."],
  ["How do you know the results are correct?", "The solver is tested against exact closed-form solutions and must pass every test before a release. Each run also checks that applied loads and reactions balance."],
  ["What analysis types are available?", "Linear static, modal and linear seismic time-history analysis of 3D frames. Response spectrum, P-Δ and nonlinear analysis are planned."],
  ["Does it follow NBC 105?", "Not in the browser version yet. NBC 105:2020 seismic analysis (equivalent static method first, then response spectrum) is being built and tested in the next version of the solver."],
  ["Can I import my existing models?", "Models can be read and written as JSON today. DXF and IFC import are planned."],
  ["Is there an academic licence?", "Academic licensing is planned. Contact us if you would like to use the platform in a course."],
];