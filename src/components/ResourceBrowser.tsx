"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { articles, categoryLabels, type ArticleCategory } from "@/content/articles";
import { ArticleCard } from "./ArticleCard";

type Filter = "all" | ArticleCategory;
const isCategory = (v: string | null): v is ArticleCategory => !!v && v in categoryLabels;

export function ResourceBrowser() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const fromUrl = params.get("category");
  const category: Filter = isCategory(fromUrl) ? fromUrl : "all";
  const [query, setQuery] = useState("");

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter(
      (a) =>
        (category === "all" || a.category === category) &&
        (!q || `${a.title} ${a.summary} ${categoryLabels[a.category]}`.toLowerCase().includes(q)),
    );
  }, [category, query]);

  function choose(c: Filter) {
    router.replace(c === "all" ? pathname : `${pathname}?category=${c}`, { scroll: false });
  }

  const chips: [Filter, string][] = [["all", "All"], ...(Object.entries(categoryLabels) as [ArticleCategory, string][])];

  return (
    <>
      <label className="grid max-w-[520px] gap-1.5 text-[15px] font-medium">
        Search resources
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} autoComplete="off"
          placeholder="Stiffness matrix, modal, seismic…"
          className="w-full rounded-xl border border-line bg-white px-3.5 py-3 text-base" />
      </label>

      <div className="my-7 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {chips.map(([id, label]) => (
          <button key={id} type="button" aria-pressed={category === id} onClick={() => choose(id)}
            className={`min-h-10 rounded-full border px-4 text-sm font-medium transition-colors ${
              category === id ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink"
            }`}>
            {label}
          </button>
        ))}
      </div>

      {list.length ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((a) => <ArticleCard key={a.slug} a={a} />)}
        </div>
      ) : (
        <p className="text-mute">No resources match that search. Try another word or choose All.</p>
      )}
      <p className="mt-5 text-[13px] text-mute">All articles here are demonstration content written for this prototype.</p>
    </>
  );
}