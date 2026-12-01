const styles = {
  available: ["Available", "bg-[#ECFDF3] text-[#15803D]"],
  planned: ["Planned", "bg-[#FEF6E7] text-[#92400E]"],
  current: ["Current focus", "bg-[#EEF3FF] text-accent"],
} as const;

export type Status = keyof typeof styles;

export function StatusTag({ status, dark = false }: { status: Status; dark?: boolean }) {
  const [label, cls] = styles[status];
  const darkCls = status === "planned" ? "bg-amber-500/15 text-amber-300" : "bg-green-500/15 text-green-400";
  return (
    <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ${dark ? darkCls : cls}`}>
      {label}
    </span>
  );
}