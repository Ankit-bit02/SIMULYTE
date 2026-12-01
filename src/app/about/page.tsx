import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { CtaPanel } from "@/components/CtaPanel";
import { PageHero } from "@/components/PageHero";
import { ResultViewer } from "@/components/ResultViewer";
import { altBand, card, h2, sectionLead, sectionY } from "@/lib/ui";

export const metadata: Metadata = {
  title: "About us",
  description: "An early-stage engineering technology company in Kathmandu, making advanced structural simulation accessible.",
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
  ["Numerical methods", "A correct solver: direct stiffness, eigen solvers and time integration, tested against exact answers."],
  ["Structural engineering", "Workflows, units and outputs that match how engineers design and check structures."],
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Making advanced engineering simulation accessible."
        lead="An early-stage engineering technology company, starting in Kathmandu with international ambitions."
        aside={
          <ResultViewer
            theme="light"
            className="h-[320px] rounded-[14px] border border-rule shadow-[0_12px_32px_-12px_rgba(16,24,40,.12)] md:h-[380px]"
            label="Frame stress contour"
            legend={false}
            scene={{ kind: "building", mode: "stress", deform: 0.6 }}
            yaw={-1.05}
            pitch={0.18}
            distance={1.9}
            fov={24}
            autoRotate
            interactive
          />
        }
      />

      {/* Story, mission, vision */}
      <section className={`shell grid items-start gap-12 lg:grid-cols-2 lg:gap-16 ${sectionY}`}>
        <div>
          <h2 className={h2}>Our story</h2>
          <p className="mt-5 text-lg">Powerful simulation software already exists, but it is expensive, desktop-bound and hard to learn.</p>
          <p className="mt-3 text-body">
            Many students, small consultancies and reviewers never get to use it. We started with one question: could a transparent,
            tested structural solver run in a browser and still be trusted? The platform on this site is our answer in progress.
          </p>
        </div>
        <div className="grid gap-5">
          {[
            ["Mission", "Help engineers understand and predict physical behaviour through computational technology."],
            ["Vision", "Become an internationally recognised provider of engineering simulation technology."],
          ].map(([t, d]) => (
            <div key={t} className={`${card} p-6`}>
              <div className="font-mono text-[13px] text-accent">{t}</div>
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
                <span className="font-mono text-[13px] text-accent">{String(i + 1).padStart(2, "0")}</span>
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
        text="We're looking for partner universities, pilot users and engineers who want better analysis tools."
      >
        <ButtonLink href="/contact">Contact us</ButtonLink>
        <ButtonLink href="/contact?tab=demo" variant="secondary">Request a demo</ButtonLink>
      </CtaPanel>
    </>
  );
}