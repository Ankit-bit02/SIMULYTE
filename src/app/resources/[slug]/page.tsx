import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ArticleCard } from "@/components/ArticleCard";
import { CaseStudyBody } from "@/components/CaseStudyBody";
import { articles, categoryLabels, formatDate } from "@/content/articles";
import { Suspense } from "react";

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
    <main>
      <Suspense fallback={<div className="band"><div className="wrap max-w-[780px] text-mute">Loading article…</div></div>}>
        <ArticleContent params={params} />
      </Suspense>
    </main>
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
      <article className="band">
        <div className="wrap max-w-[780px]">
          <Link href="/resources" className="inline-flex items-center gap-1.5 font-semibold hover:underline">
            <ArrowLeft size={16} /> Knowledge center
          </Link>
          <p className="mt-6 text-[13px] text-mute">
            {categoryLabels[a.category]} · {formatDate(a.date)} · {a.minutes} min read
          </p>
          <h1 className="mt-2 text-[clamp(34px,4.6vw,56px)] font-extrabold">{a.title}</h1>
          <p className="mt-4 text-[19px] text-mute">{a.summary}</p>
          <div className="mt-6">
            {a.live ? <CaseStudyBody /> : a.body.map((p) => <p key={p} className="mt-4 text-[17px] leading-relaxed">{p}</p>)}
          </div>
          <p className="mt-8 text-[13px] text-mute">Demonstration content written for this prototype.</p>
        </div>
      </article>

      <section className="band bg-white">
        <div className="wrap">
          <h2 className="text-[clamp(30px,4vw,52px)] font-bold">Related resources</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => <ArticleCard key={r.slug} a={r} />)}
          </div>
        </div>
      </section>
    </>
  );
}