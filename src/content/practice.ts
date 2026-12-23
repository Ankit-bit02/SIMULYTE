// The practice side of SIMULYTE: what a structural engineering firm runs in it besides the design itself.

export interface PracticeModule {
  id: string;
  name: string;
  text: string;
  points: string[];
}

export interface PracticeGroup {
  title: string;
  lead: string;
  modules: PracticeModule[];
}

export const practiceGroups: PracticeGroup[] = [
  {
    title: "Win the work",
    lead: "From the first phone call to an accepted quotation.",
    modules: [
      { id: "leads", name: "Leads and follow-ups", text: "Every enquiry in one pipeline, with calls, visits and notes, and a list of who to follow up today.", points: ["Pipeline from enquiry to won or lost", "Follow-up dates and a daily list", "A won lead becomes a client and a project"] },
      { id: "clients", name: "Clients", text: "Individuals and organisations with their contacts, PAN or VAT number, and every project and payment.", points: ["Individual and organisation clients", "Contacts and PAN / VAT", "History of projects, quotations and payments"] },
      { id: "quotations", name: "Quotations", text: "Fee quotations on your letterhead with payment stages, revisions and approval above an amount you set.", points: ["PDF on the company letterhead", "Approval above a set amount", "Client accepts online in the portal"] },
    ],
  },
  {
    title: "Run the project",
    lead: "The building, its drawings and its approvals in one place.",
    modules: [
      { id: "projects", name: "Projects", text: "The site, the building and the team, with the full lifecycle from enquiry to completion and every saved revision of the model.", points: ["Lifecycle stages from enquiry to handover", "Saved building revisions R0, R1…", "Each person sees only their projects"] },
      { id: "drawings", name: "Drawings and transmittals", text: "A drawing register with revisions, and a record of what was sent to whom, with a cover sheet.", points: ["Register with revisions A, B, C…", "Only the checker or PM issues for construction", "Transmittals with a cover sheet PDF"] },
      { id: "checking", name: "Checking and approval", text: "A second engineer checks the design and the drawings, with comments listed and pinned on the sheet.", points: ["Comments as a list and pins on sheets", "Approval unlocks For construction", "Small firms can check their own work"] },
      { id: "permits", name: "Permits and compliance", text: "The building permit stage by stage, and the firm's own licences and statutory deadlines in Bikram Sambat.", points: ["Application to completion certificate", "15-day neighbour notice tracked", "Compliance calendar in BS and AD"] },
      { id: "site", name: "Site work", text: "Site visits, issues and cube tests from a phone, with a visit report on your letterhead.", points: ["Visits, issues (NCRs) and photos", "Concrete cube samples and results", "Visit report PDF"] },
    ],
  },
  {
    title: "People and money",
    lead: "Who worked on what, what has been billed, and what has been paid.",
    modules: [
      { id: "time", name: "Timesheets", text: "Weekly timesheets against projects, approved by the project manager, with reports by person and project.", points: ["Weekly submit, PM approval", "Hours by project and type of work", "Cost against the fee"] },
      { id: "billing", name: "Invoices and payments", text: "Invoices for each project with VAT when you are registered, receipts and advances against them, and what is still due.", points: ["Invoices with 13% VAT when registered", "Receipts, advances and TDS withheld", "Balances and overdue at a glance"] },
      { id: "accounts", name: "Accounting export", text: "The sales and receipts registers for any BS month or fiscal year, for your accountant.", points: ["Excel, CSV and Tally import", "By BS month or fiscal year", "Owner locks closed periods"] },
    ],
  },
  {
    title: "Your clients",
    lead: "Clients see their own project without calling you.",
    modules: [
      { id: "portal", name: "Client portal", text: "Invite a client by email. They see progress and the permit stage, the quotation and fee, send messages and documents, and accept a quotation online.", points: ["Email invite, their own login", "Progress, permit stage and fee", "Messages, uploads and online acceptance"] },
    ],
  },
];

export const practiceFlow = [
  { title: "Lead", text: "An enquiry comes in." },
  { title: "Quotation", text: "Fee on letterhead, accepted online." },
  { title: "Project", text: "Site, team and stages." },
  { title: "Design", text: "Model, analyse, design, draw." },
  { title: "Check", text: "Second engineer approves." },
  { title: "Permit", text: "Stage by stage at the municipality." },
  { title: "Site", text: "Visits, issues and cubes." },
  { title: "Invoice", text: "Billed, paid and exported." },
];

export const roles: [string, string][] = [
  ["Owner", "Everything, including billing and the company itself"],
  ["Admin", "Company details, staff, clients and quotations"],
  ["Project manager", "Runs projects: clients, quotations, design, permits, site"],
  ["Design engineer", "Models, analyses and designs; drawings"],
  ["Checker", "Reviews designs and drawings and approves them"],
  ["Draftsperson", "Drawings"],
  ["Accounts", "Payments, timesheets and compliance"],
  ["Site engineer", "Site visits and reports; views drawings"],
];