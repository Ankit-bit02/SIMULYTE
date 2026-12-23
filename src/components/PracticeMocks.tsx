import { MockBadge, MockTopBar, MockWindow } from "./MockWindow";

const links = ["Design", "Projects", "Leads", "Clients", "Quotations", "Checking", "Permits", "Site", "Billing"];

/** A project page: stage, team, permit, drawings and fee. */
export function ProjectMock() {
  const stages = ["Enquiry", "Quoted", "Design", "Checking", "Permit", "Construction", "Done"];
  return (
    <MockWindow title="A project in SIMULYTE: stage, permit, drawings and fee">
      <MockTopBar links={links} active="Projects" />
      <div className="bg-[#F5F6F9] p-4">
        <p className="text-[9px] text-[#5B6478]">← Projects</p>
        <div className="mt-1 flex items-center justify-between">
          <div>
            <p className="text-[14px] font-semibold text-[#0A0F1E]">Sharma residence</p>
            <p className="text-[9px] text-[#5B6478]">P-2083-014 · Baneshwor, ward 10, Kathmandu · G+3 RC frame</p>
          </div>
          <MockBadge tone="blue">Permit</MockBadge>
        </div>
        <div className="mt-3 flex gap-1">
          {stages.map((s, i) => (
            <div key={s} className="flex-1">
              <div className={`h-1.5 rounded-full ${i < 4 ? "bg-[#2F5BFF]" : i === 4 ? "bg-[#9DB4FF]" : "bg-[#E4E7EE]"}`} />
              <p className={`mt-1 truncate text-[8px] ${i === 4 ? "font-semibold text-[#2F5BFF]" : "text-[#9AA2B4]"}`}>{s}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
          <Card title="Building permit">
            {["Application", "Document check", "Technical review", "15-day notice", "Plinth (DPC)"].map((s, i) => (
              <Row key={s} label={s} right={i < 3 ? <MockBadge tone="green">Done</MockBadge> : i === 3 ? <MockBadge tone="amber">6 days left</MockBadge> : <MockBadge tone="grey">Next</MockBadge>} />
            ))}
          </Card>
          <Card title="Drawings" className="hidden sm:block">
            {[["S-01 Foundation plan", "C"], ["S-02 Column details", "B"], ["S-03 Beam details", "B"], ["S-04 Slab", "A"]].map(([s, r]) => (
              <Row key={s} label={s} right={<span className="text-[9px] font-semibold text-[#0A0F1E]">Rev {r}</span>} />
            ))}
            <p className="mt-1 text-[8px] text-[#16884A]">Checked and approved · For construction</p>
          </Card>
          <Card title="Fee">
            <p className="text-[13px] font-semibold text-[#0A0F1E]">Rs 1,85,000</p>
            <p className="text-[8px] text-[#5B6478]">Quotation Q-2083/84-031 · accepted online</p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#E4E7EE]"><div className="h-full w-[60%] rounded-full bg-[#16884A]" /></div>
            <p className="mt-1 text-[8px] text-[#5B6478]">Rs 1,11,000 received · Rs 74,000 due</p>
          </Card>
        </div>
      </div>
    </MockWindow>
  );
}

/** The client portal as the house owner sees it. */
export function PortalMock() {
  return (
    <MockWindow title="The client portal: progress, permit stage, fee and messages">
      <div className="flex h-10 items-center border-b border-[#E4E7EE] px-3">
        <span className="text-[11px] font-semibold text-[#0A0F1E]">Everest Structural Consultants</span>
        <span className="ml-2 text-[9px] text-[#5B6478]">Client portal</span>
      </div>
      <div className="grid grid-cols-1 gap-2 bg-[#F5F6F9] p-4 sm:grid-cols-[1.2fr_1fr]">
        <Card title="Your building">
          <p className="text-[12px] font-semibold text-[#0A0F1E]">Sharma residence</p>
          <Row label="Stage" right={<MockBadge tone="blue">Permit</MockBadge>} />
          <Row label="Building permit" right={<span className="text-[9px] text-[#0A0F1E]">15-day notice</span>} />
          <Row label="Quotation" right={<MockBadge tone="green">Accepted</MockBadge>} />
          <Row label="Next payment" right={<span className="text-[9px] font-semibold text-[#0A0F1E]">Rs 74,000</span>} />
        </Card>
        <Card title="Messages">
          <Bubble who="Engineer">Drawings are with the municipality. The notice ends on 20 Poush.</Bubble>
          <Bubble who="You" mine>Thank you. I have uploaded the lalpurja copy.</Bubble>
          <div className="mt-1.5 h-5 rounded-md border border-[#D5DAE3] bg-white" />
        </Card>
      </div>
    </MockWindow>
  );
}

/** The billing overview with the receipts register. */
export function BillingMock() {
  const rows: [string, string, string, string, "green" | "amber" | "red"][] = [
    ["INV-2083/84-018", "Sharma residence", "Rs 74,000", "Due 25 Poush", "amber"],
    ["INV-2083/84-017", "Bhaktapur school block", "Rs 2,40,000", "Paid", "green"],
    ["INV-2083/84-015", "Thapa warehouse", "Rs 96,500", "18 days overdue", "red"],
    ["INV-2083/84-014", "Lalitpur apartments", "Rs 3,10,000", "Part paid", "amber"],
  ];
  return (
    <MockWindow title="Invoices, payments and the accounting export">
      <MockTopBar links={links} active="Billing" />
      <div className="bg-[#F5F6F9] p-4">
        <div className="grid grid-cols-3 gap-2">
          {[["Billed this year", "Rs 24.6 lakh"], ["Received", "Rs 19.1 lakh"], ["Overdue", "Rs 1.4 lakh"]].map(([k, v]) => (
            <div key={k} className="rounded-lg border border-[#E4E7EE] bg-white px-2.5 py-2">
              <p className="text-[8px] text-[#5B6478]">{k}</p>
              <p className={`text-[12px] font-semibold ${k === "Overdue" ? "text-[#B42323]" : "text-[#0A0F1E]"}`}>{v}</p>
            </div>
          ))}
        </div>
        <div className="mt-2 overflow-hidden rounded-lg border border-[#E4E7EE] bg-white">
          {rows.map(([n, p, a, s, t]) => (
            <div key={n} className="flex items-center gap-2 border-b border-[#EEF0F4] px-2.5 py-1.5 last:border-0">
              <span className="hidden w-24 text-[9px] font-semibold text-[#2F5BFF] sm:block">{n}</span>
              <span className="flex-1 truncate text-[9px] text-[#0A0F1E]">{p}</span>
              <span className="w-16 text-right text-[9px] text-[#0A0F1E]">{a}</span>
              <span className="w-24 text-right"><MockBadge tone={t}>{s}</MockBadge></span>
            </div>
          ))}
        </div>
        <div className="mt-2 flex items-center justify-end gap-1.5">
          <span className="text-[8px] text-[#5B6478]">Export Poush 2083:</span>
          {["Excel", "CSV", "Tally"].map((x) => (
            <span key={x} className="rounded-md border border-[#D5DAE3] bg-white px-2 py-0.5 text-[8px] font-semibold text-[#0A0F1E]">{x}</span>
          ))}
        </div>
      </div>
    </MockWindow>
  );
}

function Card({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-lg border border-[#E4E7EE] bg-white p-2.5 ${className}`}>
      <p className="mb-1.5 text-[9px] font-semibold text-[#5B6478]">{title}</p>
      {children}
    </div>
  );
}

function Row({ label, right }: { label: string; right: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2 py-[3px]">
      <span className="truncate text-[9px] text-[#3A4256]">{label}</span>
      {right}
    </div>
  );
}

function Bubble({ who, mine, children }: { who: string; mine?: boolean; children: React.ReactNode }) {
  return (
    <div className={`mb-1.5 rounded-lg px-2 py-1.5 ${mine ? "ml-4 bg-[#EEF2FF]" : "mr-4 bg-[#F5F6F9]"}`}>
      <p className="text-[8px] font-semibold text-[#5B6478]">{who}</p>
      <p className="text-[9px] leading-snug text-[#0A0F1E]">{children}</p>
    </div>
  );
}