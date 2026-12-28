"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export type BlogCardData = {
  slug: string;
  href: string;
  title: string;
  lead: string;
  category: string;
  categoryId: string;
  publishedAt: string;
  publishedLabel: string;
  readingTimeMin: number;
  coverImage: string;
  coverAlt: string;
};

export type BlogFilterCategory = { id: string; label: string; count: number };

/** Сетка карточек статей с фильтром по рубрикам (без перезагрузки страницы). */
export function BlogArticleGrid({ articles, categories }: { articles: BlogCardData[]; categories: BlogFilterCategory[] }) {
  const [active, setActive] = useState<string>("all");
  const shown = active === "all" ? articles : articles.filter((a) => a.categoryId === active);

  if (!articles.length) {
    return (
      <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-600">
        Первые гайды блога готовятся к публикации.
      </div>
    );
  }

  const chip = (on: boolean) =>
    `inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
      on
        ? "border-brand-300 bg-brand-50 text-brand-700"
        : "border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
    }`;

  return (
    <>
      {categories.length > 0 ? (
        <nav aria-label="Рубрики блога">
          <ul className="flex flex-wrap gap-2">
            <li>
              <button type="button" onClick={() => setActive("all")} aria-pressed={active === "all"} className={chip(active === "all")}>
                Все статьи <span className="text-xs text-slate-500">{articles.length}</span>
              </button>
            </li>
            {categories.map((c) => (
              <li key={c.id}>
                <button type="button" onClick={() => setActive(c.id)} aria-pressed={active === c.id} className={chip(active === c.id)}>
                  {c.label} <span className="text-xs text-slate-500">{c.count}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((a, index) => (
          <article
            key={a.slug}
            className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lg"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
              <Image
                src={a.coverImage}
                alt={a.coverAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition duration-300 group-hover:scale-[1.03]"
                priority={index < 3}
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
            <div className="flex items-start justify-between gap-3">
              <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-brand-700">
                {a.category}
              </span>
              <span className="shrink-0 text-xs text-slate-500">{a.readingTimeMin} мин</span>
            </div>
            <h3 className="mt-4 text-lg font-semibold text-slate-900 group-hover:text-brand-700">
              <Link href={a.href} className="after:absolute after:inset-0">
                {a.title}
              </Link>
            </h3>
            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">{a.lead}</p>
            <div className="mt-auto flex items-center justify-between gap-3 pt-5">
              <time dateTime={a.publishedAt} className="text-xs text-slate-500">
                {a.publishedLabel}
              </time>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
                Читать гайд <span aria-hidden>→</span>
              </span>
            </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
