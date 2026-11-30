import type { Metadata } from "next";
import { Check, Minus } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { PageHero } from "@/components/PageHero";
import { PricingPlans } from "@/components/PricingPlans";
import { StatusTag } from "@/components/StatusTag";
import { billingFaq, comparison, type Cell } from "@/content/pricing";

export const metadata: Metadata = {
  title: "Plans and pricing",
  description: "Plans for students, engineers, consultancies and institutions. Sample pricing for the prototype.",
};

function CellView({ v }: { v: Cell }) {
  if (v === true) return <Check size={18} className="mx-auto text-brand" aria-label="Included" />;
  if (v === false) return <Minus size={18} className="mx-auto text-[#b8b8b0]" aria-label="Not included" />;
  if (v === "planned") return <StatusTag status="planned" />;
  return <>{v}</>;
}

export default function PricingPage() {
  return (
    <main>
      <PageHero
        badge="Sample pricing, not final"
        title="Plans for students, engineers and teams."
        lead="Start free while you learn. Move to a paid plan when you analyse real projects."
      />

      <section className="band">
        <div className="wrap">
          <PricingPlans />
          <p className="mt-5 text-center text-[13px] text-mute">
            Prices in Nepalese rupees, excluding VAT. These are sample prices for the prototype: no payments are taken and plans are not yet on sale.
          </p>
        </div>
      </section>

      <section className="band bg-white">
        <div className="wrap">
          <h2 className="text-[clamp(30px,4vw,52px)] font-bold">Compare plans</h2>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-[15px]">
              <thead>
                <tr>
                  {["Feature", "Student", "Professional", "Team", "Enterprise"].map((h, i) => (
                    <th key={h} className={`border-b border-line px-2 py-3 text-sm font-semibold text-mute ${i ? "text-center" : "text-left"}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.feature}>
                    <td className="border-b border-line px-2 py-3">{row.feature}</td>
                    {row.values.map((v, i) => (
                      <td key={i} className="border-b border-line px-2 py-3 text-center"><CellView v={v} /></td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[13px] text-mute">Planned features arrive in later releases and are included in the plan when they ship.</p>
        </div>
      </section>

      <section className="band">
        <div className="wrap max-w-[860px]">
          <h2 className="text-[clamp(30px,4vw,52px)] font-bold">Billing questions</h2>
          <div className="mt-4">
            {billingFaq.map(([q, a]) => (
              <details key={q} className="group border-b border-line">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between py-4 text-[17px] font-semibold">
                  {q}
                  <span className="text-xl text-mute transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="pb-4 text-mute">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="band bg-night text-center text-night-ink">
        <div className="wrap max-w-[820px]">
          <h2 className="text-[clamp(30px,4vw,52px)] font-bold">Need a licence for a whole department?</h2>
          <p className="mx-auto mt-3 max-w-[60ch] text-[19px] text-night-mute">We will shape a plan around your course, firm or institution.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact" variant="light">Talk to sales</ButtonLink>
            <ButtonLink href="/contact?tab=demo" variant="outlineDark">Request a demo</ButtonLink>
          </div>
        </div>
      </section>
    </main>
  );
}