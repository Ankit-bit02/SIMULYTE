import type { Metadata } from "next";
import { BadgeCheck, Check } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { CtaPanel } from "@/components/CtaPanel";
import { PageHero } from "@/components/PageHero";
import { DeskMock, LetterMock, ReviewCaseMock } from "@/components/ReviewMocks";
import { reviewFeatures, reviewRoles, reviewSteps } from "@/content/municipalities";
import { altBand, card, h2, sectionLead, sectionY, stepNum } from "@/lib/ui";

export const metadata: Metadata = {
  title: "For municipalities",
  description:
    "A structural review desk for municipalities in Nepal: firms send designs from SIMULYTE, reviewers re-run the design check, comment on members, and issue the decision letter. Free for municipalities.",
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

export default function MunicipalitiesPage() {
  const [desk, check, comments, letter] = reviewFeatures;
  return (
    <>
      <PageHero
        title="Check every structural design that comes in."
        lead="A review desk for the municipality's building section. Firms send their designs from SIMULYTE; your engineers check them again independently, comment on the members, and issue the decision letter."
        badge="Free for municipalities, once the SIMULYTE team has verified the account."
        aside={<ReviewCaseMock />}
      >
        <ButtonLink href="/contact">Set up your review desk</ButtonLink>
        <ButtonLink href="/contact?tab=demo" variant="secondary">See a demo</ButtonLink>
      </PageHero>

      {/* How a review runs */}
      <section className={`shell ${sectionY}`}>
        <h2 className={h2}>How a review runs.</h2>
        <p className={sectionLead}>From the firm&apos;s submission to the signed letter, with every round on record.</p>
        <ol className="mt-12 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {reviewSteps.map((s, i) => (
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

      {/* The desk */}
      <section className={`border-y border-rule-2 ${altBand}`}>
        <div className={`shell grid items-center gap-12 md:gap-16 lg:grid-cols-2 ${sectionY}`}>
          <div className="min-w-0">
            <h2 className={h2}>{desk.title}</h2>
            <p className={sectionLead}>{desk.text}</p>
            {points(desk.points)}
          </div>
          <figure className="min-w-0">
            <DeskMock />
          </figure>
        </div>
      </section>

      {/* The check and comments */}
      <section className={`shell grid gap-12 md:gap-16 lg:grid-cols-2 ${sectionY}`}>
        <div className="min-w-0">
          <h2 className={h2}>{check.title}</h2>
          <p className={sectionLead}>{check.text}</p>
          {points(check.points)}
        </div>
        <div className="min-w-0">
          <h2 className={h2}>{comments.title}</h2>
          <p className={sectionLead}>{comments.text}</p>
          {points(comments.points)}
        </div>
      </section>

      {/* The letter */}
      <section className={`border-y border-rule-2 bg-subtle`}>
        <div className={`shell grid items-center gap-12 md:gap-16 lg:grid-cols-2 ${sectionY}`}>
          <figure className="min-w-0 lg:order-1">
            <LetterMock />
          </figure>
          <div className="min-w-0 lg:order-2">
            <h2 className={h2}>{letter.title}</h2>
            <p className={sectionLead}>{letter.text}</p>
            {points(letter.points)}
          </div>
        </div>
      </section>

      {/* Free, verified, roles */}
      <section className={`border-b border-rule-2 ${altBand}`}>
        <div className={`shell grid gap-12 lg:grid-cols-2 lg:gap-16 ${sectionY}`}>
          <div className="min-w-0">
            <h2 className={h2}>Free for municipalities.</h2>
            <p className={sectionLead}>
              There is no charge for a municipality&apos;s review desk. Sign up as a municipality and the SIMULYTE team checks the account with your office; once it is
              verified, firms can send designs to you and you can open cases.
            </p>
            <p className="mt-6 flex items-start gap-3 text-[15px] text-body">
              <BadgeCheck size={20} className="mt-0.5 shrink-0 text-accent" />
              Only verified municipalities appear to firms, so a design can&apos;t be sent to an office that isn&apos;t really there.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact">Talk to us</ButtonLink>
            </div>
          </div>
          <dl className={`${card} min-w-0 divide-y divide-rule-2 self-start`}>
            {reviewRoles.map(([r, t]) => (
              <div key={r} className="grid gap-1 px-6 py-3.5 sm:grid-cols-[130px_1fr] sm:gap-4">
                <dt className="font-semibold text-fg">{r}</dt>
                <dd className="text-[15px] text-body">{t}</dd>
              </div>
            ))}
            <p className="px-6 py-3.5 text-[14px] text-soft">
              Each case&apos;s files and building stay with the municipality and the firm that sent it; no other firm or office can see them.
            </p>
          </dl>
        </div>
      </section>

      <CtaPanel
        title="Bring your building section onto SIMULYTE."
        text="We'll verify your account, set up your reviewers and walk through a case with your engineers."
      />
    </>
  );
}