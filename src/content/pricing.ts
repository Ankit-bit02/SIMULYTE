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
    cta: { label: "Join the waitlist", href: "/contact" },
    features: ["Full analysis and NBC 105 checks", "Design of every member", "Models up to 500 nodes", "Guided tour", "Community support"] },
  { name: "Professional", audience: "For individual engineers", monthly: 4500, yearly: 3750, note: "per user, billed monthly", highlight: true,
    cta: { label: "Request a demo", href: "/contact?tab=demo" },
    features: ["Everything in Student", "Calculation report and A1 drawings", "Bar bending schedule and quantities", "ETABS export and comparison", "Models up to 10,000 nodes", "Email support within 2 working days"] },
  { name: "Team", audience: "For consultancies, 3 users or more", monthly: 3800, yearly: 3170, note: "per user, minimum 3 users",
    cta: { label: "Request a demo", href: "/contact?tab=demo" },
    features: ["Everything in Professional", "Shared projects", "Admin and user management", "Priority support"] },
  { name: "Enterprise and academic", audience: "For institutions and large firms", monthly: null, yearly: null, note: "Custom agreement",
    cta: { label: "Contact sales", href: "/contact" },
    features: ["Classroom and site licences", "Self-hosting option", "Single sign-on", "Custom code modules", "Training and onboarding"] },
];

export type Cell = string | boolean;

export const comparison: { feature: string; values: [Cell, Cell, Cell, Cell] }[] = [
  { feature: "Analysis and NBC 105:2020 checks", values: [true, true, true, true] },
  { feature: "Member design (IS 456, IS 13920, IS 800)", values: [true, true, true, true] },
  { feature: "Foundations, slabs and stairs", values: [true, true, true, true] },
  { feature: "Maximum model size", values: ["500 nodes", "10,000 nodes", "10,000 nodes", "Custom"] },
  { feature: "Calculation report (PDF)", values: [false, true, true, true] },
  { feature: "A1 drawings (PDF, DXF) and bar bending schedule", values: [false, true, true, true] },
  { feature: "ETABS export and comparison", values: [false, true, true, true] },
  { feature: "Shared projects", values: [false, false, true, true] },
  { feature: "Self-hosting and single sign-on", values: [false, false, false, true] },
  { feature: "Support", values: ["Community", "Email", "Priority", "Dedicated"] },
];

export const billingFaq: [string, string][] = [
  ["Can I change plans later?", "Yes. You can move between plans at any time, and the price difference is calculated for the rest of your billing period."],
  ["Is there a discount for universities?", "Yes. Academic licences for courses and departments are priced per institution. Contact sales with your student numbers."],
  ["Which payment methods will you accept?", "We plan to accept bank transfer and local digital wallets in Nepal, and cards for international customers."],
  ["When can I buy a plan?", "Plans open with the public launch. Until then, contact us for a demo or early access, and institutions and firms can ask for a written quote."],
];