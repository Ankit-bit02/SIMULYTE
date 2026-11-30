import Link from "next/link";
import { footerNav } from "@/config/nav";
import { site } from "@/config/site";
import { Logo } from "./Logo";
import { NewsletterForm } from "./NewsletterForm";
import { CurrentYear } from "./CurrentYear";

export function Footer() {
  return (
    <footer className="band bg-night pb-8 text-sm text-[#c4cfdb]">
      <div className="wrap">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.6fr_repeat(5,minmax(0,1fr))]">
          <div>
            <Logo size={26} />
            <p className="mt-3">Physics-based engineering simulation software.</p>
            <NewsletterForm />
          </div>
          {footerNav.map((col) => (
            <div key={col.title}>
              <h4 className="mb-3 text-[15px] font-bold text-white">{col.title}</h4>
              {col.links.map((l) => (
                <Link key={l.href + l.label} href={l.href} className="block py-1 hover:text-white">
                  {l.label}
                </Link>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-night-line pt-5">
          <span>
            © <CurrentYear /> {site.name}. All rights reserved. · {site.email}
          </span>
          <span className="flex gap-4">
            {site.social.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {s.label}
              </a>
            ))}
          </span>
        </div>
        <p className="mt-2 text-[13px] text-[#73859a]">Brand name, contact details and social links are placeholders.</p>
      </div>
    </footer>
  );
}