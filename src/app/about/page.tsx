import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { CtaPanel } from "@/components/CtaPanel";
import { PageHero } from "@/components/PageHero";
import { AppShot } from "@/components/AppShot";
import { altBand, card, h2, sectionLead, sectionY, stepNum } from "@/lib/ui";

export const metadata: Metadata = {
  title: "About us",
  description: "An engineering technology company in Kathmandu, building SIMULYTE: structural design software for Nepal's buildings.",
};

const values: [string, string][] = [
  ["Innovation", "New tools for old questions, built carefully."],
  ["Scientific integrity", "We publish methods, assumptions and limits, and never overstate results."],
  ["Engineering excellence", "Correct before clever, and checked against known answers."],
  ["Reliability", "Same input, same result, every time."],
  ["Continuous learning", "For our team and for the engineers who use our tools."],
  ["Collaboration", "With universities, practitioners and reviewers."],
];

const roles: [string, string, string][] = [
  ["CEO", "Founder and CEO", "Profile to be published"],
  ["CM", "Computational mechanics lead", "Role being filled"],
  ["SE", "Structural engineering advisor", "Role being filled"],
  ["SW", "Software engineering lead", "Role being filled"],
];

const approach: [string, string][] = [
  ["Software engineering", "A fast, reliable product that runs in the browser and scales to real models."],
  ["Numerical methods", "A correct solver: direct stiffness, eigen solvers and response spectrum analysis, tested against exact answers."],
  ["Structural engineering", "Workflows, units and outputs that match how engineers design and check structures."],
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Structural design software, built for Nepal."
        lead="An engineering technology company in Kathmandu, building the structural design software Nepal's engineers need."
        aside={<AppShot src="/images/app/start.webp" alt="SIMULYTE's start screen: what are you designing today?" priority />}
      />

      {/* Story, mission, vision */}
      <section className={`shell grid items-start gap-12 lg:grid-cols-2 lg:gap-16 ${sectionY}`}>
        <div>
          <h2 className={h2}>Our story</h2>
          <p className="mt-5 text-lg">Powerful structural software already exists, but it is expensive, built for other countries&apos; codes, and hard to learn.</p>
          <p className="mt-3 text-body">
            Many students, small consultancies and reviewers never get to use it. We started with one question: could a transparent,
            tested structural design tool, built around NBC 105, run in a browser and still be trusted? SIMULYTE is our answer.
          </p>
        </div>
        <div className="grid gap-5">
          {[
            ["Mission", "Help engineers understand and predict physical behaviour through computational technology."],
            ["Vision", "Become an internationally recognised provider of engineering simulation technology."],
          ].map(([t, d]) => (
            <div key={t} className={`${card} p-6`}>
              <h3 className="text-sm font-semibold text-navy">{t}</h3>
              <p className="mt-2 text-lg leading-snug">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className={altBand}>
        <div className={`shell ${sectionY}`}>
          <h2 className={h2}>Core values</h2>
          <div className="mt-11 grid border-t border-rule sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-3">
            {values.map(([t, d]) => (
              <div key={t} className="border-b border-rule py-6">
                <h3 className="font-semibold">{t}</h3>
                <p className="mt-1.5 text-[15px] text-body">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach + careers */}
      <section className={`shell grid items-start gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-16 ${sectionY}`}>
        <div>
          <h2 className={h2}>Our approach</h2>
          <p className={sectionLead}>Three disciplines, and every solver change is tested against closed-form solutions before it ships.</p>
          <ol className="mt-8 border-t border-rule">
            {approach.map(([t, d], i) => (
              <li key={t} className="flex gap-5 border-b border-rule py-5">
                <span className={stepNum}>{i + 1}</span>
                <div>
                  <h3 className="font-semibold">{t}</h3>
                  <p className="mt-1 text-[15px] text-body">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div id="careers" className={`${card} scroll-mt-24 p-6 md:p-8`}>
          <h2 className="text-2xl font-semibold tracking-[-0.02em]">Careers</h2>
          <p className="mt-3 text-body">
            No positions are open yet. If you work in computational mechanics, structural engineering or scientific software, we&apos;d
            like to hear from you.
          </p>
          <ButtonLink href="/contact" variant="secondary" className="mt-6">Get in touch</ButtonLink>
        </div>
      </section>

      {/* Team */}
      <section id="team" className={`scroll-mt-20 ${altBand}`}>
        <div className={`shell ${sectionY}`}>
          <h2 className={h2}>Team</h2>
          <p className={sectionLead}>Profiles will appear here as the company forms. These are the roles we are building around.</p>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {roles.map(([initials, role, note]) => (
              <div key={role} className={`${card} p-6`}>
                <div className="grid size-14 place-items-center rounded-full border border-dashed border-field bg-subtle font-mono text-sm text-soft">
                  {initials}
                </div>
                <h3 className="mt-5 font-semibold">{role}</h3>
                <p className="mt-1 text-[15px] text-soft">{note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaPanel
        title="Want to work with us?"
        text="We're looking for partner colleges, consultancies and engineers who want better design tools."
      >
        <ButtonLink href="/contact" variant="mint">Contact us</ButtonLink>
        <ButtonLink href="/contact?tab=demo" variant="onDark">Request a demo</ButtonLink>
      </CtaPanel>
    </>
  );
}