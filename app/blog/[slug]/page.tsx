import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogBlocks } from "@/components/blog/BlogBlocks";
import { BlogArticleJsonLd } from "@/components/blog/BlogJsonLd";
import { GlossaryFaq } from "@/components/glossary/GlossaryFaq";
import { GlossaryTocMobile, GlossaryTocSidebar } from "@/components/glossary/GlossaryToc";
import { RichText } from "@/components/glossary/RichText";
import {
  BLOG_ARTICLES,
  BLOG_NAME,
  BLOG_PATH,
  blogArticlePath,
  blogCategoryId,
  formatBlogDate,
  getBlogArticleBySlug,
  getBlogRelatedArticles,
  getBlogRelatedModules,
  getBlogRelatedTerms,
} from "@/lib/content/blog";
import { canonicalMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);
  if (!article) return {};
  const canonical = canonicalMetadata(blogArticlePath(article.slug), { imageAlt: article.h1 });
  const coverUrl = `https://titlo.ru${article.coverImage}`;
  const coverImages = [{ url: coverUrl, width: 1280, height: 720, alt: article.coverAlt }];
  return {
    title: article.seoTitle,
    description: article.seoDescription,
    ...canonical,
    openGraph: {
      ...canonical.openGraph,
      type: "article",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      images: coverImages,
    },
    twitter: {
      card: "summary_large_image",
      images: coverImages,
    },
  };
}

const sectionCard = "scroll-mt-24 rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm md:p-10";
const h2Class = "min-w-0 text-xl font-bold tracking-tight text-slate-900 md:text-2xl";

/** H2 с номером раздела (номер — соседний элемент, внутри <h2> только текст заголовка). */
function SectionHeading({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <span
        aria-hidden
        data-num={n}
        className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-sm font-bold tabular-nums text-brand-700 ring-1 ring-brand-200 before:content-[attr(data-num)] md:mt-1"
      />
      <h2 className={h2Class}>{children}</h2>{" "}
    </div>
  );
}

const linkCard =
  "flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-brand-200 hover:text-brand-700";

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);
  if (!article) notFound();

  const modules = getBlogRelatedModules(article);
  const terms = getBlogRelatedTerms(article);
  const related = getBlogRelatedArticles(article);

  const toc = [
    ...article.sections.map((s) => ({ id: s.id, label: s.tocLabel ?? s.title })),
    ...(modules.length ? [{ id: "servisy", label: "Сервисы" }] : []),
    ...(terms.length ? [{ id: "terminy", label: "Термины словаря" }] : []),
    ...(related.length ? [{ id: "chitayte-takzhe", label: "Читайте также" }] : []),
    ...(article.faq.length ? [{ id: "faq", label: "Частые вопросы" }] : []),
  ];
  const num = (id: string) => toc.findIndex((t) => t.id === id) + 1;

  return (
    <>
      <BlogArticleJsonLd article={article} />
      <div className="border-b border-slate-200 bg-gradient-to-br from-white via-brand-50/30 to-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-6 md:py-8">
          <nav className="text-sm text-slate-500" aria-label="Хлебные крошки">
            <ol className="flex flex-wrap items-center gap-x-2">
              <li>
                <Link href="/" className="inline-flex min-h-11 items-center hover:text-brand-700">
                  Главная
                </Link>
              </li>
              <li className="flex items-center gap-2 before:content-['/']">
                <Link href={BLOG_PATH} className="inline-flex min-h-11 items-center hover:text-brand-700">
                  {BLOG_NAME}
                </Link>
              </li>
              <li className="flex min-h-11 items-center gap-2 text-slate-700 before:text-slate-500 before:content-['/']" aria-current="page">
                {article.title}
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-8 md:py-12">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_16.5rem]">
          {/* data-glossary-term: по нему боковое оглавление считает прогресс чтения (GlossaryToc). */}
          <div role="article" className="min-w-0" data-glossary-term={article.slug} data-blog-article={article.slug}>
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={`${BLOG_PATH}#${blogCategoryId(article.category)}`}
                className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-700 hover:bg-brand-100"
              >
                {article.category}
              </Link>
            </div>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">{article.h1}</h1>
            <p className="mt-3 text-sm text-slate-500">
              Опубликовано <time dateTime={article.publishedAt}>{formatBlogDate(article.publishedAt)}</time>
              {article.updatedAt !== article.publishedAt ? (
                <>
                  <span className="mx-2 opacity-60" aria-hidden>
                    ·
                  </span>
                  Обновлено <time dateTime={article.updatedAt}>{formatBlogDate(article.updatedAt)}</time>
                </>
              ) : null}
              <span className="mx-2 opacity-60" aria-hidden>
                ·
              </span>
              Время чтения: {article.readingTimeMin} мин
            </p>

            <div className="relative mt-6 overflow-hidden rounded-2xl border border-brand-200 bg-gradient-to-br from-brand-50 to-white p-6 shadow-sm md:p-8">
              <span className="absolute inset-y-0 left-0 w-1.5 bg-brand-600" aria-hidden />
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">О чём гайд</p>{" "}
              <p className="mt-3 max-w-[70ch] text-[1.05rem] leading-relaxed text-slate-800 md:text-lg">
                <RichText text={article.lead} />
              </p>
            </div>

            <figure className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-sm">
              <Image
                src={article.coverImage}
                alt={article.coverAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 840px"
                className="object-cover"
              />
            </figure>

            <div className="mt-6">
              <GlossaryTocMobile items={toc} />
            </div>

            {article.sections.map((s, i) => (
              <section key={s.id} id={s.id} className={`${i === 0 ? "mt-10" : "mt-8"} ${sectionCard}`}>
                <SectionHeading n={num(s.id)}>{s.title}</SectionHeading>
                {s.blocks?.length ? (
                  <div className="mt-6">
                    <BlogBlocks blocks={s.blocks} />
                  </div>
                ) : null}
                {s.subsections?.map((sub) => (
                  <div key={sub.title} className="mt-6 border-t border-slate-100 pt-6 first:border-t-0 first:pt-0">
                    <h3 className="text-lg font-semibold text-slate-900">{sub.title}</h3>
                    <div className="mt-3">
                      <BlogBlocks blocks={sub.blocks} />
                    </div>
                  </div>
                ))}
              </section>
            ))}

            {article.takeaways?.length ? (
              <section aria-labelledby="glavnoe" className="mt-8 rounded-2xl border border-brand-200 bg-brand-600 p-6 text-white shadow-sm md:p-8">
                <h2 id="glavnoe" className="text-lg font-bold md:text-xl">
                  Главное
                </h2>{" "}
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {article.takeaways.map((t) => (
                    <li key={t} className="flex gap-3 rounded-xl bg-white/10 p-4 leading-relaxed text-brand-50">
                      <svg viewBox="0 0 16 16" className="mt-1 h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <path d="M3.5 8.5l3 3 6-7" />
                      </svg>
                      <span>
                        <RichText text={t} />
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {modules.length ? (
              <section id="servisy" className={`mt-8 ${sectionCard}`}>
                <SectionHeading n={num("servisy")}>Инструменты Титло по теме гайда</SectionHeading>
                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  {modules.map((m) => (
                    <Link
                      key={m.slug}
                      href={m.href}
                      className="group flex flex-col rounded-2xl border border-slate-200/80 bg-slate-50 p-5 transition hover:border-brand-200 hover:bg-white hover:shadow-md"
                    >
                      <span className="text-xs font-semibold uppercase tracking-wide text-brand-700">Сервис</span>{" "}
                      <span className="mt-2 text-lg font-semibold text-slate-900 group-hover:text-brand-700">{m.title}</span>{" "}
                      {m.text ? <span className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{m.text}</span> : null}{" "}
                      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
                        Открыть <span aria-hidden className="after:content-['→']" />
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            ) : null}

            {terms.length ? (
              <section id="terminy" className="mt-8 scroll-mt-24">
                <SectionHeading n={num("terminy")}>Термины словаря по теме</SectionHeading>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {terms.map((t) => (
                    <li key={t.slug}>
                      <Link href={t.href} className={linkCard}>
                        {t.title}
                        <span className="text-brand-600 after:content-['→']" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {related.length ? (
              <section id="chitayte-takzhe" className="mt-8 scroll-mt-24">
                <SectionHeading n={num("chitayte-takzhe")}>Читайте также</SectionHeading>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {related.map((a) => (
                    <li key={a.slug}>
                      <Link href={a.href} className={linkCard}>
                        {a.title}
                        <span className="text-brand-600 after:content-['→']" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {article.faq.length ? (
              <section id="faq" className="mt-10 scroll-mt-24">
                <SectionHeading n={num("faq")}>Частые вопросы</SectionHeading>
                <div className="mt-6">
                  <GlossaryFaq items={article.faq} />
                </div>
              </section>
            ) : null}

            <section className="mt-10 overflow-hidden rounded-2xl bg-gradient-to-r from-brand-600 to-brand-700 p-8 text-center text-white shadow-lg md:p-10">
              <h2 className="text-2xl font-bold">Примените гайд на своём сайте</h2>
              <p className="mx-auto mt-3 max-w-lg text-brand-100">
                Соберите семантику, сгруппируйте запросы и проверьте тексты в модулях Титло.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link
                  href={modules[0]?.href ?? "/services/"}
                  className="rounded-xl bg-white px-6 py-3 font-semibold text-brand-700 hover:bg-brand-50"
                >
                  {modules[0]?.title ?? "Все модули"}
                </Link>
                <Link href="/tarify/" className="rounded-xl border border-white/40 px-6 py-3 font-semibold hover:bg-white/10">
                  Тарифы
                </Link>
              </div>
            </section>
          </div>

          <div className="hidden lg:sticky lg:top-24 lg:block">
            <GlossaryTocSidebar items={toc} />
            <Link href={BLOG_PATH} className="mt-4 block text-sm font-semibold text-brand-600 hover:text-brand-700">
              <span aria-hidden className="before:content-['←']" /> Все статьи блога
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
