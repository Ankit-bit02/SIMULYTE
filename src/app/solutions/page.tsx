import type { Metadata } from "next";
import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { PageHero } from "@/components/PageHero";
import { ResultViewer } from "@/components/ResultViewer";
import { SeismicChart } from "@/components/SeismicChart";
import { solutions } from "@/content/solutions";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Structural, seismic and material analysis, design comparison, and research and education with physics-based simulation.",
};

export default function SolutionsPage() {
  return (
    <main>
      <PageHero title="Solutions" lead="How computational simulation answers specific engineering questions.">
        {solutions.map((s) => (
          <a key={s.id} href={`#${s.id}`}
            className="inline-flex min-h-10 items-center rounded-full border border-[#33455b] px-4 text-sm font-semibold text-white hover:border-white">
            {s.title}
          </a>
        ))}
      </PageHero>

      {solutions.map((s, i) => (
        <section key={s.id} id={s.id} className={`band scroll-mt-20 ${i % 2 ? "bg-white" : ""}`}>
          <div className="wrap grid items-center gap-[clamp(28px,5vw,72px)] md:grid-cols-2">
            <div className={i % 2 ? "md:order-2" : ""}>
              <h2 className="text-[clamp(30px,4vw,52px)] font-bold">{s.title}</h2>
              <p className="mt-4 max-w-[60ch] text-[19px]">{s.lead}</p>
              <p className="mt-3 text-mute">{s.text}</p>
              <ul className="mt-5 space-y-2">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-2.5">
                    <Check size={18} className="mt-0.5 shrink-0 text-brand" />
                    {p}
                  </li>
                ))}
              </ul>
              <ButtonLink href="/contact?tab=demo" className="mt-7">Request a demo</ButtonLink>
            </div>

            <figure className={i % 2 ? "md:order-1" : ""}>
              <div className="h-[400px] overflow-hidden rounded-[18px] border border-night-line">
                {s.visual.type === "seismic" ? (
                  <SeismicChart />
                ) : (
                  <ResultViewer className="h-full" label={s.visual.label} scene={s.visual.scene} />
                )}
              </div>
              {s.visual.type === "seismic" && (
                <figcaption className="mt-2.5 text-[13px] text-mute">
                  Single oscillator, T = 0.9 s, 5% damping, under an illustrative ground motion with 0.25 g peak. Solved by Newmark integration.
                </figcaption>
              )}
            </figure>
          </div>
        </section>
      ))}

      <section className="band bg-night text-center text-night-ink">
        <div className="wrap max-w-[820px]">
          <h2 className="text-[clamp(30px,4vw,52px)] font-bold">Have a specific engineering question?</h2>
          <p className="mx-auto mt-3 max-w-[60ch] text-[19px] text-night-mute">Tell us what you need to analyse and we will show you how the platform handles it.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact?tab=demo" variant="light">Request a demo</ButtonLink>
            <ButtonLink href="/contact" variant="outlineDark">Contact our team</ButtonLink>
          </div>
        </div>
      </section>
    </main>
  );
}