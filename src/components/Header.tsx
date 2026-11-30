"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { mainNav } from "@/config/nav";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  // close menus when the route changes (adjust state during render, no effect needed)
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpenMenu(null);
    setMobileOpen(false);
  }

  // close on Escape or click outside
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenMenu(null);
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 border-b border-night-line bg-night/90 text-night-ink backdrop-blur-md">
      <div ref={navRef} className="mx-auto flex h-[68px] max-w-[1340px] items-center gap-4 px-[max(5vw,16px)]">
        <Logo />

        <nav aria-label="Main" className="ml-3 hidden flex-1 items-center gap-0.5 lg:flex">
          {mainNav.map((item) => {
            const active = isActive(item.href);
            const base = `flex h-[68px] items-center gap-1 whitespace-nowrap px-3 text-[15px] font-medium transition-colors ${
              active ? "text-white shadow-[inset_0_-2px_0_var(--color-cyan)]" : "text-[#c9d3de] hover:text-white"
            }`;

            if (!item.children) {
              return (
                <Link key={item.label} href={item.href} className={base}>
                  {item.label}
                </Link>
              );
            }

            const open = openMenu === item.label;
            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenMenu(item.label)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  type="button"
                  className={base}
                  aria-expanded={open}
                  aria-haspopup="true"
                  onClick={() => setOpenMenu(open ? null : item.label)}
                >
                  {item.label}
                  <ChevronDown size={15} className={`transition-transform ${open ? "rotate-180" : ""}`} />
                </button>
                {open && (
                  <div className="absolute left-0 top-[64px] min-w-[290px] rounded-2xl border border-night-line bg-night-2 p-2 shadow-2xl">
                    {item.children.map((c) => (
                      <Link
                        key={c.href + c.label}
                        href={c.href}
                        className="block rounded-xl px-3 py-2.5 text-sm text-night-ink hover:bg-[#15202d]"
                      >
                        {c.label}
                        {c.desc && <span className="block text-[13px] text-night-mute">{c.desc}</span>}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="ml-auto hidden items-center gap-2 lg:flex">
          <Link
            href="/contact"
            className="inline-flex min-h-10 items-center rounded-full border border-[#33455b] px-4 text-sm font-semibold text-white hover:border-white"
          >
            Contact sales
          </Link>
          <Link
            href="/contact?tab=demo"
            className="inline-flex min-h-10 items-center rounded-full bg-white px-4 text-sm font-semibold text-ink hover:bg-[#dfe6ee]"
          >
            Request a demo
          </Link>
        </div>

        <button
          type="button"
          className="ml-auto grid size-11 place-items-center rounded-xl border border-night-line text-white lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="max-h-[calc(100svh-68px)] overflow-y-auto border-t border-night-line bg-[#0a1019] px-[max(5vw,16px)] pb-5 lg:hidden"
        >
          {mainNav.map((item) => (
            <div key={item.label} className="border-b border-[#152030]">
              <Link href={item.href} className="block py-3 text-night-ink">
                {item.label}
              </Link>
              {item.children?.slice(1).map((c) => (
                <Link key={c.href + c.label} href={c.href} className="block py-2 pl-4 text-sm text-night-mute">
                  {c.label}
                </Link>
              ))}
            </div>
          ))}
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href="/contact" className="inline-flex min-h-11 items-center rounded-full border border-[#33455b] px-5 text-sm font-semibold text-white">
              Contact sales
            </Link>
            <Link href="/contact?tab=demo" className="inline-flex min-h-11 items-center rounded-full bg-white px-5 text-sm font-semibold text-ink">
              Request a demo
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}