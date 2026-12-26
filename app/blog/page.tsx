import type { Metadata } from "next";
import Link from "next/link";
import { BlogArticleGrid, type BlogCardData } from "@/components/blog/BlogArticleGrid";
import { BlogHubJsonLd } from "@/components/blog/BlogJsonLd";
import {
  BLOG_ARTICLES,
  BLOG_NAME,
  BLOG_PATH,
  blogArticlePath,
  blogArticlesWord,
  blogCategoryId,
  formatBlogDate,
  getBlogCategories,
} from "@/lib/content/blog";
import { canonicalMetadata } from "@/lib/seo";

const TITLE = "Блог Титло: практические гайды по SEO и поисковому продвижению";
const DESCRIPTION =
  "Пошаговые гайды Титло по SEO: сбор семантического ядра, Wordstat, кластеризация, позиции, релевантность текстов, технический аудит и аналитика — с примерами и инструментами.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...canonicalMetadata(BLOG_PATH, { imageAlt: TITLE }),
};

export default function BlogHubPage() {
  const categories = getBlogCategories();
  const cards: BlogCardData[] = BLOG_ARTICLES.map((a) => ({
    slug: a.slug,
    href: blogArticlePath(a.slug),
    title: a.title,
    lead: a.lead,
    category: a.category,
    categoryId: blogCategoryId(a.category),
    publishedAt: a.publishedAt,
    publishedLabel: formatBlogDate(a.publishedAt),
    readingTimeMin: a.readingTimeMin,
    coverImage: a.coverImage,
    coverAlt: a.coverAlt,
  }));

  return (
    <>
      <BlogHubJsonLd />
      <section className="border-b border-slate-200 bg-gradient-to-br from-white via-brand-50/30 to-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
          <nav className="mb-6 text-sm text-slate-500" aria-label="Хлебные крошки">
            <Link href="/" className="hover:text-brand-700">
              Главная
            </Link>
            <span className="mx-2 opacity-60" aria-hidden>
              /
            </span>
            <span aria-current="page" className="text-slate-700">
              {BLOG_NAME}
            </span>
          </nav>
          <span className="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-700">
            Практика SEO
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl lg:text-5xl">
            Блог Титло: практические гайды по SEO
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-600 md:text-xl">
            Пошаговые инструкции для SEO-специалистов и владельцев сайтов: как собрать семантику, проверить позиции,
            оценить текст и найти технические ошибки. С примерами и ссылками на модули Титло и термины{" "}
            <Link href="/slovar/" className="font-medium text-brand-600 hover:text-brand-700 hover:underline">
              SEO-словаря
            </Link>
            .
          </p>
          <dl className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-brand-100 bg-white/80 px-4 py-3">
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Опубликовано</dt>
              <dd className="mt-1 text-lg font-bold text-slate-900">
                {cards.length} {blogArticlesWord(cards.length)}
              </dd>
            </div>
            <div className="rounded-xl border border-brand-100 bg-white/80 px-4 py-3">
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Рубрики</dt>
              <dd className="mt-1 text-lg font-bold text-slate-900">{categories.length}</dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
        <section aria-labelledby="blog-articles">
          <h2 id="blog-articles" className="text-xl font-bold tracking-tight text-slate-900 md:text-2xl">
            Статьи блога
          </h2>
          <div className="mt-6">
            <BlogArticleGrid articles={cards} categories={categories} />
          </div>
        </section>

        <section className="mt-16 overflow-hidden rounded-2xl bg-gradient-to-r from-brand-600 to-brand-700 p-8 text-center text-white shadow-lg md:p-12">
          <h2 className="text-2xl font-bold">Прочитайте гайд — примените на своём сайте</h2>
          <p className="mx-auto mt-3 max-w-lg text-brand-100">
            Модули Титло помогают сразу сделать то, о чём пишут гайды: собрать ядро, сгруппировать запросы, оценить текст и снять позиции.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/podbor-slov-wordstat/" className="rounded-xl bg-white px-6 py-3 font-semibold text-brand-700 hover:bg-brand-50">
              Подбор слов Wordstat
            </Link>
            <Link href="/klasterizator-klyuchevykh-slov/" className="rounded-xl border border-white/40 px-6 py-3 font-semibold hover:bg-white/10">
              Кластеризатор
            </Link>
            <Link href="/analiz-relevantnosti/" className="rounded-xl border border-white/40 px-6 py-3 font-semibold hover:bg-white/10">
              Анализ релевантности
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
