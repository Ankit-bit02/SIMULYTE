import Link from "next/link";

const variants = {
  primary: "bg-ink text-white hover:bg-[#2a2d33]",
  secondary: "border border-line bg-white text-ink hover:border-ink",
  light: "bg-white text-ink hover:bg-[#dfe6ee]",
  outlineDark: "border border-[#33455b] text-white hover:border-white",
} as const;

export function ButtonLink({
  href, children, variant = "primary", className = "",
}: { href: string; children: React.ReactNode; variant?: keyof typeof variants; className?: string }) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-full px-[22px] text-[15px] font-semibold transition-colors ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}