import Link from "next/link";

const variants = {
  primary: "bg-fg text-white hover:bg-black",
  secondary: "border border-field bg-white text-fg hover:border-fg",
  light: "border border-white bg-white text-fg hover:bg-chip",
  outlineDark: "border border-field bg-white text-fg hover:border-fg",
} as const;

export function ButtonLink({
  href, children, variant = "primary", className = "",
}: { href: string; children: React.ReactNode; variant?: keyof typeof variants; className?: string }) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-5 text-[15px] font-medium transition-colors ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}