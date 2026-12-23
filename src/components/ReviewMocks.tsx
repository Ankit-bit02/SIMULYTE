import { MockBadge, MockTopBar, MockWindow } from "./MockWindow";

const links = ["Design", "Review desk", "Projects"];

/** A case on the review desk: the design check, a pinned comment and the decide button. */
export function ReviewCaseMock() {
  const findings: [string, string, string, string][] = [
    ["N1-12", "Joint", "Joint shear (X)", "1.33"],
    ["C1-21", "Column", "Axial-moment interaction 1.12", "1.12"],
    ["Floor 2", "Drift", "Storey drift over the limit", "1.04"],
  ];
  return (
    <MockWindow title="A case on the municipality's review desk: the design check, comments and the decision">
      <MockTopBar links={links} active="Review desk" />
      <div className="bg-[#F5F6F9] p-4">
        <p className="text-[9px] text-[#5B6478]">← Review desk</p>
        <div className="mt-1 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <p className="text-[14px] font-semibold text-[#0A0F1E]">SR-2083/84-007</p>
            <MockBadge tone="blue">In review</MockBadge>
          </div>
          <span className="rounded-md bg-[#2F5BFF] px-2 py-1 text-[9px] font-semibold text-white">Decide round 1</span>
        </div>
        <p className="text-[9px] text-[#5B6478]">Sharma residence · Everest Structural Consultants · ward 10</p>
        <div className="mt-3 rounded-lg border border-[#E4E7EE] bg-white p-2.5">
          <div className="flex items-center gap-1.5">
            <span className="grid size-3.5 place-items-center rounded-full bg-[#FDF2F2] text-[8px] font-bold text-[#B42323]">!</span>
            <p className="text-[10px] font-semibold text-[#0A0F1E]">Design check: 3 checks fail</p>
          </div>
          <p className="text-[8px] text-[#5B6478]">24 beams, 18 columns · equivalent static X, Y</p>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {[["Highest utilisation", "1.33", true], ["Worst storey drift", "104%", true], ["Failing", "3", true]].map(([k, v]) => (
              <div key={k as string} className="rounded-md border border-[#EEF0F4] px-2 py-1">
                <p className="text-[7px] text-[#5B6478]">{k}</p>
                <p className="text-[11px] font-semibold text-[#B42323]">{v}</p>
              </div>
            ))}
          </div>
          <div className="mt-2 overflow-hidden rounded-md border border-[#EEF0F4]">
            {findings.map(([m, k, w, r]) => (
              <div key={m} className="flex items-center gap-2 border-b border-[#EEF0F4] px-2 py-1 last:border-0">
                <span className="w-10 text-[8px] font-semibold text-[#0A0F1E]">{m}</span>
                <span className="hidden w-10 text-[8px] text-[#5B6478] sm:block">{k}</span>
                <span className="flex-1 truncate text-[8px] text-[#3A4256]">{w}</span>
                <span className="text-[8px] font-semibold text-[#B42323]">{r}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-2 rounded-lg border border-[#E4E7EE] bg-white p-2.5">
          <p className="text-[9px] font-semibold text-[#5B6478]">Comments</p>
          <div className="mt-1 rounded-md border border-[#EEF0F4] px-2 py-1.5">
            <p className="flex items-center gap-1 text-[8px] text-[#5B6478]">
              <span className="font-semibold text-[#0A0F1E]">Er. Sita Adhikari</span> · 9 Magh
              <span className="rounded-full bg-[#EEF2FF] px-1.5 text-[7px] font-semibold text-[#2F5BFF]">Member N1-12</span>
            </p>
            <p className="mt-0.5 text-[9px] text-[#0A0F1E]">Joint shear exceeds capacity at the ground-floor corner. Enlarge the column or the beam depth.</p>
          </div>
        </div>
      </div>
    </MockWindow>
  );
}

/** The review desk's list of cases. */
export function DeskMock() {
  const rows: [string, string, string, string, "amber" | "blue" | "red" | "green"][] = [
    ["SR-2083/84-009", "Thapa house", "Himal Engineering", "Waiting", "amber"],
    ["SR-2083/84-007", "Sharma residence", "Everest Structural", "In review", "blue"],
    ["SR-2083/84-005", "Ward office annex", "ABC Consult (paper)", "In review", "blue"],
    ["SR-2083/84-004", "KC apartments", "Lalitpur Design Studio", "Returned", "red"],
    ["SR-2083/84-002", "Shrestha house", "Everest Structural", "Approved", "green"],
  ];
  return (
    <MockWindow title="The review desk: every case, by status">
      <MockTopBar links={links} active="Review desk" />
      <div className="bg-[#F5F6F9] p-4">
        <p className="text-[14px] font-semibold text-[#0A0F1E]">Review desk</p>
        <div className="mt-2 flex items-center gap-3 border-b border-[#E4E7EE] text-[9px]">
          {["Waiting", "In review", "Returned", "Approved", "All"].map((t, i) => (
            <span key={t} className={`-mb-px border-b-2 pb-1.5 font-medium ${i === 4 ? "border-[#2F5BFF] text-[#2F5BFF]" : "border-transparent text-[#5B6478]"}`}>{t}</span>
          ))}
          <span className="ml-auto mb-1 h-5 w-28 rounded-md border border-[#D5DAE3] bg-white" />
        </div>
        <div className="mt-2 overflow-hidden rounded-lg border border-[#E4E7EE] bg-white">
          {rows.map(([n, b, f, s, t]) => (
            <div key={n} className="flex items-center gap-2 border-b border-[#EEF0F4] px-2.5 py-1.5 last:border-0">
              <span className="w-24 text-[9px] font-semibold text-[#2F5BFF]">{n}</span>
              <span className="flex-1 truncate text-[9px] text-[#0A0F1E]">{b}</span>
              <span className="hidden flex-1 truncate text-[9px] text-[#5B6478] sm:block">{f}</span>
              <MockBadge tone={t}>{s}</MockBadge>
            </div>
          ))}
        </div>
      </div>
    </MockWindow>
  );
}

/** The decision letter on the municipality's letterhead. */
export function LetterMock() {
  return (
    <MockWindow title="The decision letter on the municipality's letterhead">
      <div className="bg-[#EEF0F4] p-4">
        <div className="mx-auto max-w-[340px] bg-white px-5 py-4 shadow-sm">
          <div className="flex items-end justify-between border-b-2 border-[#1e3a8a] pb-1.5">
            <div>
              <p className="text-[11px] font-bold text-[#1e3a8a]">Example Municipality</p>
              <p className="text-[7px] text-[#3A4256]">Office of the Municipal Executive, Building Section</p>
            </div>
            <p className="text-[7px] text-[#3A4256]">Phone 01-5550000</p>
          </div>
          <div className="mt-2 flex items-end justify-between">
            <p className="text-[10px] font-bold text-[#1e3a8a]">STRUCTURAL DESIGN APPROVAL</p>
            <div className="text-right text-[6.5px] text-[#3A4256]">
              <p>Ref. No.: RL-2083/84-012</p>
              <p>Case: SR-2083/84-002</p>
              <p>Date: 14 Magh 2083 B.S.</p>
            </div>
          </div>
          <p className="mt-2 text-[7px] text-[#0A0F1E]"><span className="font-semibold">Subject:</span> Structural design review of Shrestha house</p>
          <div className="mt-2 border border-[#15803d] px-2 py-1 text-[8px] font-bold text-[#15803d]">Decision: APPROVED</div>
          <p className="mt-2 text-[7px] font-semibold text-[#1e3a8a]">Conditions of approval</p>
          <p className="text-[7px] text-[#0A0F1E]">1. Site supervision by the design engineer.</p>
          <p className="text-[7px] text-[#0A0F1E]">2. Concrete cube tests at each floor.</p>
          <p className="mt-2 text-[7px] font-semibold text-[#1e3a8a]">Design check by the municipality</p>
          <p className="text-[7px] leading-snug text-[#0A0F1E]">
            Highest member utilisation 0.86; largest storey drift 71% of the NBC 105 limit. <span className="font-semibold text-[#15803d]">All checks pass.</span>
          </p>
          <div className="mt-4 ml-auto w-28 border-t border-[#5B6478] pt-0.5 text-[7px]">
            <p className="font-semibold text-[#0A0F1E]">Er. Sita Adhikari</p>
            <p className="text-[#5B6478]">For Example Municipality</p>
          </div>
        </div>
      </div>
    </MockWindow>
  );
}