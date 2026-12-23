import type { Metadata } from "next";
import { Check, Lock, Users } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { AssignmentMock, MarkingMock, WatermarkMock } from "@/components/CollegeMocks";
import { CtaPanel } from "@/components/CtaPanel";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { collegeFeatures, collegeRoles, collegeSteps, lockable } from "@/content/colleges";
import { altBand, card, h2, sectionLead, sectionY, stepNum } from "@/lib/ui";

export const metadata: Metadata = {
  title: "For engineering colleges",
  description:
    "Teach structural design on real buildings with SIMULYTE: classes with join codes, assignments with locked tools, marking with comments on members, and outputs watermarked for educational use.",
};

const points = (items: string[]) => (
  <ul className="mt-7 space-y-3 border-t border-rule pt-6 text-[15px]">
    {items.map((p) => (
      <li key={p} className="flex items-start gap-3">
        <Check size={17} className="mt-0.5 shrink-0 text-accent" />
        {p}
      </li>
    ))}
  </ul>
);

export default function CollegesPage() {
  const [classes, assignments, marking, watermark] = collegeFeatures;
  return (
    <>
      <PageHero
        title="Teach structural design on real buildings."
        lead="Classes, assignments and marking built into SIMULYTE. Students design a whole building to NBC 105 and the IS codes, with the tools you choose, and you mark it in the same place."
        badge="Free trial for up to 30 students. Then priced per institution."
        aside={<AssignmentMock />}
      >
        <ButtonLink href="/contact?tab=demo">Request a demo</ButtonLink>
        <ButtonLink href="/contact" variant="secondary">Ask about a college licence</ButtonLink>
      </PageHero>

      {/* How a term runs */}
      <section className={`shell ${sectionY}`}>
        <h2 className={h2}>How a term runs.</h2>
        <p className={sectionLead}>From the first class to the marks sheet, without a separate learning system.</p>
        <ol className="mt-12 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {collegeSteps.map((s, i) => (
            <li key={s.title} className="flex gap-4">
              <span className={stepNum}>{i + 1}</span>
              <div>
                <p className="font-semibold text-fg">{s.title}</p>
                <p className="mt-1 text-[15px] text-body">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Classes */}
      <section className={`border-y border-rule-2 ${altBand}`}>
        <div className={`shell grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16 ${sectionY}`}>
          <div className="min-w-0">
            <h2 className={h2}>{classes.title}</h2>
            <p className={sectionLead}>{classes.text}</p>
            {points(classes.points)}
          </div>
          <Reveal className="min-w-0 self-center">
            <div className={`${card} p-8 text-center`}>
              <Users size={28} className="mx-auto text-accent" />
              <p className="mt-4 text-sm text-soft">Join Structural Design II</p>
              <p className="mt-1 text-[15px] font-medium text-fg">SIMULYTE → Join a class</p>
              <p className="mt-6 font-mono text-[40px] font-semibold tracking-[0.12em] text-navy md:text-[52px]">ABCD-2345</p>
              <p className="mt-4 text-sm text-soft">Students sign up with their own email or Google, and land in the class.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Assignments and locks */}
      <section className={`shell grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16 ${sectionY}`}>
        <div className="min-w-0">
          <h2 className={h2}>{assignments.title}</h2>
          <p className={sectionLead}>{assignments.text}</p>
          {points(assignments.points)}
        </div>
        <div className={`${card} min-w-0 self-start`}>
          <p className="flex items-center gap-2 border-b border-rule-2 px-6 py-4 font-semibold text-fg">
            <Lock size={16} className="text-accent" /> Tools you can lock per assignment
          </p>
          <dl className="divide-y divide-rule-2">
            {lockable.map(([t, d]) => (
              <div key={t} className="grid gap-1 px-6 py-3 sm:grid-cols-[150px_1fr] sm:gap-4">
                <dt className="text-[15px] font-medium text-fg">{t}</dt>
                <dd className="text-[15px] text-body">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Marking */}
      <section className={`border-y border-rule-2 bg-subtle`}>
        <div className={`shell grid items-center gap-12 md:gap-16 lg:grid-cols-2 ${sectionY}`}>
          <figure className="min-w-0 lg:order-1">
            <MarkingMock />
          </figure>
          <div className="min-w-0 lg:order-2">
            <h2 className={h2}>{marking.title}</h2>
            <p className={sectionLead}>{marking.text}</p>
            {points(marking.points)}
          </div>
        </div>
      </section>

      {/* Watermark */}
      <section className={`shell grid items-center gap-12 md:gap-16 lg:grid-cols-2 ${sectionY}`}>
        <div className="min-w-0">
          <h2 className={h2}>{watermark.title}</h2>
          <p className={sectionLead}>{watermark.text}</p>
          {points(watermark.points)}
        </div>
        <figure className="min-w-0">
          <WatermarkMock />
        </figure>
      </section>

      {/* Roles and trial */}
      <section className={`border-y border-rule-2 ${altBand}`}>
        <div className={`shell grid gap-12 lg:grid-cols-2 lg:gap-16 ${sectionY}`}>
          <div className="min-w-0">
            <h2 className={h2}>Start with a trial.</h2>
            <p className={sectionLead}>
              Sign up as a college and run your first class for up to 30 students, free. When you need more seats, we price a licence for the college, by department or
              for the whole institution.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact">Talk to us about seats</ButtonLink>
              <ButtonLink href="/pricing" variant="secondary">See pricing</ButtonLink>
            </div>
          </div>
          <dl className={`${card} min-w-0 divide-y divide-rule-2 self-start`}>
            {collegeRoles.map(([r, t]) => (
              <div key={r} className="grid gap-1 px-6 py-3.5 sm:grid-cols-[130px_1fr] sm:gap-4">
                <dt className="font-semibold text-fg">{r}</dt>
                <dd className="text-[15px] text-body">{t}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaPanel title="Bring a building into your next class." text="We'll set up a class with you and walk through an assignment from brief to marks." />
    </>
  );
}