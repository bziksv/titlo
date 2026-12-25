import type { MetadataRoute } from "next";
import { BLOG_ARTICLES, BLOG_PATH, blogArticlePath } from "@/lib/content/blog";
import { GLOSSARY_PATH, GLOSSARY_TERMS, glossaryTermPath } from "@/lib/content/glossary";
import { getAllLegalPdfSlugs } from "@/lib/content/legal-pdfs";
import { getPublicModuleSlugs } from "@/lib/content/modules";
import { NEWS_ITEMS } from "@/lib/content/news";
import { SITE } from "@/lib/site";

const BASE = SITE.siteUrl.replace(/\/$/, "");

const STATIC = [
  "",
  "about/",
  "contact/",
  "tarify/",
  "services/",
  "faq/",
  "news/",
  "news/istoriya-kompanii/",
];

/** Стабильная дата lastmod (обновлять при заметных изменениях контента). */
const LAST_MODIFIED = new Date("2026-11-15T00:00:00+03:00");

export default function sitemap(): MetadataRoute.Sitemap {
  const now = LAST_MODIFIED;
  const staticPages = STATIC.map((path) => ({
    url: `${BASE}/${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const modules = getPublicModuleSlugs().map((slug) => ({
    url: `${BASE}/${slug}/`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const legal = [
    {
      url: `${BASE}/legal/offer/`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
    ...getAllLegalPdfSlugs().map((slug) => ({
      url: `${BASE}/legal/doc/${slug}/`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];

  const news = NEWS_ITEMS.map((n) => ({
    url: `${BASE}/news/detail/${n.slug}/`,
    lastModified: now,
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  const glossary = [
    { url: `${BASE}${GLOSSARY_PATH}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.7 },
    ...GLOSSARY_TERMS.map((t) => ({
      url: `${BASE}${glossaryTermPath(t.slug)}`,
      lastModified: new Date(`${t.dateModified}T00:00:00+03:00`),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];

  const blog = [
    { url: `${BASE}${BLOG_PATH}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.7 },
    ...BLOG_ARTICLES.map((a) => ({
      url: `${BASE}${blogArticlePath(a.slug)}`,
      lastModified: new Date(`${a.updatedAt}T00:00:00+03:00`),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];

  return [...staticPages, ...modules, ...glossary, ...blog, ...legal, ...news];
}
