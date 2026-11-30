import Link from "next/link";
import { site } from "@/config/site";

export function Logo({ size = 30 }: { size?: number }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 text-white no-underline" aria-label={`${site.name} home`}>
      <svg width={size} height={size} viewBox="0 0 30 30" aria-hidden="true">
        <rect x="2.5" y="2.5" width="25" height="25" rx="6" fill="#2f6bff" />
        <path d="M8 22V8M15 22V8M22 22V8M8 8H22M8 15H22M8 22L22 8" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <span className="font-display text-[19px] font-extrabold tracking-[0.04em]">{site.name}</span>
    </Link>
  );
}