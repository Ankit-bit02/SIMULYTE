// SIMULYTE for municipalities: the structural review desk.

export const reviewSteps = [
  { title: "The firm sends the design", text: "From its SIMULYTE project: the saved building model, with the report and drawings as PDFs." },
  { title: "It lands on the desk", text: "With a case number, the house owner, ward and permit file number." },
  { title: "A reviewer takes it", text: "One reviewer per case; the desk sees who has what." },
  { title: "Check the design again", text: "The building is analysed and designed again, independently, in one click." },
  { title: "Comment and decide", text: "Points pinned to members or sheets; return, approve or reject." },
  { title: "The letter goes out", text: "On the municipality's letterhead. A returned design comes back as the next round." },
];

export const reviewFeatures: { id: string; title: string; text: string; points: string[] }[] = [
  {
    id: "desk",
    title: "One desk for every design",
    text: "Designs sent by firms on SIMULYTE arrive with their building model. For designs that came on paper or through e-BPS, open the case yourself and upload the model or the PDFs.",
    points: ["Case numbers by fiscal year, like SR-2083/84-007", "Waiting, in review, returned, decided", "Search by case, file number, owner or firm", "Your own cases with one click"],
  },
  {
    id: "check",
    title: "An independent design check",
    text: "The submitted building is analysed and designed again by SIMULYTE: NBC 105:2020 earthquake forces and drift, IS 456 and IS 13920 members, joints and laps, walls and steel. What fails is listed worst first, with the reason and the ratio.",
    points: ["Same engine as the firm's, run by you", "Highest utilisation and worst storey drift", "Failing members, joints and storeys, worst first", "Open the building in 3D to look for yourself"],
  },
  {
    id: "comments",
    title: "Comments the firm can act on",
    text: "Pin each point to the member or drawing sheet it is about; start one straight from a failing member in the check. The firm sees them with your decision and can answer each one before sending the design again.",
    points: ["Pinned to a member or a sheet", "Started from a failing item in the check", "Firm replies on the returned round", "Every round kept: model, files, comments"],
  },
  {
    id: "letter",
    title: "A decision letter, ready to sign",
    text: "Approve with conditions, return for revision, or reject. SIMULYTE writes the letter on your letterhead with its reference, the building, the design check and the points to address, dated in Bikram Sambat.",
    points: ["Approve, return or reject", "Conditions of approval, one per line", "Reference numbers like RL-2083/84-012", "The firm downloads it from its project"],
  },
];

export const reviewRoles: [string, string][] = [
  ["Owner", "The municipality account, its staff and every case"],
  ["Admin", "Staff and the review desk"],
  ["Reviewer", "Reviews the cases given to them and decides them"],
];