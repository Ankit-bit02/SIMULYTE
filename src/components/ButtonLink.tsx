import Link from "next/link";
import { ArrowRight } from "lucide-react";

const variants = {
  primary: "bg-navy text-white shadow-[0_10px_24px_-12px_rgba(1,59,112,.8)] hover:bg-[#02305c]",
  secondary: "border border-navy/15 bg-white text-navy hover:border-navy/40",
  light: "bg-white text-navy hover:bg-chip",
  outlineDark: "border border-navy/15 bg-white text-navy hover:border-navy/40",
  onDark: "border border-white/35 text-white hover:border-white hover:bg-white/10",
  mint: "bg-mint text-[#06281a] shadow-[0_10px_24px_-12px_rgba(76,195,138,.9)] hover:bg-[#5fd09a]",
} as const;

export function ButtonLink({
  href, children, variant = "primary", className = "", arrow,
}: {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof variants;
  className?: string;
  arrow?: boolean; // defaults to true for primary and mint buttons
}) {
  const showArrow = arrow ?? (variant === "primary" || variant === "mint");
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-6 text-[15px] font-semibold transition-all duration-200 hover:-translate-y-0.5 ${variants[variant]} ${className}`}
    >
      {children}
      {showArrow && (
        <span
          className={`-mr-2 grid size-7 place-items-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5 ${
            variant === "mint" ? "bg-[#06281a]/10" : "bg-white/15"
          }`}
        >
          <ArrowRight size={15} />
        </span>
      )}
    </Link>
  );
}
