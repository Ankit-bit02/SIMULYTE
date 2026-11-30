import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/PageHero";
import { ResourceBrowser } from "@/components/ResourceBrowser";
import { faq } from "@/content/faq";

export const metadata: Metadata = {
  title: "Knowledge center",
  description: "Engineering articles, simulation tutorials, documentation, research notes and release notes.",
};

export default function ResourcesPage() {
  return (
    <main>
      <PageHero title="Knowledge center" lead="Articles, tutorials, documentation, research notes and release notes." />

      <section className="band">
        <div className="wrap">
          <Suspense fallback={<p className="text-mute">Loading resources…</p>}>
            <ResourceBrowser />
          </Suspense>
        </div>
      </section>

      <section id="faq" className="band scroll-mt-20 bg-white">
        <div className="wrap max-w-[860px]">
          <h2 className="text-[clamp(30px,4vw,52px)] font-bold">Frequently asked questions</h2>
          <div className="mt-4">
            {faq.map(([q, a]) => (
              <details key={q} className="group border-b border-line">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-4 text-[17px] font-semibold">
                  {q}
                  <span className="text-xl text-mute transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="pb-4 text-mute">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}