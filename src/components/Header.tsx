"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ButtonLink";
import { Logo } from "@/components/Logo";
import { mainNav } from "@/config/nav";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const close = () => setOpen(false);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white/90 backdrop-blur-md transition-shadow ${
        scrolled ? "border-rule shadow-[0_6px_24px_-14px_rgba(1,59,112,.35)]" : "border-transparent"
      }`}
    >
      <nav aria-label="Main" className="shell flex h-[74px] items-center gap-8">
        <Link href="/" aria-label="Home" onClick={close} className="flex items-center">
          <Logo />
        </Link>

        <div className="hidden flex-1 items-center justify-center gap-7 xl:flex">
          {mainNav.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative whitespace-nowrap py-2 text-[15px] font-medium transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-mint after:transition-transform ${
                  active ? "text-navy after:scale-x-100" : "text-fg/80 after:scale-x-0 hover:text-navy hover:after:scale-x-100"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-3 xl:flex">
          <Link
            href="/pricing"
            className="inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-4 text-[15px] font-semibold text-navy transition-colors hover:bg-chip"
          >
            Start free
          </Link>
          <ButtonLink href="/contact?tab=demo" className="min-h-11 px-5">
            Book demo
          </ButtonLink>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="ml-auto grid h-11 w-11 place-items-center rounded-full border border-rule text-fg xl:hidden"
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
                className={`py-3 text-[16px] ${isActive(item.href) ? "font-semibold text-navy" : "text-fg/80"}`}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex gap-3 border-t border-rule pt-4">
              <Link href="/pricing" onClick={close} className="flex-1 rounded-full border border-navy/15 py-3 text-center text-sm font-semibold text-navy">
                Start free
              </Link>
              <Link href="/contact?tab=demo" onClick={close} className="flex-1 rounded-full bg-navy py-3 text-center text-sm font-semibold text-white">
                Book demo
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}