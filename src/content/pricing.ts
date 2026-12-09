export interface Plan {
  name: string;
  audience: string;
  monthly: number | null;   // NPR per user per month; 0 = free; null = custom
  yearly: number | null;    // NPR per user per month when billed annually
  note: string;
  cta: { label: string; href: string };
  features: string[];
  highlight?: boolean;
}

export const plans: Plan[] = [
  { name: "Student", audience: "For learning and coursework", monthly: 0, yearly: 0, note: "Free forever",
    cta: { label: "Get started", href: "/contact" },
    features: ["Linear static and modal analysis", "Models up to 500 nodes", "3D results and contours", "Verification tests", "Community support"] },
  { name: "Professional", audience: "For individual engineers", monthly: 4500, yearly: 3750, note: "per user, billed monthly", highlight: true,
    cta: { label: "Request a demo", href: "/contact?tab=demo" },
    features: ["NBC 105:2020 seismic analysis", "IS 456 and IS 13920 RC design", "Models up to 10,000 nodes", "PDF reports and DXF drawings", "Email support within 2 working days"] },
  { name: "Team", audience: "For consultancies, 3 users or more", monthly: 3800, yearly: 3170, note: "per user, minimum 3 users",
    cta: { label: "Request a demo", href: "/contact?tab=demo" },
    features: ["Everything in Professional", "Team workspaces and shared projects", "Review and approval flow", "Admin and user management", "Priority support"] },
  { name: "Enterprise and academic", audience: "For institutions and large firms", monthly: null, yearly: null, note: "Custom agreement",
    cta: { label: "Contact sales", href: "/contact" },
    features: ["Classroom and site licences", "Self-hosting option", "Single sign-on", "Custom code modules", "Training and onboarding"] },
];

export type Cell = string | boolean;

export const comparison: { feature: string; values: [Cell, Cell, Cell, Cell] }[] = [
  { feature: "Linear static analysis", values: [true, true, true, true] },
  { feature: "Modal analysis", values: [true, true, true, true] },
  { feature: "NBC 105:2020 equivalent static", values: [true, true, true, true] },
  { feature: "NBC 105:2020 response spectrum", values: [false, true, true, true] },
  { feature: "P-Δ and seismic time history", values: [false, true, true, true] },
  { feature: "IS 456 design and IS 13920 detailing", values: [false, true, true, true] },
  { feature: "IS 800 steel member checks", values: [false, true, true, true] },
  { feature: "Maximum model size", values: ["500 nodes", "10,000 nodes", "10,000 nodes", "Custom"] },
  { feature: "Scenario comparison", values: ["2 scenarios", true, true, true] },
  { feature: "PDF reports and DXF drawings", values: [false, true, true, true] },
  { feature: "DXF and IFC import", values: [false, true, true, true] },
  { feature: "Desktop edition", values: [false, true, true, true] },
  { feature: "Team workspaces and shared projects", values: [false, false, true, true] },
  { feature: "Review and approval flow", values: [false, false, true, true] },
  { feature: "Self-hosting and single sign-on", values: [false, false, false, true] },
  { feature: "Support", values: ["Community", "Email", "Priority", "Dedicated"] },
];

export const billingFaq: [string, string][] = [
  ["Can I change plans later?", "Yes. You can move between plans at any time, and the price difference is calculated for the rest of your billing period."],
  ["Is there a discount for universities?", "Yes. Academic licences for courses and departments are priced per institution. Contact sales with your student numbers."],
  ["Which payment methods do you accept?", "Bank transfer and local digital wallets in Nepal, and cards for international customers."],
  ["Do prices include VAT?", "No. Prices are in Nepalese rupees and exclude VAT, which is added to your invoice."],
];