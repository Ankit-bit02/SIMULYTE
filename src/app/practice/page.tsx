import type { Metadata } from "next";
import { Check, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { CtaPanel } from "@/components/CtaPanel";
import { PageHero } from "@/components/PageHero";
import { BillingMock, PortalMock, ProjectMock } from "@/components/PracticeMocks";
import { Reveal } from "@/components/Reveal";
import { practiceFlow, practiceGroups, roles } from "@/content/practice";
import { altBand, card, h2, sectionLead, sectionY, stepNum } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Practice management",
  description:
    "Run a structural engineering firm in SIMULYTE: leads, clients, quotations, projects, drawings, checking, permits, site work, timesheets, invoices, the client portal and the accounting export.",
};

export default function PracticePage() {
  return (
    <>
      <PageHero
        title="Run the whole firm, not just the design."
        lead="Leads, quotations, projects, drawings, checking, permits, site visits, timesheets and invoices sit beside the design, on the same building. Built for structural engineering firms in Nepal."
        aside={<ProjectMock />}
      >
        <ButtonLink href="/contact?tab=demo">Request a demo</ButtonLink>
        <ButtonLink href="/pricing" variant="secondary">See pricing</ButtonLink>
      </PageHero>

      {/* From enquiry to invoice */}
      <section className={`shell ${sectionY}`}>
        <h2 className={h2}>From enquiry to invoice.</h2>
        <p className={sectionLead}>Each step hands the next one what it needs, so nothing is typed twice: the won lead becomes the client and the project, and the project carries its fee, drawings, permit and invoices.</p>
        <ol className="mt-12 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {practiceFlow.map((s, i) => (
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

      {/* The modules, by what they are for */}
      {practiceGroups.map((g, gi) => (
        <section key={g.title} className={gi % 2 === 0 ? `border-y border-rule-2 ${altBand}` : ""}>
          <div className={`shell ${sectionY}`}>
            <h2 className={h2}>{g.title}</h2>
            <p className={sectionLead}>{g.lead}</p>
            <div className={`mt-12 grid gap-5 ${g.modules.length === 1 ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center lg:gap-12" : g.modules.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2 lg:grid-cols-3"}`}>
              {g.modules.map((m, mi) => (
                <Reveal key={m.id} delay={mi * 0.05}>
                  <article id={m.id} className={`${card} h-full scroll-mt-24 p-6`}>
                    <h3 className="text-[19px] font-semibold tracking-[-0.01em] text-fg">{m.name}</h3>
                    <p className="mt-2 text-[15px] text-body">{m.text}</p>
                    <ul className="mt-5 space-y-2.5 border-t border-rule pt-5 text-[14px]">
                      {m.points.map((p) => (
                        <li key={p} className="flex items-start gap-2.5">
                          <Check size={16} className="mt-0.5 shrink-0 text-accent" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ))}
              {g.modules.length === 1 && <PortalMock />}
            </div>
          </div>
        </section>
      ))}

      {/* Money, with the screen */}
      <section className={`shell grid items-center gap-12 md:gap-16 lg:grid-cols-2 ${sectionY}`}>
        <div className="min-w-0">
          <h2 className={h2}>Know what is billed, paid and due.</h2>
          <p className={sectionLead}>
            Invoice each project, with VAT when you are registered. Receipts, advances and TDS the client withheld are recorded against them, overdue ones stand out,
            and at the end of the month the sales and receipts registers go to your accountant as Excel, CSV or a Tally import.
          </p>
          <ul className="mt-7 space-y-3 border-t border-rule pt-6 text-[15px]">
            {["Registers by BS month or fiscal year", "Closed periods locked by the owner", "Amounts in Nepalese rupees, dates in Bikram Sambat"].map((p) => (
              <li key={p} className="flex items-start gap-3">
                <Check size={17} className="mt-0.5 shrink-0 text-accent" />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <figure className="min-w-0">
          <BillingMock />
        </figure>
      </section>

      {/* Roles and safety */}
      <section className={`border-y border-rule-2 bg-subtle`}>
        <div className={`shell grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-16 ${sectionY}`}>
          <div className="min-w-0">
            <h2 className={h2}>Everyone sees what their job needs.</h2>
            <p className={sectionLead}>
              Eight fixed roles, given per person. A design engineer sees the projects they are on; the accounts person sees payments, not models. Staff changes, approvals,
              issued drawings and money are recorded in the company&apos;s audit log.
            </p>
            <p className="mt-6 flex items-start gap-3 text-[15px] text-body">
              <ShieldCheck size={20} className="mt-0.5 shrink-0 text-accent" />
              Each firm&apos;s data is kept apart in the database itself, not only in the app, and files are served only to people allowed to see them.
            </p>
          </div>
          <dl className={`${card} min-w-0 divide-y divide-rule-2`}>
            {roles.map(([r, t]) => (
              <div key={r} className="grid gap-1 px-6 py-3.5 sm:grid-cols-[160px_1fr] sm:gap-4">
                <dt className="font-semibold text-fg">{r}</dt>
                <dd className="text-[15px] text-body">{t}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaPanel title="See your firm in SIMULYTE." text="We'll set up a project the way you work and walk you through it, from the quotation to the invoice." />
    </>
  );
}