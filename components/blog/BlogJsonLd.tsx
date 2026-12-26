import { JsonLd } from "@/components/seo/JsonLd";
import { BLOG_ARTICLES, BLOG_NAME, BLOG_PATH, blogArticlePath, type BlogArticle } from "@/lib/content/blog";
import { SITE } from "@/lib/site";

const base = () => SITE.siteUrl.replace(/\/$/, "");

function crumbs(items: { name: string; url: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: it.url })),
  };
}

const HUB_TITLE = "Блог Титло: практические гайды по SEO и поисковому продвижению";
const HUB_DESCRIPTION =
  "Пошаговые гайды Титло по SEO: сбор семантического ядра, Wordstat, кластеризация, позиции, релевантность текстов, технический аудит и аналитика — с примерами и инструментами.";

export function BlogHubJsonLd() {
  const hub = `${base()}${BLOG_PATH}`;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "CollectionPage",
            "@id": `${hub}#webpage`,
            url: hub,
            name: HUB_TITLE,
            description: HUB_DESCRIPTION,
            inLanguage: "ru-RU",
            isPartOf: { "@id": `${base()}/#website` },
            publisher: { "@id": `${base()}/#organization` },
            breadcrumb: { "@id": `${hub}#breadcrumb` },
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: BLOG_ARTICLES.length,
              itemListElement: BLOG_ARTICLES.map((a, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: a.title,
                url: `${base()}${blogArticlePath(a.slug)}`,
              })),
            },
          },
          { ...crumbs([{ name: "Главная", url: `${base()}/` }, { name: BLOG_NAME, url: hub }]), "@id": `${hub}#breadcrumb` },
        ],
      }}
    />
  );
}

export function BlogArticleJsonLd({ article }: { article: BlogArticle }) {
  const url = `${base()}${blogArticlePath(article.slug)}`;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Article",
            "@id": `${url}#article`,
            headline: article.h1,
            name: article.title,
            description: article.seoDescription,
            url,
            image: `https://titlo.ru${article.coverImage}`,
            inLanguage: "ru-RU",
            articleSection: article.category,
            keywords: article.mainQuery,
            datePublished: article.publishedAt,
            dateModified: article.updatedAt,
            author: { "@id": `${base()}/#organization` },
            publisher: { "@id": `${base()}/#organization` },
            isPartOf: { "@id": `${base()}/#website` },
            mainEntityOfPage: { "@id": `${url}#webpage` },
          },
          {
            "@type": "WebPage",
            "@id": `${url}#webpage`,
            url,
            name: article.h1,
            description: article.seoDescription,
            inLanguage: "ru-RU",
            breadcrumb: { "@id": `${url}#breadcrumb` },
          },
          {
            ...crumbs([
              { name: "Главная", url: `${base()}/` },
              { name: BLOG_NAME, url: `${base()}${BLOG_PATH}` },
              { name: article.title, url },
            ]),
            "@id": `${url}#breadcrumb`,
          },
          ...(article.faq.length
            ? [
                {
                  "@type": "FAQPage",
                  "@id": `${url}#faq`,
                  mainEntity: article.faq.map(({ q, a }) => ({
                    "@type": "Question",
                    name: q,
                    acceptedAnswer: { "@type": "Answer", text: a },
                  })),
                },
              ]
            : []),
        ],
      }}
    />
  );
}
