import { site } from "@/config/site";

export function Logo({ className = "", size = 26, onDark = false }: { className?: string; size?: number; onDark?: boolean }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[16px] font-bold tracking-[0.06em] ${
        onDark ? "text-white" : "text-navy"
      } ${className}`}
    >
      <svg width={size} height={size} viewBox="0 0 26 26" aria-hidden="true">
        <defs>
          <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#013B70" />
            <stop offset="1" stopColor="#0077B2" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="24" height="24" rx="7" fill="url(#logo-g)" />
        <path d="M7.5 18.5V7.5M13 18.5V7.5M18.5 18.5V7.5M7.5 7.5H18.5M7.5 13H18.5M7.5 18.5L18.5 7.5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="18.5" cy="7.5" r="2.2" fill="#7CE495" />
      </svg>
      {site.name}
    </span>
  );
}