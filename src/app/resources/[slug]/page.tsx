import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import { ArticleCard } from "@/components/ArticleCard";
import { CaseStudyBody } from "@/components/CaseStudyBody";
import { CtaPanel } from "@/components/CtaPanel";
import { articles, categoryLabels, formatDate } from "@/content/articles";
import { altBand, h2, sectionY } from "@/lib/ui";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  return a ? { title: a.title, description: a.summary } : { title: "Article not found" };
}

export default function ArticlePage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <div className="shell max-w-[720px] py-24 text-soft">Loading article…</div>
      }
    >
      <ArticleContent params={params} />
    </Suspense>
  );
}

async function ArticleContent({ params }: Props) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();

  const related = articles
    .filter((x) => x.slug !== a.slug)
    .sort((x, y) => Number(y.category === a.category) - Number(x.category === a.category))
    .slice(0, 3);

  return (
    <>
      <article className="mx-auto max-w-[720px] px-6 pb-24 pt-14 md:px-8 md:pt-16">
        <Link
          href="/resources"
          className="inline-flex items-center gap-1.5 text-sm text-soft transition-colors hover:text-fg"
        >
          <ArrowLeft size={15} /> Knowledge center
        </Link>

        <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-soft">
          <span className="rounded-full bg-chip px-2.5 py-0.5 font-medium text-fg">{categoryLabels[a.category]}</span>
          <span>{formatDate(a.date)}</span>
          <span>·</span>
          <span>{a.minutes} min read</span>
        </div>

        <h1 className="mt-5 text-[32px] font-semibold leading-[1.12] tracking-[-0.03em] md:text-[42px]">{a.title}</h1>
        <p className="mt-5 text-lg text-body">{a.summary}</p>

        <div className="mt-10 border-t border-rule pt-4 text-[17px] leading-[1.75] text-[#2B303B]">
          {a.live ? <CaseStudyBody /> : a.body.map((p) => <p key={p} className="mt-5">{p}</p>)}
        </div>

        <p className="mt-12 rounded-lg bg-subtle px-4 py-3 text-[13px] text-soft">
          Demonstration content written for this prototype.
        </p>
      </article>

      <section className={altBand}>
        <div className={`shell ${sectionY}`}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className={h2}>Related resources</h2>
            <Link href="/resources" className="font-medium text-accent hover:underline">All resources →</Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => <ArticleCard key={r.slug} a={r} />)}
          </div>
        </div>
      </section>

      <CtaPanel />
    </>
  );
}