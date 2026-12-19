/** The verification run of SIMULYTE's engine (engine 1.0.0.0): each benchmark's first check, and its largest difference. */
export const benchmarkRun = { passed: 22, failed: 0, checks: 102 };

export const benchmarks: { id: string; area: string; title: string; quantity: string; unit: string; expected: string; computed: string; checks: number; worst: string }[] = [
  { id: "A1", area: "Analysis", title: "Simply supported beam, uniform load", quantity: "Support reaction", unit: "kN", expected: "60", computed: "60", checks: 3, worst: "0.000%" },
  { id: "A2", area: "Analysis", title: "Fixed-ended beam, uniform load", quantity: "Fixed-end moment", unit: "kN·m", expected: "60", computed: "60", checks: 3, worst: "0.000%" },
  { id: "A3", area: "Analysis", title: "Cantilever with shear deformation (Timoshenko)", quantity: "Tip deflection (bending + shear)", unit: "mm", expected: "5.875", computed: "5.875", checks: 3, worst: "0.000%" },
  { id: "A4", area: "Analysis", title: "Portal frame, lateral load (slope-deflection)", quantity: "Sway at the beam", unit: "mm", expected: "1.702", computed: "1.702", checks: 4, worst: "0.000%" },
  { id: "A5", area: "Analysis", title: "P-Δ: cantilever under axial and lateral load", quantity: "First-order tip deflection", unit: "mm", expected: "10.67", computed: "10.67", checks: 4, worst: "0.000%" },
  { id: "A6", area: "Analysis", title: "Natural frequencies of a cantilever", quantity: "Mode 1 frequency", unit: "Hz", expected: "28.38", computed: "28.38", checks: 2, worst: "0.000%" },
  { id: "A7", area: "Analysis", title: "Natural frequencies of a simply supported beam", quantity: "Mode 1 frequency", unit: "Hz", expected: "19.92", computed: "19.92", checks: 3, worst: "0.003%" },
  { id: "A8", area: "Analysis", title: "Two-storey shear building", quantity: "Period, mode 1", unit: "s", expected: "0.23", computed: "0.23", checks: 4, worst: "0.000%" },
  { id: "S1", area: "Seismic", title: "NBC 105 base shear, short period (soil D)", quantity: "Period T1", unit: "s", expected: "0.4871", computed: "0.4871", checks: 8, worst: "0.000%" },
  { id: "S2", area: "Seismic", title: "NBC 105 base shear, long period (soil A)", quantity: "Period T1", unit: "s", expected: "1.378", computed: "1.378", checks: 7, worst: "0.000%" },
  { id: "S3", area: "Seismic", title: "Storey drifts of a shear building under the S1 forces", quantity: "Floor 1 displacement", unit: "mm", expected: "3.045", computed: "3.045", checks: 4, worst: "0.000%" },
  { id: "D1", area: "Design", title: "Limiting moment and neutral axis depth", quantity: "Mu,lim / fck b d², Fe 250", unit: "", expected: "0.149", computed: "0.1486", checks: 6, worst: "0.864%" },
  { id: "D2", area: "Design", title: "Singly reinforced beam", quantity: "Ast required", unit: "mm²", expected: "1,073.7", computed: "1,073.7", checks: 3, worst: "0.000%" },
  { id: "D3", area: "Design", title: "Doubly reinforced beam: compression steel stress", quantity: "fsc, Fe 415, d'/d = 0.10", unit: "MPa", expected: "353", computed: "352.1", checks: 6, worst: "0.263%" },
  { id: "D4", area: "Design", title: "Concrete shear strength τc and τc,max", quantity: "τc, M20, pt 0.5%", unit: "MPa", expected: "0.48", computed: "0.4785", checks: 9, worst: "0.616%" },
  { id: "D5", area: "Design", title: "Beam shear reinforcement", quantity: "τv", unit: "MPa", expected: "1.667", computed: "1.667", checks: 4, worst: "0.891%" },
  { id: "D6", area: "Design", title: "Fe 415 design stress–strain curve", quantity: "fs at ε = 0.00144", unit: "MPa", expected: "288.7", computed: "288", checks: 6, worst: "0.242%" },
  { id: "D7", area: "Design", title: "Column section: strain compatibility and Puz", quantity: "Axial force at xu = 300 mm (Fe 250)", unit: "kN", expected: "1,359.0", computed: "1,359.0", checks: 3, worst: "0.000%" },
  { id: "D8", area: "Design", title: "Development length of bars", quantity: "Ld, 16 mm Fe 415, M20", unit: "mm", expected: "752.2", computed: "752.2", checks: 4, worst: "0.025%" },
  { id: "D9", area: "Design", title: "Two-way slab moment coefficients", quantity: "Case 1, 1.0: short span negative", unit: "", expected: "0.032", computed: "0.032", checks: 11, worst: "0.000%" },
  { id: "D10", area: "Design", title: "Footing base pressure with eccentric load", quantity: "qmax, e = 0.3 m", unit: "kPa", expected: "160", computed: "160", checks: 4, worst: "0.000%" },
  { id: "D11", area: "Design", title: "IS 13920 confining hoops", quantity: "Hoop spacing for Ash", unit: "mm", expected: "158.1", computed: "158.1", checks: 1, worst: "0.000%" },
];