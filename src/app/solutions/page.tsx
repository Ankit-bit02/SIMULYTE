import type { Metadata } from "next";
import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { CtaPanel } from "@/components/CtaPanel";
import { PageHero } from "@/components/PageHero";
import { AppShot } from "@/components/AppShot";
import { solutions } from "@/content/solutions";
import { h2, sectionY } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Earthquake design to NBC 105, RC and steel building design, walls and cores, drawings for site, and teaching with SIMULYTE.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero title="Solutions" lead="The questions SIMULYTE answers on a real building project, from the first grid to the drawings for site.">
        {solutions.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="inline-flex min-h-9 items-center rounded-full border border-rule bg-white px-4 text-sm text-body transition-colors hover:border-fg hover:text-fg"
          >
            {s.title}
          </a>
        ))}
      </PageHero>

      {solutions.map((s, i) => {
        const flip = i % 2 === 1;
        return (
          <section
            key={s.id}
            id={s.id}
            className={`scroll-mt-20 ${flip ? "border-y border-rule-2 bg-subtle" : ""}`}
          >
            <div className={`shell grid items-center gap-12 md:gap-16 lg:grid-cols-2 ${sectionY}`}>
              <div className={`min-w-0 ${flip ? "lg:order-2" : ""}`}>
                <h2 className={h2}>{s.title}</h2>
                <p className="mt-4 max-w-[48ch] text-lg">{s.lead}</p>
                <p className="mt-3 max-w-[56ch] text-[15px] text-body">{s.text}</p>
                <ul className="mt-7 space-y-3 border-t border-rule pt-6 text-[15px]">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-3">
                      <Check size={17} className="mt-0.5 shrink-0 text-accent" />
                      {p}
                    </li>
                  ))}
                </ul>
                <ButtonLink href="/contact?tab=demo" variant="secondary" className="mt-8">
                  Request a demo
                </ButtonLink>
              </div>

              <figure className={`min-w-0 ${flip ? "lg:order-1" : ""}`}>
                <AppShot src={s.image.src} alt={s.image.alt} />
              </figure>
            </div>
          </section>
        );
      })}

      <CtaPanel
        title="Have a specific engineering question?"
        text="Tell us what you need to analyse and we'll show you how the platform handles it."
      />
    </>
  );
}