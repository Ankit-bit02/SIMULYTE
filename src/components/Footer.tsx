import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { CurrentYear } from "@/components/CurrentYear";
import { Logo } from "@/components/Logo";
import { footerNav } from "@/config/nav";
import { site } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-white">
      <div className="rule-brand h-[3px]" aria-hidden="true" />
      <div className="shell pb-12 pt-16">
        <div className="grid grid-cols-2 gap-10 text-[15px] md:grid-cols-6">
          <div className="col-span-2">
            <Logo />
            <p className="mt-4 max-w-[34ch] text-body">
              Structural design software for engineers in Nepal. NBC 105 and the IS codes, from grid to drawings.
            </p>
            <ButtonLink href="/contact" variant="secondary" className="mt-6 min-h-11" arrow>
              Talk to us
            </ButtonLink>
          </div>
          {footerNav.map((group) => (
            <div key={group.title} className="flex flex-col gap-3">
              <span className="font-semibold text-fg">{group.title}</span>
              {group.links.map((link) => (
                <Link key={link.label} href={link.href} className="text-fg/80 transition-colors hover:text-navy">
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </div>

        <dl className="mt-14 grid gap-6 border-t border-rule pt-8 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-xs text-soft">Email</dt>
            <dd className="mt-1">
              <a href={`mailto:${site.email}`} className="font-semibold text-fg hover:text-navy">{site.email}</a>
            </dd>
          </div>
          <div>
            <dt className="text-xs text-soft">Phone</dt>
            <dd className="mt-1">
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="font-semibold text-fg hover:text-navy">{site.phone}</a>
            </dd>
          </div>
          <div>
            <dt className="text-xs text-soft">Office</dt>
            <dd className="mt-1 font-semibold text-fg">{site.address}</dd>
          </div>
        </dl>
      </div>
      <div className="border-t border-rule-2 bg-subtle">
        <div className="shell flex flex-wrap items-center justify-between gap-4 py-5 text-[13px] text-soft">
          <span>
            © <CurrentYear /> {site.company}. All rights reserved.
          </span>
          <span className="flex flex-wrap gap-6">
            {site.social.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
                {s.label}
              </a>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}