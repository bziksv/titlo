/**
 * Блог (/blog/): практические гайды и статьи (карточки кабинета type=article).
 * Инлайн-разметка в строках: **жирный** и [текст](/href/) — см. components/glossary/RichText.tsx.
 */

/** Важно / Совет / Ошибка — те же врезки, что в словаре. */
export type BlogCalloutVariant = "important" | "tip" | "mistake";

export type BlogBlock =
  | { type: "p"; text: string }
  /** маркированный список; check — с галочками; cards — сетка карточек; mistakes — карточки с ✕ */
  | { type: "ul"; items: string[]; style?: "check" | "cards" | "mistakes" }
  /** нумерованный список */
  | { type: "ol"; items: string[] }
  /** выделенная врезка: Важно / Совет / Ошибка */
  | { type: "callout"; variant: BlogCalloutVariant; text: string }
  /** практический пример */
  | { type: "example"; title?: string; text: string; items?: string[] }
  /** сравнение в две (или больше) колонки */
  | { type: "compare"; items: { title: string; text: string }[] }
  /** простая схема «шаг → шаг → шаг» */
  | { type: "flow"; caption?: string; steps: { label: string; note: string }[] }
  /** пошаговый блок с заголовками шагов */
  | { type: "steps"; items: { title: string; text: string }[] }
  | {
      type: "table";
      caption: string;
      head: string[];
      rows: string[][];
      note?: string;
      /** Текстовая таблица: без числового выравнивания и nowrap во 2–3 колонках. */
      textOnly?: boolean;
      /** Узкая таблица (2 колонки): без min-width, на мобильном помещается без прокрутки. */
      compact?: boolean;
    }
  /** блок кода: моноширинный текст с горизонтальной прокруткой; code выводится как есть, без инлайн-разметки */
  | { type: "code"; caption?: string; language?: string; code: string };

export type BlogSubsection = { title: string; blocks: BlogBlock[] };

export type BlogSection = {
  /** якорь (#id) */
  id: string;
  /** H2 раздела */
  title: string;
  /** короткая подпись для оглавления */
  tocLabel?: string;
  blocks?: BlogBlock[];
  /** H3-подразделы */
  subsections?: BlogSubsection[];
};

export type BlogFaqItem = { q: string; a: string };

export type BlogArticle = {
  /** URL-часть: /blog/<slug>/ */
  slug: string;
  /** id карточки в кабинете (marketing_content_items, type=article) */
  cabinetId: number;
  /** короткое название: карточка на /blog/, хлебные крошки */
  title: string;
  h1: string;
  /** <title> без суффикса « | Титло» */
  seoTitle: string;
  seoDescription: string;
  /** название рубрики, например «Семантика и ядро» */
  category: string;
  /** ISO-дата YYYY-MM-DD */
  publishedAt: string;
  /** ISO-дата YYYY-MM-DD */
  updatedAt: string;
  readingTimeMin: number;
  /**
   * Уникальная тематическая обложка статьи: /images/blog/<slug>/cover.webp (16:9).
   * Обязательна для каждой статьи; одна и та же обложка не используется в двух статьях
   * (проверка уникальности — assertUniqueBlogCovers в ./index.ts).
   */
  coverImage: string;
  /** alt обложки: короткое тематическое описание изображения */
  coverAlt: string;
  mainQuery: string;
  /** анонс: карточка на /blog/ и вводный блок статьи */
  lead: string;
  sections: BlogSection[];
  faq: BlogFaqItem[];
  /** slug опубликованных терминов /slovar/<slug>/ */
  relatedTerms: string[];
  /** slug публичных лендингов модулей /<slug>/ */
  relatedModules: string[];
  /** slug других статей /blog/<slug>/ */
  relatedArticles: string[];
  /** блок «Главное» — короткие выводы в конце статьи */
  takeaways?: string[];
};
