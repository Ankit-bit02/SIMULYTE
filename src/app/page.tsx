import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { HeroWindow } from "@/components/HeroWindow";
import { ResultViewer } from "@/components/ResultViewer";
import { Reveal } from "@/components/Reveal";
import { SeismicChart } from "@/components/SeismicChart";
import { SimCaption } from "@/components/SimCaption";
import { WorkflowSteps } from "@/components/WorkflowSteps";
import { differentiators, researchAreas, technologies } from "@/content/home";
import { industries } from "@/content/industries";
import { articles, categoryLabels, formatDate } from "@/content/articles";

const statusTag = {
  supported: ["Supported today", "bg-[#e3f4ea] text-ok"],
  future: ["Future application", "bg-[#fbf0dc] text-plan"],
} as const;

export default function HomePage() {
  return (
    <main>
      {/* 1. Hero */}
      <section className="band bg-night text-center text-night-ink bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(47,107,255,0.16),transparent_70%)]">
        <div className="wrap">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-night-line bg-[#0f1824] px-3 py-1.5 text-[13px] font-medium">
            <i className="size-2 rounded-full bg-[#22c55e] shadow-[0_0_0_3px_rgba(34,197,94,0.2)]" />
            Finite element solver running live in this page
          </span>
          <h1 className="mx-auto max-w-[15ch] text-[clamp(40px,6.4vw,80px)] font-extrabold">Engineer the future through simulation.</h1>
          <p className="mx-auto mt-5 max-w-[60ch] text-[19px] text-[#a9b8c8]">
            Advanced physics-based simulation technology that helps engineers understand, analyse and predict how structures and
            materials behave in the real world.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/technology" variant="light">Explore our technology</ButtonLink>
            <ButtonLink href="/contact?tab=demo" variant="outlineDark">Request a demo</ButtonLink>
          </div>
          <HeroWindow />
        </div>
      </section>

      {/* 2. Introduction */}
      <section className="band">
        <div className="wrap grid items-center gap-[clamp(28px,5vw,72px)] md:grid-cols-2">
          <Reveal>
            <h2 className="text-[clamp(30px,4vw,52px)] font-bold">Bridging the gap between engineering and reality.</h2>
            <p className="mt-4 max-w-[60ch] text-[19px]">
              We build software that lets engineers test a structure before it exists. Change a column, add a load, shake the
              ground, and see the calculated response in seconds.
            </p>
            <p className="mt-4 text-mute">
              Simulation turns physical questions into numerical ones. A virtual model is cheap to change, so engineers can try many
              options, see where stress concentrates and how far a frame sways, and bring better evidence to real-world decisions.
              Our mission is to make that analysis accessible, transparent and understandable, starting with structural engineering
              in Nepal.
            </p>
            <ButtonLink href="/about" className="mt-6">About the company</ButtonLink>
          </Reveal>
          <figure>
            <ResultViewer className="h-[440px] rounded-[18px]" label="Displacement contour under lateral load"
              scene={{ kind: "building", mode: "disp", deform: 1.4, ghost: true }} yaw={-0.5} pitch={0.28} distance={1.75} />
            <SimCaption kind="intro" className="mt-2.5 text-[13px] text-mute" />
          </figure>
        </div>
      </section>

      {/* 3. Core technology */}
      <section className="band bg-white">
        <div className="wrap">
          <div className="mb-10 text-center">
            <h2 className="text-[clamp(30px,4vw,52px)] font-bold">Engineering intelligence through computational science.</h2>
            <p className="mx-auto mt-3 max-w-[60ch] text-[19px] text-mute">Six technologies work together inside the platform.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {technologies.map(({ title, text, href, icon: Icon }, i) => (
              <Reveal key={title} delay={i * 0.05} className="rounded-[18px] border border-line bg-white p-[26px]">
                <div className="mb-4 grid size-[46px] place-items-center rounded-xl bg-ink text-white"><Icon size={22} /></div>
                <h3 className="text-[21px] font-bold">{title}</h3>
                <p className="mt-2 text-mute">{text}</p>
                <Link href={href} className="mt-4 inline-flex items-center gap-1 font-semibold hover:underline">
                  Learn more <ArrowRight size={16} />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured product */}
      <section className="band">
        <div className="wrap">
          <div className="mb-8 grid items-end gap-6 md:grid-cols-2">
            <h2 className="text-[clamp(30px,4vw,52px)] font-bold">Introducing our Structural Simulation Platform.</h2>
            <p className="text-[19px] text-mute">
              Model a structure, define materials, supports and loads, run a finite element analysis, and inspect stress, strain and
              deformation in 3D.
            </p>
          </div>
          <div className="overflow-hidden rounded-[18px] border border-night-line bg-[#080d15]">
            <div className="flex h-11 items-center gap-3.5 border-b border-night-line bg-[#0a111b] px-3.5 text-[12.5px] text-[#8ea0b3]">
              <span className="flex gap-1.5">{[0, 1, 2].map((i) => <i key={i} className="size-2.5 rounded-full bg-[#26354a]" />)}</span>
              <span className="font-semibold text-white">Results · von Mises stress</span>
              <span className="hidden sm:inline">Steel plate 2.0 × 1.5 m · 3,185 nodes</span>
            </div>
            <ResultViewer className="h-[clamp(320px,42vw,480px)]" label="Plate bending result with von Mises stress on a dense mesh"
              scene={{ kind: "plate", field: "stress" }} yaw={-0.55} pitch={0.62} />
          </div>
          <SimCaption kind="plate" className="mt-2.5 text-[13px] text-mute" />
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              ["Model and configure", "3D structural modelling, material properties and boundary conditions."],
              ["Load and solve", "Gravity, point, member, lateral, wind and ground-motion loads, solved by finite element analysis."],
              ["Inspect and compare", "Stress, strain and deformation views, and side-by-side scenario comparison."],
            ].map(([t, d]) => (
              <div key={t}><h3 className="text-[21px] font-bold">{t}</h3><p className="mt-2 text-mute">{d}</p></div>
            ))}
          </div>
          <ButtonLink href="/products" className="mt-6">Explore the platform</ButtonLink>
        </div>
      </section>

      {/* 5. How it works */}
      <section className="band bg-white">
        <div className="wrap">
          <h2 className="text-[clamp(30px,4vw,52px)] font-bold">From virtual models to engineering insights.</h2>
          <WorkflowSteps />
        </div>
      </section>

      {/* 6. Industry applications */}
      <section className="band">
        <div className="wrap">
          <h2 className="text-[clamp(30px,4vw,52px)] font-bold">Simulation across engineering disciplines.</h2>
          <p className="mt-3 max-w-[60ch] text-[19px] text-mute">
            Building frames are supported today. Other disciplines are directions we are working towards, and each card says which.
          </p>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind) => {
              const [tag, cls] = statusTag[ind.status];
              return (
                <Link key={ind.slug} href={`/industries#${ind.slug}`}
                  className="group flex flex-col rounded-[18px] border border-line bg-white p-[26px] transition-colors hover:border-ink">
                  <span className={`mb-3 self-start rounded-full px-2.5 py-0.5 text-xs font-semibold ${cls}`}>{tag}</span>
                  <h3 className="text-[21px] font-bold group-hover:underline">{ind.cardTitle}</h3>
                  <p className="mt-2 flex-1 text-mute">{ind.summary}</p>
                  <span className="mt-4 inline-flex items-center gap-1 font-semibold">Learn more <ArrowRight size={16} /></span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Visualization gallery */}
      <section className="band bg-night text-night-ink">
        <div className="wrap">
          <div className="mb-10 text-center">
            <h2 className="text-[clamp(30px,4vw,52px)] font-bold">See what engineering simulation reveals.</h2>
            <p className="mx-auto mt-3 max-w-[60ch] text-[19px] text-night-mute">Every image here is rendered from numerical results computed on this page.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { cap: "Structural stress distribution", el: <ResultViewer className="h-full" label="Combined stress on the frame" scene={{ kind: "building", mode: "stress", deform: 0.8 }} yaw={-0.95} pitch={0.3} distance={1.6} legend={false} /> },
              { cap: "Material stress in a bending plate", el: <ResultViewer className="h-full" label="Plate von Mises stress" scene={{ kind: "plate", field: "stress" }} yaw={-0.35} pitch={0.72} distance={2.2} legend={false} /> },
              { cap: "Finite element mesh and nodes", el: <ResultViewer className="h-full" label="Mesh with nodes and supports" scene={{ kind: "building", mode: "mesh", nodes: true, supports: true }} yaw={-0.4} pitch={0.5} distance={1.6} legend={false} /> },
              { cap: "Building deformation, displacement contour", el: <ResultViewer className="h-full" label="Building deformation" scene={{ kind: "building", mode: "disp", deform: 1.4, ghost: true }} yaw={-0.62} pitch={0.22} distance={1.7} legend={false} /> },
              { cap: "Seismic response, T = 0.9 s, 5% damping", el: <SeismicChart /> },
              { cap: "Model comparison on one stress scale", el: <ResultViewer className="h-full" label="Two column sizes compared" scene={{ kind: "compare" }} legend={false} /> },
            ].map((g) => (
              <figure key={g.cap}>
                <div className="h-[280px] overflow-hidden rounded-[18px] border border-night-line">{g.el}</div>
                <figcaption className="mt-2.5 text-[13px] text-night-mute">{g.cap}</figcaption>
              </figure>
            ))}
          </div>
          <SimCaption kind="compare" className="mt-4 text-center text-[13px] text-night-mute" />
        </div>
      </section>

      {/* 8. Why choose us */}
      <section className="band bg-white">
        <div className="wrap">
          <h2 className="mb-10 text-center text-[clamp(30px,4vw,52px)] font-bold">Built around engineering. Powered by computation.</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {differentiators.map((d, i) => (
              <Reveal key={d.title} delay={i * 0.05} className="rounded-[18px] border border-line bg-white p-[26px]">
                <h3 className="text-[21px] font-bold">{d.title}</h3>
                <p className="mt-2 text-mute">{d.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Research */}
      <section className="band">
        <div className="wrap grid items-center gap-[clamp(28px,5vw,72px)] md:grid-cols-2">
          <div>
            <h2 className="text-[clamp(30px,4vw,52px)] font-bold">Advancing the future of engineering simulation.</h2>
            <p className="mt-4 max-w-[60ch] text-[19px] text-mute">
              Research and development sits at the centre of the company. We publish our methods and the checks we run against known solutions.
            </p>
            <ButtonLink href="/technology#rnd" className="mt-6">Research and innovation</ButtonLink>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {researchAreas.map((r) => (
              <div key={r} className="rounded-[18px] border border-line bg-white p-5 font-semibold">{r}</div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Resources */}
      <section className="band bg-white">
        <div className="wrap">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-[clamp(30px,4vw,52px)] font-bold">Resources and insights.</h2>
            <ButtonLink href="/resources" variant="secondary">All resources</ButtonLink>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {articles.slice(0, 3).map((a) => (
              <Link key={a.slug} href={`/resources/${a.slug}`}
                className="group flex flex-col rounded-[18px] border border-line bg-white p-[26px] hover:border-ink">
                <span className="mb-2 text-[13px] text-mute">{categoryLabels[a.category]} · {formatDate(a.date)} · {a.minutes} min read</span>
                <h3 className="text-[21px] font-bold group-hover:underline">{a.title}</h3>
                <p className="mt-2 flex-1 text-mute">{a.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1 font-semibold">Read <ArrowRight size={16} /></span>
              </Link>
            ))}
          </div>
          <p className="mt-4 text-[13px] text-mute">Articles are demonstration content written for this prototype.</p>
        </div>
      </section>

      {/* 11. Final CTA */}
      <section className="band bg-night text-center text-night-ink bg-[radial-gradient(ellipse_60%_70%_at_50%_100%,rgba(47,107,255,0.22),transparent_70%)]">
        <div className="wrap max-w-[860px]">
          <h2 className="text-[clamp(30px,4vw,52px)] font-bold">Let&apos;s build a more predictable engineering future.</h2>
          <p className="mx-auto mt-3 max-w-[60ch] text-[19px] text-night-mute">
            Discover how computational simulation can transform your engineering workflows.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact?tab=demo" variant="light">Request a demo</ButtonLink>
            <ButtonLink href="/contact" variant="outlineDark">Contact our team</ButtonLink>
          </div>
        </div>
      </section>
    </main>
  );
}