const styles = {
  available: ["Available", "bg-[#e3f4ea] text-ok"],
  planned: ["Planned", "bg-[#fbf0dc] text-plan"],
  current: ["Current focus", "bg-[#e3f4ea] text-ok"],
} as const;

export type Status = keyof typeof styles;

export function StatusTag({ status, dark = false }: { status: Status; dark?: boolean }) {
  const [label, cls] = styles[status];
  const darkCls = status === "planned" ? "bg-amber-500/15 text-amber-300" : "bg-green-500/15 text-green-400";
  return (
    <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ${dark ? darkCls : cls}`}>
      {label}
    </span>
  );
}