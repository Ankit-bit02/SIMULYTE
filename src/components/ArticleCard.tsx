import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categoryLabels, formatDate, type Article } from "@/content/articles";

export function ArticleCard({ a }: { a: Article }) {
  return (
    <Link href={`/resources/${a.slug}`}
      className="group flex flex-col rounded-[18px] border border-line bg-white p-[26px] transition-colors hover:border-ink">
      <span className="mb-2 text-[13px] text-mute">
        {categoryLabels[a.category]} · {formatDate(a.date)} · {a.minutes} min read
      </span>
      <h3 className="text-[21px] font-bold group-hover:underline">{a.title}</h3>
      <p className="mt-2 flex-1 text-mute">{a.summary}</p>
      <span className="mt-4 inline-flex items-center gap-1 font-semibold">Read <ArrowRight size={16} /></span>
    </Link>
  );
}