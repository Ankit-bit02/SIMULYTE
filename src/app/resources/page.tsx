import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/PageHero";
import { ResourceBrowser } from "@/components/ResourceBrowser";
import { faq } from "@/content/faq";
import { altBand, h2, sectionY } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Knowledge center",
  description: "Tutorials, articles, documentation and release notes for SIMULYTE: NBC 105 seismic design, IS code design, drift, joints, reports and drawings.",
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero title="Knowledge center" lead="How to design with SIMULYTE, and the engineering behind it: tutorials, articles, documentation and release notes." />

      <section className={`shell ${sectionY}`}>
        <Suspense fallback={<p className="text-soft">Loading resources…</p>}>
          <ResourceBrowser />
        </Suspense>
      </section>

      <section id="faq" className={`scroll-mt-20 ${altBand}`}>
        <div className={`shell grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16 ${sectionY}`}>
          <div>
            <h2 className={h2}>Frequently asked questions</h2>
            <p className="mt-4 text-body">
              Still unsure?{" "}
              <a href="/contact" className="font-medium text-accent hover:underline">Ask our team</a>.
            </p>
          </div>
          <div className="border-t border-rule">
            {faq.map(([q, a]) => (
              <details key={q} className="group border-b border-rule">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-5 text-[17px] font-medium [&::-webkit-details-marker]:hidden">
                  {q}
                  <span className="grid size-7 shrink-0 place-items-center rounded-full border border-rule bg-white text-soft transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="-mt-1 pb-5 pr-12 text-body">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}