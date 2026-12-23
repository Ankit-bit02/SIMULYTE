import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, Minus } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { CtaPanel } from "@/components/CtaPanel";
import { PageHero } from "@/components/PageHero";
import { PricingPlans } from "@/components/PricingPlans";
import { billingFaq, comparison, institutions, type Cell } from "@/content/pricing";
import { altBand, card, h2, sectionLead, sectionY } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Plans and pricing",
  description: "SIMULYTE plans for students, engineers and firms in Nepalese rupees, and accounts for engineering colleges and municipalities.",
};

function CellView({ v }: { v: Cell }) {
  if (v === true) return <Check size={17} className="mx-auto text-accent" aria-label="Included" />;
  if (v === false) return <Minus size={17} className="mx-auto text-faint" aria-label="Not included" />;
  return <span className="text-body">{v}</span>;
}

const cols = ["Student", "Professional", "Team", "Enterprise"];

export default function PricingPage() {
  return (
    <>
      <PageHero
        badge="Launch pricing"
        title="Plans for students, engineers and firms."
        lead="Start free while you learn. Move to a paid plan when you hand over real projects and run them in SIMULYTE. Colleges start with a free trial; municipalities pay nothing."
      />

      {/* Plans */}
      <section className={`shell ${sectionY}`}>
        <PricingPlans />
        <p className="mx-auto mt-8 max-w-[640px] text-center text-[13px] text-soft">
          Prices in Nepalese rupees, excluding VAT. Plans open with the public launch; contact us for early access.
        </p>
      </section>

      {/* Colleges and municipalities */}
      <section className="shell pb-20 md:pb-28">
        <h2 className={h2}>Colleges and municipalities</h2>
        <p className={sectionLead}>Their own account types, with the tools for teaching and for permit review.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {institutions.map((x) => (
            <Link
              key={x.name}
              href={x.href}
              className={`${card} group flex flex-col p-7 transition-all duration-300 hover:-translate-y-1 hover:border-navy/20 hover:shadow-[0_20px_40px_-24px_rgba(1,59,112,.45)]`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <h3 className="text-xl font-semibold text-fg">{x.name}</h3>
                  <p className="mt-1 text-[15px] text-body">{x.audience}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-semibold text-navy">{x.price}</p>
                  <p className="text-[13px] text-soft">{x.note}</p>
                </div>
              </div>
              <ul className="mt-6 flex-1 space-y-2.5 border-t border-rule pt-5 text-[15px]">
                {x.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check size={16} className="mt-1 shrink-0 text-accent" />
                    {f}
                  </li>
                ))}
              </ul>
              <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-navy">
                See how it works <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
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

      <CtaPanel title="Need a licence for a whole firm or college?" text="We'll shape a plan around your firm, department or institution.">
        <ButtonLink href="/contact" variant="mint">Talk to sales</ButtonLink>
        <ButtonLink href="/contact?tab=demo" variant="onDark">Request a demo</ButtonLink>
      </CtaPanel>
    </>
  );
}