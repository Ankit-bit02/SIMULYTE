import Link from "next/link";
import { Logo } from "@/components/Logo";
import { CurrentYear } from "@/components/CurrentYear";
import { footerNav } from "@/config/nav";
import { site } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-rule-2 bg-subtle">
      <div className="shell pb-8 pt-14">
        <div className="grid grid-cols-2 gap-8 text-sm md:grid-cols-5">
          <div className="col-span-2 md:col-span-1">
            <Logo size={20} />
            <p className="mt-3 text-soft">Structural simulation software. Kathmandu, Nepal.</p>
          </div>
          {footerNav.map((group) => (
            <div key={group.title} className="flex flex-col gap-2.5">
              <span className="font-medium">{group.title}</span>
              {group.links.map((link) => (
                <Link key={link.label} href={link.href} className="text-soft transition-colors hover:text-fg">
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap justify-between gap-3 border-t border-rule pt-5 text-[13px] text-soft">
          <span>
              © <CurrentYear /> {site.name}
          </span>
          <a href={`mailto:${site.email}`} className="transition-colors hover:text-fg">
            {site.email}
          </a>
        </div>
      </div>
    </footer>
  );
}