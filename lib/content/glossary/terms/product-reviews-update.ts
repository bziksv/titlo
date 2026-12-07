import type { GlossaryTerm } from "../types";

/**
 * Бриф: кабинет #285 «Product Reviews Update».
 * Google MSK TOP-20, history 109562, запрос «product reviews update google», 19.11.2026.
 */
export const PRODUCT_REVIEWS_UPDATE: GlossaryTerm = {
  slug: "product-reviews-update",
  term: "Product Reviews Update",
  aliases: [
    "Product Reviews Update",
    "обновление обзоров товаров Google",
    "Reviews Update",
    "апдейт обзоров"
  ],
  categoryId: "algoritmy-i-apdeyty-google",
  h1: "Product Reviews Update: обновление Google для обзоров товаров",
  seoTitle: "Product Reviews Update Google: что это, хронология и требования к обзорам",
  seoDescription: "Product Reviews Update — серия обновлений Google с 2021 года, которая повышает в выдаче глубокие обзоры товаров с личным опытом и понижает поверхностные пересказы характеристик. Хронология, критерии и чем это не является.",
  short: "Product Reviews Update — серия обновлений ранжирования Google, первая из которых вышла 8 апреля 2021 года. Цель — показывать выше обзоры товаров, где автор действительно разбирается в продукте: показывает опыт использования, сравнивает варианты, приводит доказательства, а не пересказывает описание производителя. С 2023 года обновление расширили до Reviews Update, которое оценивает и обзоры услуг, мест и других объектов, а затем встроили в регулярную работу систем ранжирования. Это не ручная санкция и не фильтр за партнёрские ссылки.",
  definition: "Product Reviews Update — обновление алгоритмов Google, которое оценивает качество обзоров товаров и повышает страницы с экспертным анализом и личным опытом. Это не фильтр и не ручная мера.",
  sections: [
    {
      id: "chto-takoe",
      title: "Что такое Product Reviews Update",
      tocLabel: "Определение",
      blocks: [
        {
          type: "p",
          text: "Product Reviews Update — название, которое Google дал серии обновлений для страниц с обзорами товаров. Первое обновление вышло 8 апреля 2021 года для англоязычной выдачи. Google объяснил задачу прямо: поисковик должен лучше находить обзоры с глубоким анализом и оригинальным исследованием, написанные экспертами или энтузиастами, которые хорошо знают тему. Тонкие страницы, которые просто перечисляют характеристики нескольких товаров, должны терять позиции."
        },
        {
          type: "p",
          text: "Под удар попали прежде всего партнёрские сайты: подборки «лучших товаров», где под каждым пунктом стоит ссылка на магазин, а текст переписан из карточки. Но обновление касалось не партнёрских ссылок как таких, а качества самого контента. Обзор с affiliate-ссылками и реальным тестом мог вырасти, а обзор без ссылок, но без опыта, — упасть."
        }
      ]
    },
    {
      id: "khronologiya",
      title: "Хронология обновлений обзоров",
      tocLabel: "Хронология",
      blocks: [
        {
          type: "p",
          text: "Google выпускал обновление несколько раз, расширяя языки и требования. С февраля 2023 года оно заработало и для русского языка вместе с другими крупными языками. В апреле 2023 года обновление переименовали в Reviews Update и распространили на обзоры услуг, компаний, мест, фильмов и других объектов. В ноябре 2023 года вышло последнее объявленное обновление, после чего Google сообщил, что улучшения будут происходить постоянно, без отдельных анонсов."
        },
        {
          type: "table",
          caption: "Основные этапы Product Reviews Update",
          head: [
            "Этап",
            "Что изменилось",
            "Кого касалось"
          ],
          rows: [
            [
              "Апрель 2021",
              "первое обновление для обзоров товаров",
              "англоязычные обзорные сайты"
            ],
            [
              "Декабрь 2021",
              "новые критерии: доказательства опыта и несколько продавцов",
              "англоязычные обзоры"
            ],
            [
              "Март и июль 2022",
              "дальнейшее усиление оценки качества",
              "англоязычные обзоры"
            ],
            [
              "Февраль 2023",
              "расширение на другие языки, включая русский",
              "обзоры на многих языках"
            ],
            [
              "Апрель и ноябрь 2023",
              "переход к Reviews Update и регулярной работе систем",
              "обзоры товаров, услуг и мест"
            ]
          ],
          note: "Даты обновлений полезно отметить на графике трафика: так видно, связан ли спад обзорных страниц именно с этой серией."
        }
      ]
    },
    {
      id: "kriterii",
      title: "Каким обзорам Google отдаёт предпочтение",
      tocLabel: "Критерии",
      blocks: [
        {
          type: "p",
          text: "Google опубликовал список вопросов, по которым авторы могут оценить свой обзор. В них нет формулы, но логика понятна: обзор должен помогать человеку принять решение о покупке лучше, чем страница производителя."
        },
        {
          type: "flow",
          caption: "Как Google предлагает проверить обзор товара",
          steps: [
            {
              label: "Покажите опыт использования",
              note: "фото, видео, замеры и детали, которые видны только при работе с товаром"
            },
            {
              label: "Объясните, чем товар отличается",
              note: "сравните с предыдущими моделями и конкурентами"
            },
            {
              label: "Назовите плюсы и минусы",
              note: "честно, на основе собственного исследования"
            },
            {
              label: "Расскажите, как вы тестировали",
              note: "методика, условия и сроки проверки"
            },
            {
              label: "Дайте выбор продавцов",
              note: "ссылки на несколько магазинов, а не на один"
            }
          ]
        },
        {
          type: "p",
          text: "In Google's own words, the update aims to reward high quality product reviews that share in-depth research rather than thin content that simply summarizes a bunch of products. Google's guidance on how to write product reviews asks whether the content provides evidence such as visuals, audio or other links of your own experience with the product, explains what sets a product apart from its competitors, and covers comparable products to consider. These questions are the best way to see what the reviews system rewards on a site."
        }
      ]
    },
    {
      id: "english-summary",
      title: "Краткое резюме для англоязычной команды",
      tocLabel: "Резюме на английском",
      blocks: [
        {
          type: "p",
          text: "For teams that work with English content, here is a short summary in the language Google used in its own blog post. The product reviews update was first rolled out in April 2021 to help users find more helpful product reviews in search results. Google said its ranking systems should reward reviews that share in-depth research and real experience, and that pages which simply summarize a bunch of products may see changes in ranking. The new guidance was published on Google Search Central and later updated for the December 2021 update."
        },
        {
          type: "p",
          text: "What does this mean for a website? First, look at all review pages on the site and ask whether each page can help users make a decision. Use your own photos, video and data from testing; show how the product works in real use; explain what is new compared with the previous model; and link to more than one seller so that users can choose where to buy. Affiliate links are not a problem by themselves, but thin pages that make no original contribution can lose visibility."
        },
        {
          type: "p",
          text: "Second, check analytics and webmaster tools around each update date. If traffic changes on review pages and not on other pages, the reviews system may affect them. Read the guide on how to write high quality reviews, improve the content, and give the update time: Google says its systems work continuously now, so changes can show up between announced updates. The same advice applies to services, places and other things people review, because the reviews update now covers more than products."
        },
        {
          type: "p",
          text: "Third, make the source of the review clear. Say who tested the product, how long the test took and what tools were used. A short note about the author, a business policy on how reviews are made, and answers to the questions users ask most often all help readers and search engines see that the page is useful. This is close to the ideas behind E-E-A-T and the helpful content guidance."
        }
      ]
    },
    {
      id: "proverka-sayta",
      title: "Как проверить сайт после обновления обзоров",
      tocLabel: "Проверка сайта",
      blocks: [
        {
          type: "p",
          text: "Начните с данных. В Google Search Console откройте отчёт об эффективности и сравните запросы и страницы за две-три недели до и после даты обновления. Если просели именно обзорные URL, а карточки товаров и информационные статьи остались на месте, это сильный сигнал, что изменения связаны с системой оценки обзоров. Поисковые системы не показывают прямо, какой фактор сработал, поэтому вывод делают по совпадению дат и типу страниц."
        },
        {
          type: "p",
          text: "Дальше нужно посмотреть, что видит человек, который переходит из поиска. Есть ли на странице собственные фото и видео, понятный вывод, сравнение с похожими моделями, ответ на вопрос «кому подходит». Если обзор новые модели описывает так же, как старые, и просто повторяет файл характеристик, его стоит переписать. Технический аудит тоже нужен: дубли обзоров, страницы с одним абзацем и пустые подборки лучше объединить или закрыть от индексации."
        },
        {
          type: "p",
          text: "Search on your own site for the best review pages and the weakest ones. The best pages usually have new data, video from real tests and clear results; the weak pages have only text copied from the product site. Google search does not need more pages — it needs better ones. A website with fifty strong reviews often does better in search results than a site with five hundred thin ones. Use webmaster tools and search data to see which pages get impressions, and improve the best candidates first."
        }
      ]
    },
    {
      id: "yazyki-i-ritm",
      title: "Языки, ритм обновлений и связь с другими системами",
      tocLabel: "Языки и ритм",
      blocks: [
        {
          type: "p",
          text: "The rollout was first announced only for English. Later Google said the series would apply in several other languages, including Spanish, German, French, Italian, Indonesian, Korean, Chinese and Russian, so a global ecommerce audience could see the same changes. Each rollout took about two weeks, and the official status dashboard showed when it was complete. A quick recap: the reviews system is a ranking signal, not a manual action, so there is no reconsideration request and no disavow file that can fix it."
        },
        {
          type: "p",
          text: "Some sellers asked whether the update can detect fake reviews or customer feedback on a merchant page. That is a different problem: the update is about editorial review content written by authors, enthusiasts and experts. Google suggests that useful reviews share specific pros and cons, discuss drawbacks, describe how the product actually performs, and help a buying decision. Visuals, unique photos and original analysis are a simple rule of thumb; copy from the manufacturer is not."
        },
        {
          type: "p",
          text: "Для практики важно, что после 2023 года обзоры оцениваются в рамках общей работы систем вместе с сигналами полезного контента, [E-E-A-T](/slovar/e-e-a-t/) и защитой от спама. Поэтому отдельная «оптимизация под апдейт» не нужна: нужна редакционная политика, при которой каждый обзор основан на реальном опыте и даёт читателю больше, чем страница магазина."
        }
      ]
    },
    {
      id: "chem-ne-yavlyaetsya",
      title: "Чем Product Reviews Update не является",
      tocLabel: "Чем не является",
      blocks: [
        {
          type: "p",
          text: "Это не ручная мера: в Search Console не приходит уведомление, и подать запрос на пересмотр нельзя. Это не фильтр против партнёрских программ: ссылки допустимы, если обзор полезен. И это не обновление отзывов покупателей в карточках или рейтингов в Google Merchant Center — речь о редакционных обзорах, а не о звёздах от клиентов. Не стоит путать его и с [Helpful Content Update](/slovar/helpful-content-update/), хотя логика у них близкая."
        },
        {
          type: "ul",
          items: [
            "Считают, что Google наказывает за партнёрские ссылки, и удаляют их вместо улучшения текста",
            "Добавляют стоковые фото вместо собственных снимков товара",
            "Пишут один шаблонный абзац на каждый товар из подборки",
            "Ставят ссылку только на одного продавца без объяснения",
            "Ждут быстрого восстановления без изменения контента"
          ],
          style: "mistakes"
        },
        {
          type: "callout",
          variant: "tip",
          text: "Хороший тест — убрать из обзора всё, что есть на странице производителя. Если осталось мало, обзору не хватает собственного опыта."
        }
      ]
    },
    {
      id: "spros",
      title: "Что видно по спросу в Wordstat",
      tocLabel: "Спрос",
      blocks: [
        {
          type: "p",
          text: "Снимок Wordstat снят 07.12.2026, Россия, все регионы, все устройства. «Product reviews update» за период 06.11.2026 – 06.12.2026 — 36 обращений. «Product reviews update google» и «обновление product reviews google» — по 0. Термин ищут в основном на английском, и почти весь интерес к нему — у владельцев обзорных и партнёрских проектов."
        }
      ]
    }
  ],
  modules: {
    id: "product-reviews-update-titlo",
    title: "Какие инструменты Титло помогают проверить обзорную страницу",
    intro: "Сначала сравнивают обзор с лучшими страницами в выдаче, потом проверяют позиции после апдейта.",
    items: [
      {
        slug: "analiz-teksta",
        title: "Анализ текста",
        text: "Показывает, каких тем и сравнений не хватает обзору по сравнению с топом."
      },
      {
        slug: "monitoring-pozicii-sayta",
        title: "Мониторинг позиций",
        text: "Фиксирует изменения позиций обзоров в даты обновлений."
      },
      {
        slug: "audit-sajta",
        title: "Аудит сайта",
        text: "Находит тонкие обзорные страницы с похожим шаблонным текстом."
      }
    ]
  },
  related: [
    "Core Update",
    "Helpful Content Update",
    "E-E-A-T",
    "Medic Update",
    "Аффилиат-фильтр",
    "Алгоритм «Панда»"
  ],
  takeaways: [
    "Product Reviews Update — серия обновлений Google с апреля 2021 года для обзоров товаров.",
    "Выше ранжируются обзоры с личным опытом, сравнениями и доказательствами тестирования.",
    "С 2023 года обновление стало Reviews Update и работает для разных типов обзоров.",
    "Это не фильтр за партнёрские ссылки и не ручная санкция.",
    "Восстановление после просадки возможно только через улучшение контента."
  ],
  faq: [
    {
      q: "Наказывает ли Product Reviews Update за партнёрские ссылки?",
      a: "Нет. Google оценивает качество обзора. Партнёрские ссылки допустимы, если страница даёт полезный анализ."
    },
    {
      q: "Касается ли обновление русскоязычных сайтов?",
      a: "Да, с февраля 2023 года обновление работает и для русского языка."
    },
    {
      q: "Как восстановиться после просадки?",
      a: "Переработать обзоры: добавить собственный опыт, фото, сравнения и методику тестирования, удалить тонкие страницы."
    },
    {
      q: "Нужно ли ждать следующего обновления?",
      a: "После 2023 года Google не объявляет отдельные обновления обзоров: улучшения учитываются постепенно."
    }
  ],
  datePublished: "2026-12-07",
  dateModified: "2026-12-07"
};
