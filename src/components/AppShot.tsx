import Image from "next/image";

/** A screenshot of the SIMULYTE app in a light window frame. */
export function AppShot({ src, alt, priority = false, className = "" }: { src: string; alt: string; priority?: boolean; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[14px] border border-rule bg-white shadow-[0_18px_44px_-22px_rgba(1,59,112,.35)] ${className}`}>
      <div className="flex h-7 items-center gap-1.5 border-b border-rule-2 bg-[#f7fafd] px-3" aria-hidden="true">
        <i className="size-2 rounded-full bg-[#f2b8b5]" />
        <i className="size-2 rounded-full bg-[#f5dc9b]" />
        <i className="size-2 rounded-full bg-[#a9dcc6]" />
      </div>
      <Image src={src} alt={alt} width={1600} height={1000} sizes="(min-width: 1024px) 640px, 92vw" priority={priority} className="block h-auto w-full" />
    </div>
  );
}
