"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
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
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-6">
        <div className="flex flex-wrap gap-1" role="group" aria-label="Filter by category">
          {chips.map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={category === id}
              onClick={() => choose(id)}
              className={`min-h-9 rounded-lg px-3.5 text-sm transition-colors ${
                category === id ? "bg-chip font-medium text-fg" : "text-soft hover:text-fg"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <label className="relative w-full sm:w-72">
          <span className="sr-only">Search resources</span>
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-faint" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
            placeholder="Search"
            className="w-full rounded-lg border border-field bg-white py-2 pl-9 pr-3 text-[15px] outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20"
          />
        </label>
      </div>

      <p className="mt-6 text-[13px] text-soft">
        {list.length} {list.length === 1 ? "resource" : "resources"}
      </p>

      {list.length ? (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((a) => <ArticleCard key={a.slug} a={a} />)}
        </div>
      ) : (
        <p className="mt-4 rounded-[14px] border border-dashed border-rule px-6 py-12 text-center text-body">
          Nothing matches that search. Try another word or choose All.
        </p>
      )}
      <p className="mt-8 text-[13px] text-soft">All articles here are demonstration content written for this prototype.</p>
    </>
  );
}