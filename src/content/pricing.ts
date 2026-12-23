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
    features: ["Everything in Student", "Calculation report and A1 drawings", "Bar bending schedule and quantities", "ETABS export and comparison", "Models up to 10,000 nodes", "Clients, quotations, projects, permits and invoices", "Client portal", "Email support within 2 working days"] },
  { name: "Team", audience: "For consultancies, 3 users or more", monthly: 3800, yearly: 3170, note: "per user, minimum 3 users",
    cta: { label: "Request a demo", href: "/contact?tab=demo" },
    features: ["Everything in Professional", "Shared projects", "Staff with roles, from owner to site engineer", "Second-engineer checking and approval", "Timesheets with approval and job costing", "Priority support"] },
  { name: "Enterprise", audience: "For large firms", monthly: null, yearly: null, note: "Custom agreement",
    cta: { label: "Contact sales", href: "/contact" },
    features: ["Everything in Team", "Site licence for the whole firm", "Self-hosting option", "Single sign-on", "Custom code modules", "Training and onboarding"] },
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
  { feature: "Clients, leads and quotations", values: [false, true, true, true] },
  { feature: "Projects, drawing register, permits and site visits", values: [false, true, true, true] },
  { feature: "Invoices, payments and accounting export", values: [false, true, true, true] },
  { feature: "Client portal", values: [false, true, true, true] },
  { feature: "Shared projects and staff roles", values: [false, false, true, true] },
  { feature: "Checking and approval by a second engineer", values: [false, false, true, true] },
  { feature: "Timesheets and job costing", values: [false, false, true, true] },
  { feature: "Self-hosting and single sign-on", values: [false, false, false, true] },
  { feature: "Support", values: ["Community", "Email", "Priority", "Dedicated"] },
];

export const billingFaq: [string, string][] = [
  ["Can I change plans later?", "Yes. You can move between plans at any time, and the price difference is calculated for the rest of your billing period."],
  ["How are colleges priced?", "A college account starts with a free trial for up to 30 students, with classes, assignments and marking. After that, a licence is priced per institution or department; contact us with your student numbers."],
  ["Do municipalities pay?", "No. The review desk is free for municipalities once the SIMULYTE team has verified the account with the office."],
  ["Which payment methods will you accept?", "We plan to accept bank transfer and local digital wallets in Nepal, and cards for international customers."],
  ["When can I buy a plan?", "Plans open with the public launch. Until then, contact us for a demo or early access, and institutions and firms can ask for a written quote."],
];

/** The other account types, shown beside the firm plans. */
export const institutions: { name: string; audience: string; price: string; note: string; href: string; features: string[] }[] = [
  { name: "College", audience: "For engineering colleges", price: "Free trial", note: "Up to 30 students, then priced per institution", href: "/colleges",
    features: ["Classes with join codes", "Assignments with locked tools", "Marking, feedback and marks sheets", "Outputs watermarked for educational use"] },
  { name: "Municipality", audience: "For a municipality's building section", price: "Free", note: "Once the account is verified", href: "/municipalities",
    features: ["Review desk for submitted designs", "Independent design check", "Comments pinned to members and sheets", "Decision letter on your letterhead"] },
];