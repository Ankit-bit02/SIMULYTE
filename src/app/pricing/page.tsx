import type { Metadata } from "next";
import { Check, Minus } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { CtaPanel } from "@/components/CtaPanel";
import { PageHero } from "@/components/PageHero";
import { PricingPlans } from "@/components/PricingPlans";
import { StatusTag } from "@/components/StatusTag";
import { billingFaq, comparison, type Cell } from "@/content/pricing";
import { altBand, h2, sectionY } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Plans and pricing",
  description: "Plans for students, engineers, consultancies and institutions. Sample pricing for the prototype.",
};

function CellView({ v }: { v: Cell }) {
  if (v === true) return <Check size={17} className="mx-auto text-accent" aria-label="Included" />;
  if (v === false) return <Minus size={17} className="mx-auto text-faint" aria-label="Not included" />;
  if (v === "planned") return <StatusTag status="planned" />;
  return <span className="text-body">{v}</span>;
}

const cols = ["Student", "Professional", "Team", "Enterprise"];

export default function PricingPage() {
  return (
    <>
      <PageHero
        badge="Sample pricing, not final"
        title="Plans for students, engineers and teams."
        lead="Start free while you learn. Move to a paid plan when you analyse real projects."
      />

      {/* Plans */}
      <section className={`shell ${sectionY}`}>
        <PricingPlans />
        <p className="mx-auto mt-8 max-w-[640px] text-center text-[13px] text-soft">
          Prices in Nepalese rupees, excluding VAT. Sample prices for the prototype: no payments are taken and plans are not yet on sale.
        </p>
      </section>

      {/* Comparison */}
      <section className={altBand}>
        <div className={`shell ${sectionY}`}>
          <h2 className={h2}>Compare plans</h2>
          <div className="mt-10 overflow-x-auto rounded-[14px] border border-rule bg-white">
            <table className="w-full min-w-[680px] border-collapse text-[15px]">
              <thead>
                <tr className="text-xs text-soft">
                  <th className="border-b border-rule-2 px-6 py-4 text-left font-medium">Feature</th>
                  {cols.map((h) => (
                    <th
                      key={h}
                      className={`border-b border-rule-2 px-4 py-4 text-center font-medium ${h === "Professional" ? "bg-tint/60 text-fg" : ""}`}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, r) => {
                  const line = r < comparison.length - 1 ? "border-b border-chip" : "";
                  return (
                    <tr key={row.feature}>
                      <td className={`px-6 py-3.5 ${line}`}>{row.feature}</td>
                      {row.values.map((v, i) => (
                        <td key={i} className={`px-4 py-3.5 text-center ${line} ${i === 1 ? "bg-tint/40" : ""}`}>
                          <CellView v={v} />
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[13px] text-soft">Planned features are included in the plan when they ship.</p>
        </div>
      </section>

      {/* Billing FAQ */}
      <section className={`shell ${sectionY}`}>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
          <div>
            <h2 className={h2}>Billing questions</h2>
            <p className="mt-4 text-body">
              Something else?{" "}
              <a href="/contact" className="font-medium text-accent hover:underline">Ask our team</a>.
            </p>
          </div>
          <div className="border-t border-rule">
            {billingFaq.map(([q, a]) => (
              <details key={q} className="group border-b border-rule">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-5 text-[17px] font-medium [&::-webkit-details-marker]:hidden">
                  {q}
                  <span className="grid size-7 shrink-0 place-items-center rounded-full border border-rule text-soft transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="-mt-1 pb-5 pr-12 text-body">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaPanel title="Need a licence for a whole department?" text="We'll shape a plan around your course, firm or institution.">
        <ButtonLink href="/contact" variant="mint">Talk to sales</ButtonLink>
        <ButtonLink href="/contact?tab=demo" variant="onDark">Request a demo</ButtonLink>
      </CtaPanel>
    </>
  );
}