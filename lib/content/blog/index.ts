import { getGlossaryTerm, glossaryTermPath } from "@/lib/content/glossary";
import { getBaseModuleBySlug, isLabModuleSlug } from "@/lib/content/modules";
import type { BlogArticle } from "./types";

// Статьи блога регистрируются здесь: импорт + запись в BLOG_ARTICLES.
import { KAK_SOBRAT_SEMANTICHESKOE_YADRO } from "./articles/kak-sobrat-semanticheskoe-yadro";
import { SOFT_HARD_MIDDLE_KLASTERIZATSIYA } from "./articles/soft-hard-middle-klasterizatsiya";
import { RUCHNAYA_VS_AVTOMATICHESKAYA_KLASTERIZATSIYA } from "./articles/ruchnaya-vs-avtomaticheskaya-klasterizatsiya";
import { KAK_VYBRAT_REGION_I_USTROYSTVO_DLYA_SYOMA_POZITSIY } from "./articles/kak-vybrat-region-i-ustroystvo-dlya-syoma-pozitsiy";
import { ANALIZ_RELEVANTNOSTI_STRANITSY_SRAVNENIE_S_TOPOM } from "./articles/analiz-relevantnosti-stranitsy-sravnenie-s-topom";
import { KAK_PROVERIT_META_TEGI_SAYTA_MASSOVO } from "./articles/kak-proverit-meta-tegi-sayta-massovo";
import { SEO_DLYA_NACHINAYUSHCHIKH } from "./articles/seo-dlya-nachinayushchikh";
import { KAK_UDALIT_POISKOVYE_PODSKAZKI } from "./articles/kak-udalit-poiskovye-podskazki";
import { ROBOTS_TXT_DLYA_WORDPRESS_I_TILDY } from "./articles/robots-txt-dlya-wordpress-i-tildy";
import { KAK_OTKRYT_II_BOTOV_V_ROBOTS_TXT } from "./articles/kak-otkryt-ii-botov-v-robots-txt";
import { WORDSTAT_API } from "./articles/wordstat-api";
import { WORDSTAT_ASSISTANT } from "./articles/wordstat-assistant";
import { API_YANDEKS_METRIKI } from "./articles/api-yandeks-metriki";
import { IP_ADRES_SAYTA_PO_DOMENU } from "./articles/ip-adres-sayta-po-domenu";
import { KAK_PODKLYUCHIT_CDN_K_SAYTU } from "./articles/kak-podklyuchit-cdn-k-saytu";
import { TOVARNYY_FID_YANDEKS } from "./articles/tovarnyy-fid-yandeks";
import { KIRILLICHESKIY_DOMEN_V_PUNYCODE } from "./articles/kirillicheskiy-domen-v-punycode";
import { POCHTA_NA_KIRILLICHESKOM_DOMENE } from "./articles/pochta-na-kirillicheskom-domene";
import { STATISTIKA_SKANIROVANIYA_GOOGLE_SEARCH_CONSOLE } from "./articles/statistika-skanirovaniya-google-search-console";
import { VEB_ARHIV_WAYBACK_MACHINE } from "./articles/veb-arhiv-wayback-machine";
import { BM25_V_PYTHON_QDRANT_I_RAG } from "./articles/bm25-v-python-qdrant-i-rag";

export type * from "./types";

export const BLOG_PATH = "/blog/";
export const BLOG_NAME = "Блог";

/** Опубликованные статьи блога (порядок — порядок вывода на /blog/). */
export const BLOG_ARTICLES: readonly BlogArticle[] = [
  KAK_SOBRAT_SEMANTICHESKOE_YADRO,
  SOFT_HARD_MIDDLE_KLASTERIZATSIYA,
  RUCHNAYA_VS_AVTOMATICHESKAYA_KLASTERIZATSIYA,
  KAK_VYBRAT_REGION_I_USTROYSTVO_DLYA_SYOMA_POZITSIY,
  ANALIZ_RELEVANTNOSTI_STRANITSY_SRAVNENIE_S_TOPOM,
  KAK_PROVERIT_META_TEGI_SAYTA_MASSOVO,
  SEO_DLYA_NACHINAYUSHCHIKH,
  KAK_UDALIT_POISKOVYE_PODSKAZKI,
  ROBOTS_TXT_DLYA_WORDPRESS_I_TILDY,
  KAK_OTKRYT_II_BOTOV_V_ROBOTS_TXT,
  WORDSTAT_API,
  WORDSTAT_ASSISTANT,
  API_YANDEKS_METRIKI,
  IP_ADRES_SAYTA_PO_DOMENU,
  KAK_PODKLYUCHIT_CDN_K_SAYTU,
  TOVARNYY_FID_YANDEKS,
  KIRILLICHESKIY_DOMEN_V_PUNYCODE,
  POCHTA_NA_KIRILLICHESKOM_DOMENE,
  STATISTIKA_SKANIROVANIYA_GOOGLE_SEARCH_CONSOLE,
  VEB_ARHIV_WAYBACK_MACHINE,
  BM25_V_PYTHON_QDRANT_I_RAG,
];

/**
 * У каждой статьи блога своя обложка: путь по соглашению /images/blog/<slug>/cover.webp,
 * без повторов между статьями, и непустой alt. Выполняется при загрузке модуля (сборка).
 */
export function assertUniqueBlogCovers(articles: readonly BlogArticle[] = BLOG_ARTICLES): void {
  const seen = new Map<string, string>();
  for (const a of articles) {
    const expected = `/images/blog/${a.slug}/cover.webp`;
    if (a.coverImage !== expected) {
      throw new Error(`Блог ${a.slug}: coverImage должен быть ${expected}, получено «${a.coverImage}»`);
    }
    if (!a.coverAlt?.trim()) throw new Error(`Блог ${a.slug}: пустой coverAlt`);
    const prev = seen.get(a.coverImage);
    if (prev) throw new Error(`Блог: обложка ${a.coverImage} повторяется у ${prev} и ${a.slug}`);
    seen.set(a.coverImage, a.slug);
  }
}

assertUniqueBlogCovers();

export function blogArticlePath(slug: string): string {
  return `${BLOG_PATH}${slug}/`;
}

export function getBlogArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}

/** Якорь рубрики на /blog/: «Семантика и ядро» → «semantika-i-yadro». */
const TRANSLIT: Record<string, string> = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "e", ж: "zh", з: "z", и: "i", й: "y", к: "k", л: "l", м: "m",
  н: "n", о: "o", п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "h", ц: "ts", ч: "ch", ш: "sh", щ: "sch",
  ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya",
};

export function blogCategoryId(category: string): string {
  return category
    .toLowerCase()
    .split("")
    .map((ch) => TRANSLIT[ch] ?? ch)
    .join("")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export type BlogCategory = { id: string; label: string; count: number };

/** Рубрики опубликованных статей в порядке первого появления. */
export function getBlogCategories(): BlogCategory[] {
  const map = new Map<string, BlogCategory>();
  for (const a of BLOG_ARTICLES) {
    const id = blogCategoryId(a.category);
    const cur = map.get(id);
    if (cur) cur.count += 1;
    else map.set(id, { id, label: a.category, count: 1 });
  }
  return [...map.values()];
}

export type BlogLink = { slug: string; href: string; title: string; text?: string };

/** Связанные термины словаря: только опубликованные slug. */
export function getBlogRelatedTerms(article: BlogArticle): BlogLink[] {
  return article.relatedTerms.flatMap((slug) => {
    const t = getGlossaryTerm(slug);
    return t ? [{ slug, href: glossaryTermPath(t.slug), title: t.term, text: t.short }] : [];
  });
}

/** Связанные модули Титло: только публичные лендинги. */
export function getBlogRelatedModules(article: BlogArticle): BlogLink[] {
  return article.relatedModules.flatMap((slug) => {
    if (isLabModuleSlug(slug)) return [];
    const m = getBaseModuleBySlug(slug);
    return m ? [{ slug, href: `/${m.slug}/`, title: m.title, text: m.description }] : [];
  });
}

/** Связанные статьи блога: только опубликованные, без ссылки на саму себя. */
export function getBlogRelatedArticles(article: BlogArticle): BlogLink[] {
  return article.relatedArticles.flatMap((slug) => {
    const a = getBlogArticleBySlug(slug);
    return a && a.slug !== article.slug ? [{ slug, href: blogArticlePath(a.slug), title: a.title, text: a.lead }] : [];
  });
}

/** «2026-12-25» → «25.12.2026». */
export function formatBlogDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  return `${d}.${m}.${y}`;
}

/** 1 статья, 2 статьи, 5 статей. */
export function blogArticlesWord(n: number): string {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return "статья";
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return "статьи";
  return "статей";
}
