import type { Metadata } from "next";
import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { PageHero } from "@/components/PageHero";
import { industries } from "@/content/industries";

export const metadata: Metadata = {
  title: "Industries",
  description: "Where physics-based structural simulation helps today, and which engineering disciplines are on the roadmap.",
};

const status = {
  supported: ["Supported today", "bg-[#e3f4ea] text-ok"],
  future: ["Partly supported, mostly future", "bg-[#fbf0dc] text-plan"],
} as const;

const workflow = [
  "Build or generate the frame",
  "Assign materials and supports",
  "Apply the load case of interest",
  "Run and inspect results",
  "Compare alternatives and report",
];

export default function IndustriesPage() {
  return (
    <main>
      <PageHero
        title="Industries"
        lead="Where physics-based simulation helps, and what our platform supports today. We only mark a capability available when it exists."
      >
        {industries.map((ind) => (
          <a key={ind.slug} href={`#${ind.slug}`}
            className="inline-flex min-h-10 items-center rounded-full border border-[#33455b] px-4 text-sm font-semibold text-white hover:border-white">
            {ind.name}
          </a>
        ))}
      </PageHero>

      <section className="band">
        <div className="wrap">
          {industries.map((ind, i) => {
            const [tag, cls] = status[ind.status];
            return (
              <article
                key={ind.slug}
                id={ind.slug}
                className={`grid scroll-mt-20 gap-[clamp(20px,4vw,48px)] py-12 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] ${i ? "border-t border-line" : ""}`}
              >
                <div>
                  <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${cls}`}>{tag}</span>
                  <h2 className="mt-3 text-[clamp(30px,4vw,52px)] font-bold">{ind.name}</h2>
                  <p className="mt-3 max-w-[60ch] text-[19px]">{ind.summary}</p>

                  <h3 className="mt-7 text-[21px] font-bold">Engineering challenges</h3>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-mute">
                    {ind.challenges.map((c) => <li key={c}>{c}</li>)}
                  </ul>

                  <h3 className="mt-6 text-[21px] font-bold">Simulation applications</h3>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-mute">
                    {ind.applications.map((a) => <li key={a}>{a}</li>)}
                  </ul>
                </div>

                <div className="self-start rounded-[18px] border border-line bg-white p-[26px]">
                  <h3 className="text-[21px] font-bold">Relevant capabilities</h3>
                  <ul className="mt-3 space-y-2">
                    {ind.capabilities.map((c) => (
                      <li key={c} className="flex items-start gap-2.5">
                        <Check size={18} className="mt-0.5 shrink-0 text-brand" />
                        {c}
                      </li>
                    ))}
                  </ul>

                  <h3 className="mt-6 text-[21px] font-bold">Example workflow</h3>
                  <ol className="mt-2 list-decimal space-y-1 pl-5 text-mute">
                    {workflow.map((w) => <li key={w}>{w}</li>)}
                  </ol>

                  <ButtonLink href="/contact" className="mt-6 w-full whitespace-normal text-center sm:w-auto">
                    Talk to us about {ind.name.toLowerCase()}
                  </ButtonLink>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="band bg-night text-center text-night-ink">
        <div className="wrap max-w-[820px]">
          <h2 className="text-[clamp(30px,4vw,52px)] font-bold">Working in a field we have not listed?</h2>
          <p className="mx-auto mt-3 max-w-[60ch] text-[19px] text-night-mute">
            Tell us about your structures and loads. We will say plainly what the platform can and cannot do for you today.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact" variant="light">Contact our team</ButtonLink>
            <ButtonLink href="/products#roadmap" variant="outlineDark">See the roadmap</ButtonLink>
          </div>
        </div>
      </section>
    </main>
  );
}