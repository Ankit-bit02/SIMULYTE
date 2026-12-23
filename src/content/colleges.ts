// SIMULYTE for engineering colleges: classes, assignments, marking and educational-use outputs.

export const collegeSteps = [
  { title: "Sign up as a college", text: "Choose the college account type; you start with seats for 30 students." },
  { title: "Create a class", text: "Each class gets a join code, like ABCD-2345, to write on the board." },
  { title: "Students join", text: "With the code, their own email or Google, in a minute." },
  { title: "Set an assignment", text: "A brief, a starting building, a due date and the tools they may use." },
  { title: "Students design", text: "Work is saved as they go; they hand it in when it's done." },
  { title: "Mark and give back", text: "Marks, feedback and comments on members, returned together." },
];

export const collegeFeatures: { id: string; title: string; text: string; points: string[] }[] = [
  {
    id: "classes",
    title: "Classes and join codes",
    text: "Instructors run their classes; students join with a code instead of an invitation for each one. Close joining when the class is full, or change the code.",
    points: ["8-character join code per class", "Join with email or Google", "Several instructors per class", "Archive at the end of term"],
  },
  {
    id: "assignments",
    title: "Assignments with the tools you choose",
    text: "Give every student the same starting building, or let them start from a blank model. Lock the tools that would do the work for them, so they learn the method first.",
    points: ["Brief, starting building and due date", "Late hand-ins allowed or not", "Students work only inside an assignment", "Auto-saved work, hand in when ready"],
  },
  {
    id: "marking",
    title: "Marking and feedback",
    text: "Open each student's building as they handed it in. Give marks out of your maximum, written feedback, and comments pinned to the members they are about, then give them back to one student or the whole class.",
    points: ["Marks, feedback and member comments", "Students reply to comments", "Give back one or all at once", "Marks sheet in Excel per assignment or class"],
  },
  {
    id: "watermark",
    title: "For learning, not for construction",
    text: "Everything a college account produces is marked as educational. Reports, comparison sheets and drawings carry the watermark, and students can't export DXF or ETABS files.",
    points: ["“Educational use only — not for construction”", "On reports, drawings (PDF and DXF) and comparisons", "No DXF or ETABS export for students", "Kept separate from firms' accounts"],
  },
];

/** Tools an instructor can lock in an assignment (the API's AssignmentFeature). */
export const lockable: [string, string][] = [
  ["Auto-size", "Students size the members themselves"],
  ["Detailing", "No IS 13920 detailing until they've done it by hand"],
  ["Foundations", "Footings designed by hand"],
  ["Slabs", "Slab design by hand"],
  ["Response spectrum", "Equivalent static method only"],
  ["Time history", "No time-history analysis"],
  ["Report", "No calculation report"],
  ["Drawings", "No generated drawings"],
  ["ETABS", "No ETABS export or comparison"],
];

export const collegeRoles: [string, string][] = [
  ["Owner", "The college account, its staff and every class"],
  ["Admin", "Staff and classes"],
  ["Instructor", "Runs classes, sets assignments and marks them"],
  ["Student", "Joins classes and designs buildings for assignments"],
];