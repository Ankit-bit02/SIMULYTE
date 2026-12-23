import { MockBadge, MockTopBar, MockWindow } from "./MockWindow";

const links = ["Design", "Classes", "Projects"];

/** An assignment as the instructor sees it: brief, locks and the class's hand-ins. */
export function AssignmentMock() {
  const students: [string, string, "green" | "blue" | "amber" | "grey", string][] = [
    ["Aayush Shrestha", "Handed in", "blue", "—"],
    ["Bina Gurung", "Marked", "green", "42 / 50"],
    ["Dipesh Rai", "Handed in · late", "amber", "—"],
    ["Kritika Thapa", "Marked", "green", "47 / 50"],
    ["Nabin Karki", "Working", "grey", "—"],
  ];
  return (
    <MockWindow title="An assignment in SIMULYTE: brief, locked tools and the class's hand-ins">
      <MockTopBar links={links} active="Classes" />
      <div className="bg-[#F5F6F9] p-4">
        <p className="text-[9px] text-[#5B6478]">← Structural Design II · BCE 7th semester</p>
        <div className="mt-1 flex items-center justify-between">
          <p className="text-[14px] font-semibold text-[#0A0F1E]">Assignment 3: G+2 hostel block</p>
          <MockBadge tone="blue">Due 12 Magh</MockBadge>
        </div>
        <p className="mt-1 text-[9px] leading-snug text-[#3A4256]">Design the frame for Kathmandu, soil type D. Size the members yourself and check drift by hand before using the software check.</p>
        <div className="mt-2 flex flex-wrap items-center gap-1">
          <span className="text-[8px] text-[#5B6478]">Locked:</span>
          {["Auto-size", "Detailing", "Report", "Drawings"].map((l) => (
            <span key={l} className="rounded-full border border-[#F3C4C4] bg-[#FDF2F2] px-1.5 text-[8px] font-semibold text-[#B42323]">{l}</span>
          ))}
        </div>
        <div className="mt-3 overflow-hidden rounded-lg border border-[#E4E7EE] bg-white">
          <div className="flex border-b border-[#EEF0F4] bg-[#F9FAFB] px-2.5 py-1 text-[8px] text-[#5B6478]">
            <span className="flex-1">Student</span><span className="w-24">Status</span><span className="w-12 text-right">Marks</span>
          </div>
          {students.map(([n, s, t, m]) => (
            <div key={n} className="flex items-center border-b border-[#EEF0F4] px-2.5 py-1.5 last:border-0">
              <span className="flex-1 truncate text-[9px] text-[#0A0F1E]">{n}</span>
              <span className="w-24"><MockBadge tone={t}>{s}</MockBadge></span>
              <span className="w-12 text-right text-[9px] font-semibold text-[#0A0F1E]">{m}</span>
            </div>
          ))}
        </div>
        <div className="mt-2 flex justify-end gap-1.5">
          <span className="rounded-md border border-[#D5DAE3] bg-white px-2 py-0.5 text-[8px] font-semibold text-[#0A0F1E]">Marks (Excel)</span>
          <span className="rounded-md bg-[#2F5BFF] px-2 py-0.5 text-[8px] font-semibold text-white">Give back marked work</span>
        </div>
      </div>
    </MockWindow>
  );
}

/** Marking one student's building: the frame with a pinned comment, marks and feedback. */
export function MarkingMock() {
  return (
    <MockWindow title="Marking a student's building with marks, feedback and a comment on a member">
      <div className="flex h-10 items-center border-b border-[#E4E7EE] px-3">
        <span className="text-[11px] font-semibold text-[#0A0F1E]">Bina Gurung</span>
        <span className="ml-2 text-[9px] text-[#5B6478]">Assignment 3 · handed in 9 Magh</span>
      </div>
      <div className="grid grid-cols-1 gap-2 bg-[#F5F6F9] p-3 sm:grid-cols-[1.25fr_1fr]">
        <div className="relative overflow-hidden rounded-lg border border-[#E4E7EE] bg-white">
          <svg viewBox="0 0 240 170" className="block h-auto w-full" aria-hidden="true">
            <rect width="240" height="170" fill="#FAFBFD" />
            {[30, 90, 150, 210].map((x) => <line key={x} x1={x} y1={150} x2={x} y2={30} stroke="#2F5BFF" strokeWidth="3" />)}
            {[150, 110, 70, 30].map((y) => <line key={y} x1={30} y1={y} x2={210} y2={y} stroke="#9DB4FF" strokeWidth="3" />)}
            <line x1={90} y1={110} x2={90} y2={150} stroke="#D93636" strokeWidth="4" />
            {[30, 90, 150, 210].map((x) => <path key={`s${x}`} d={`M${x - 7} 158 L${x} 150 L${x + 7} 158 Z`} fill="#9AA2B4" />)}
            <circle cx={90} cy={128} r={8} fill="none" stroke="#D93636" strokeWidth="1.5" />
          </svg>
          <div className="absolute left-[44%] top-[58%] max-w-[46%] rounded-md border border-[#E4E7EE] bg-white px-1.5 py-1 shadow-sm">
            <p className="text-[7px] font-semibold text-[#2F5BFF]">Member C1-21</p>
            <p className="text-[8px] leading-snug text-[#0A0F1E]">Check this column again with the earthquake load case.</p>
          </div>
        </div>
        <div className="rounded-lg border border-[#E4E7EE] bg-white p-2.5">
          <p className="text-[9px] font-semibold text-[#5B6478]">Marks</p>
          <p className="mt-0.5 text-[16px] font-semibold text-[#0A0F1E]">42 <span className="text-[10px] font-normal text-[#5B6478]">/ 50</span></p>
          <p className="mt-2 text-[9px] font-semibold text-[#5B6478]">Feedback</p>
          <p className="mt-0.5 text-[9px] leading-snug text-[#0A0F1E]">Good drift check and clear member sizing. The ground-storey column on grid B fails under EQ-X; see the comment.</p>
          <p className="mt-2 text-[9px] font-semibold text-[#5B6478]">Comments</p>
          <p className="mt-0.5 text-[8px] text-[#3A4256]"><span className="font-semibold text-[#2F5BFF]">C1-21</span> Check this column again…</p>
          <p className="text-[8px] text-[#3A4256]"><span className="font-semibold text-[#2F5BFF]">BX2-1</span> Stirrup spacing near the joint?</p>
          <span className="mt-2 inline-block rounded-md bg-[#2F5BFF] px-2 py-0.5 text-[8px] font-semibold text-white">Give back</span>
        </div>
      </div>
    </MockWindow>
  );
}

/** A drawing sheet from a college account, with the educational-use watermark. */
export function WatermarkMock() {
  return (
    <MockWindow title="A drawing from a college account, watermarked for educational use only">
      <div className="relative bg-white p-4">
        <div className="relative aspect-[1.414] overflow-hidden border border-[#0A0F1E]/60 bg-white">
          <svg viewBox="0 0 283 200" className="absolute inset-0 h-full w-full" aria-hidden="true">
            {[40, 100, 160, 220].map((x) => [40, 90, 140].map((y) => (
              <g key={`${x}-${y}`}>
                <rect x={x - 6} y={y - 6} width="12" height="12" fill="none" stroke="#0A0F1E" strokeWidth="0.8" />
                <rect x={x - 14} y={y - 14} width="28" height="28" fill="none" stroke="#0A0F1E" strokeWidth="0.5" strokeDasharray="2 2" />
              </g>
            )))}
            {[40, 100, 160, 220].map((x) => <line key={`g${x}`} x1={x} y1={18} x2={x} y2={162} stroke="#9AA2B4" strokeWidth="0.4" strokeDasharray="6 2 1 2" />)}
            <rect x="200" y="168" width="80" height="29" fill="none" stroke="#0A0F1E" strokeWidth="0.6" />
            <text x="204" y="178" fontSize="5" fill="#0A0F1E">S-01 FOUNDATION PLAN</text>
            <text x="204" y="186" fontSize="4" fill="#5B6478">Assignment 3 · B. Gurung</text>
            <text x="8" y="12" fontSize="5" fill="#0A0F1E">FOUNDATION LAYOUT</text>
          </svg>
          <div className="absolute inset-0 grid place-items-center">
            <p className="-rotate-[28deg] text-center text-[13px] font-bold tracking-[0.08em] text-[#9AA2B4]/70 sm:text-[17px]">
              EDUCATIONAL USE ONLY<br />NOT FOR CONSTRUCTION
            </p>
          </div>
        </div>
      </div>
    </MockWindow>
  );
}