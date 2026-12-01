import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categoryLabels, formatDate, type Article } from "@/content/articles";

export function ArticleCard({ a }: { a: Article }) {
  return (
    <Link
      href={`/resources/${a.slug}`}
      className="group flex flex-col rounded-[14px] border border-rule bg-white p-6 transition-colors hover:border-field hover:bg-subtle"
    >
      <span className="text-[13px] text-soft">
        {categoryLabels[a.category]} · {a.minutes} min
      </span>
      <h3 className="mt-3 text-[19px] font-semibold leading-[1.3]">{a.title}</h3>
      <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-body">{a.summary}</p>
      <span className="mt-6 flex items-center justify-between text-[13px] text-soft">
        {formatDate(a.date)}
        <ArrowRight size={16} className="text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
      </span>
    </Link>
  );
}