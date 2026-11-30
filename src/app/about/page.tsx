import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { PageHero } from "@/components/PageHero";
import { ResultViewer } from "@/components/ResultViewer";

export const metadata: Metadata = {
  title: "About us",
  description: "An early-stage engineering technology company in Kathmandu, making advanced structural simulation accessible.",
};

const h2 = "text-[clamp(30px,4vw,52px)] font-bold";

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
  ["Numerical methods", "A correct solver: direct stiffness method, eigen solvers and time integration, tested against exact answers."],
  ["Structural engineering", "Workflows, units and outputs that match how engineers actually design and check structures."],
];

export default function AboutPage() {
  return (
    <main>
      <PageHero
        title="Making advanced engineering simulation accessible."
        lead="An early-stage engineering technology company, starting in Kathmandu with international ambitions."
        aside={
          <ResultViewer className="h-[clamp(300px,34vw,380px)] rounded-[18px] border border-night-line"
            label="Frame stress contour" legend={false}
            scene={{ kind: "building", mode: "stress", deform: 0.6 }} yaw={-1.05} pitch={0.3} distance={1.75} />
        }
      />

      {/* Story, mission, vision */}
      <section className="band">
        <div className="wrap grid items-start gap-[clamp(28px,5vw,72px)] md:grid-cols-2">
          <div>
            <h2 className={h2}>Our story</h2>
            <p className="mt-4 text-[19px]">Powerful simulation software already exists, but it is expensive, desktop-bound and hard to learn.</p>
            <p className="mt-3 text-mute">
              Many students, small consultancies and reviewers never get to use it. We started with one question: could a transparent,
              tested structural solver run in a browser and still be trusted? The platform on this site is our answer in progress.
            </p>
          </div>
          <div className="grid gap-3">
            <div className="rounded-[18px] border border-line bg-white p-[26px]">
              <h3 className="text-[21px] font-bold">Our mission</h3>
              <p className="mt-2 text-mute">Help engineers understand and predict physical behaviour through computational technology.</p>
            </div>
            <div className="rounded-[18px] border border-line bg-white p-[26px]">
              <h3 className="text-[21px] font-bold">Our vision</h3>
              <p className="mt-2 text-mute">Become an internationally recognised provider of engineering simulation technology.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="band bg-white">
        <div className="wrap">
          <h2 className={h2}>Core values</h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map(([t, d]) => (
              <div key={t} className="rounded-[18px] border border-line bg-white p-[26px]">
                <h3 className="text-[21px] font-bold">{t}</h3>
                <p className="mt-2 text-mute">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach + careers */}
      <section className="band">
        <div className="wrap grid items-start gap-[clamp(28px,5vw,72px)] md:grid-cols-2">
          <div>
            <h2 className={h2}>Our approach</h2>
            <p className="mt-4 text-[17px]">
              We combine three disciplines, and every solver change is tested against closed-form solutions before it ships.
            </p>
            <div className="mt-6 grid gap-4">
              {approach.map(([t, d], i) => (
                <div key={t} className="flex gap-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ink font-semibold text-white">{i + 1}</span>
                  <div>
                    <h3 className="text-[19px] font-bold">{t}</h3>
                    <p className="mt-1 text-mute">{d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div id="careers" className="scroll-mt-20 rounded-[18px] border border-line bg-white p-[26px]">
            <h2 className="text-[clamp(26px,3vw,38px)] font-bold">Careers</h2>
            <p className="mt-3 text-[17px]">
              No positions are open yet. If you work in computational mechanics, structural engineering or scientific software, we would
              like to hear from you.
            </p>
            <ButtonLink href="/contact" className="mt-6">Get in touch</ButtonLink>
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="band scroll-mt-20 bg-white">
        <div className="wrap">
          <h2 className={h2}>Team</h2>
          <p className="mt-3 text-mute">Team profiles will appear here as the company forms. These are the roles we are building around.</p>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {roles.map(([initials, role, note]) => (
              <div key={role} className="rounded-[18px] border border-line bg-white p-[26px]">
                <div className="mb-3 grid size-16 place-items-center rounded-full border border-dashed border-[#c9c9c1] bg-paper font-semibold text-mute">
                  {initials}
                </div>
                <h3 className="text-[19px] font-bold">{role}</h3>
                <p className="mt-1 text-mute">{note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="band bg-night text-center text-night-ink">
        <div className="wrap max-w-[820px]">
          <h2 className={h2}>Want to work with us?</h2>
          <p className="mx-auto mt-3 max-w-[60ch] text-[19px] text-night-mute">
            We are looking for partner universities, pilot users and engineers who want better analysis tools.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact" variant="light">Contact us</ButtonLink>
            <ButtonLink href="/contact?tab=demo" variant="outlineDark">Request a demo</ButtonLink>
          </div>
        </div>
      </section>
    </main>
  );
}