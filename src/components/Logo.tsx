import { site } from "@/config/site";

export function Logo({ className = "", size = 22 }: { className?: string; size?: number }) {
  return (
    <span className={`flex items-center gap-2.5 text-[15px] font-semibold leading-none tracking-[0.06em] text-fg ${className}`}>
      <svg width={size} height={size} viewBox="0 0 22 22" aria-hidden="true">
        <rect x="1" y="1" width="20" height="20" rx="5" fill="#0B0D12" />
        <path
          d="M6 16V6M11 16V6M16 16V6M6 6H16M6 11H16M6 16L16 6"
          stroke="#fff"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
        {site.name}
    </span>
  );
}