"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/Logo";
import { mainNav } from "@/config/nav";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-white/90 backdrop-blur-md">
      <nav aria-label="Main" className="shell flex h-[68px] items-center gap-10">
        <Link href="/" aria-label="Home" onClick={close} className="flex shrink-0 items-center">
          <Logo />
        </Link>

        <div className="hidden flex-1 items-center gap-7 text-sm xl:flex">
          {mainNav.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={active ? "font-medium text-fg" : "text-body transition-colors hover:text-fg"}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="ml-auto hidden items-center gap-6 xl:flex">
          <Link href="/contact" className="text-sm text-body transition-colors hover:text-fg">
            Contact
          </Link>
          <Link
            href="/contact"
            className="rounded-lg bg-fg px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-black"
          >
            Request demo
          </Link>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="ml-auto grid h-10 w-10 place-items-center rounded-lg border border-rule text-fg xl:hidden"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-rule bg-white xl:hidden">
          <div className="shell flex flex-col py-4">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={close}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`py-3 text-[15px] ${isActive(item.href) ? "font-medium text-fg" : "text-body"}`}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex gap-3 border-t border-rule pt-4">
              <Link href="/contact" onClick={close} className="flex-1 rounded-lg border border-field py-2.5 text-center text-sm font-medium">
                Contact
              </Link>
              <Link href="/contact" onClick={close} className="flex-1 rounded-lg bg-fg py-2.5 text-center text-sm font-medium text-white">
                Request demo
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}