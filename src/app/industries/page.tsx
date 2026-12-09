import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { CtaPanel } from "@/components/CtaPanel";
import { PageHero } from "@/components/PageHero";
import { industries } from "@/content/industries";
import { altBand, h2, sectionY, stepNum } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Industries",
  description: "How SIMULYTE supports structural, infrastructure, hydropower, geotechnical, mechanical and academic work.",
};

const workflow = [
  { title: "Model", text: "Build or generate the frame." },
  { title: "Configure", text: "Assign materials and supports." },
  { title: "Load", text: "Apply the code load cases." },
  { title: "Analyse", text: "Run and read the results." },
  { title: "Design", text: "Design, compare and report." },
];

const colHead = "text-[13px] font-medium text-soft";
const item = "border-b border-chip py-2.5 text-[15px]";

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        title="Industries"
        lead="One verified solver, applied wherever structures carry load: from multi-storey buildings to powerhouses, platforms and the classroom."
      >
        {industries.map((ind) => (
          <a
            key={ind.slug}
            href={`#${ind.slug}`}
            className="inline-flex min-h-9 items-center rounded-full border border-rule bg-white px-4 text-sm text-body transition-colors hover:border-fg hover:text-fg"
          >
            {ind.name}
          </a>
        ))}
      </PageHero>

      <section className={`shell ${sectionY}`}>
        {industries.map((ind, i) => {
          return (
            <article
              key={ind.slug}
              id={ind.slug}
              className={`grid scroll-mt-24 gap-10 py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:gap-16 ${
                i === 0 ? "pt-0" : "border-t border-rule"
              }`}
            >
              <div className="min-w-0">
                <h2 className=" text-[26px] font-semibold leading-[1.15] tracking-[-0.02em] md:text-[30px]">{ind.name}</h2>
                <p className="mt-3 max-w-[42ch] text-body">{ind.summary}</p>
                <Link href="/contact" className="mt-6 inline-block text-[15px] font-medium text-accent hover:underline">
                  Talk to us about {ind.name.toLowerCase()} →
                </Link>
              </div>

              <div className="grid min-w-0 gap-8 sm:grid-cols-3 sm:gap-6">
                <div>
                  <h3 className={colHead}>Engineering challenges</h3>
                  <ul className="mt-2 border-t border-rule">
                    {ind.challenges.map((c) => <li key={c} className={`${item} text-body`}>{c}</li>)}
                  </ul>
                </div>
                <div>
                  <h3 className={colHead}>Simulation applications</h3>
                  <ul className="mt-2 border-t border-rule">
                    {ind.applications.map((a) => <li key={a} className={`${item} text-body`}>{a}</li>)}
                  </ul>
                </div>
                <div>
                  <h3 className={colHead}>Relevant capabilities</h3>
                  <ul className="mt-2 border-t border-rule">
                    {ind.capabilities.map((c) => (
                      <li key={c} className={`${item} flex items-start gap-2.5`}>
                        <Check size={16} className="mt-1 shrink-0 text-accent" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Shared workflow */}
      <section className={altBand}>
        <div className={`shell ${sectionY}`}>
          <h2 className={h2}>The same workflow, whatever the field</h2>
          <ol className="mt-11 grid grid-cols-2 border-t border-rule sm:grid-cols-3 lg:grid-cols-5">
            {workflow.map((w, i) => (
              <li key={w.title} className="pr-6 pt-6">
                <div className="flex items-center gap-3">
                  <span className={stepNum}>{i + 1}</span>
                  <h3 className="font-semibold">{w.title}</h3>
                </div>
                <p className="mt-2.5 text-[15px] text-body">{w.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaPanel
        title="Working in a field we haven't listed?"
        text="Tell us about your structures and loads, and we'll show you how SIMULYTE fits your work."
      >
        <ButtonLink href="/contact" variant="mint">Contact our team</ButtonLink>
        <ButtonLink href="/products" variant="onDark">See the product</ButtonLink>
      </CtaPanel>
    </>
  );
}