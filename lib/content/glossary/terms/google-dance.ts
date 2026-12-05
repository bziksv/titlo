import type { GlossaryTerm } from "../types";

/**
 * Бриф: кабинет #295 «Google Dance».
 * Google MSK TOP-20, history 108581, запрос «google dance», 19.11.2026.
 */
export const GOOGLE_DANCE: GlossaryTerm = {
  slug: "google-dance",
  term: "Google Dance",
  aliases: [
    "google dance",
    "танец google",
    "google dance алгоритм",
    "гугл дэнс",
    "everflux google"
  ],
  categoryId: "algoritmy-i-apdeyty-google",
  h1: "Google Dance: что это было за явление в индексе, чем оно отличалось от смены алгоритма и почему так больше не называют выдачу",
  seoTitle: "Google Dance: ежемесячное обновление индекса Google в начале двухтысячных, Update Fritz и переход к everflux",
  seoDescription: "Google Dance — историческое имя периода, когда раз в месяц индекс Google обновляли по дата-центрам и позиции «плясали» несколько дней. Чем это отличалось от алгоритмических апдейтов и почему термин сегодня часто используют неточно.",
  short: "Google Dance — историческое имя периода примерно с лета 2000 до лета 2003 года, когда Google примерно раз в месяц полностью обновляла [индекс поисковой системы](/slovar/indeks-poiskovoy-sistemy/). Пока новые данные по очереди заливали на дата-центры, результаты поиска несколько дней «плясали»: один запрос мог показать старую выдачу, другой — уже новую. Это было обновление индекса, а не смена формулы [ранжирования](/slovar/ranzhirovanie/). После перехода к ежедневным инкрементальным обновлениям рынок говорил об everflux, и само выражение Google Dance почти перестало быть точным.",
  definition: "Google Dance — отраслевое название месячных обновлений индекса Google в начале двухтысячных. Как объяснял Matt Cutts, с лета 2000 до лета 2003 года index updates происходили примерно раз в месяц и занимали около шести-восьми дней: каждый data center по очереди выводили из вращения и загружали новый веб-индекс. Колебания выдачи в эти дни называли Google Dance. Это не алгоритм качества и не сегодняшний [Core Update](/slovar/core-update/).",
  sections: [
    {
      id: "chto-takoe",
      title: "Что такое Google Dance простыми словами",
      tocLabel: "Определение",
      blocks: [
        {
          type: "p",
          text: "В ранние годы Google не обновляла весь индекс понемногу каждый день. Раз в месяц система готовила новый снимок веба и раскатывала его по дата-центрам. Because this took several days, a user — and a webmaster — could hit an old data center or a new one and see different search results for the same query. The industry called these fluctuating days the Google Dance. People even named monthly events alphabetically, like hurricanes: Boston, Cassandra, Dominic, Esmeralda, Fritz."
        },
        {
          type: "p",
          text: "Matt Cutts later wrote that this process usually lasted 6–8 days, and that in the summer of 2003, with the event the community called Update Fritz, Google switched to an index that was incrementally updated every day or faster. Internally that freshness system was known as Bart; externally people still used the name Fritz. Instead of one monolithic monthly event, the index began to change a little almost every day. Some SEOs called the new, smaller day-to-day movement everflux."
        },
        {
          type: "callout",
          variant: "tip",
          text: "Если позиции сегодня прыгают день ото дня, это ещё не «вернулся Google Dance». Сначала отличите технический сбой, смену сниппета и обычный алгоритмический апдейт."
        }
      ]
    },
    {
      id: "chem-ne-yavlyaetsya",
      title: "Чем Google Dance не является",
      tocLabel: "Чем не является",
      blocks: [
        {
          type: "p",
          text: "Google Dance — не алгоритм качества вроде [алгоритма «Панда»](/slovar/google-panda/) и не широкий [Core Update](/slovar/core-update/). Cutts отдельно разделял algorithm update, data refresh и index update. Dance относился к раскатке нового индекса по дата-центрам, а не к смене способа оценивать документы. Florida, например, уже была изменением алгоритма оценки, а не «танцем индекса»."
        },
        {
          type: "p",
          text: "Это также не танец ассистента Google, не режим Google Assistant, не трек и не мини-игра в Google Play. В современной выдаче по запросу «google dance» таких страниц много, и часть спроса в Wordstat уходит именно туда. Статья словаря говорит только об историческом явлении поискового индекса. Не стоит называть Google Dance любую текущую турбулентность выдачи: after 2003 the monthly dance ended, and later indexing became so continuous that ordinary users no longer noticed a special «dance week»."
        },
        {
          type: "table",
          caption: "Как отличать танец индекса от других событий",
          head: [
            "Понятие",
            "Что это",
            "Практический вывод"
          ],
          rows: [
            [
              "Google Dance",
              "месячная раскатка нового индекса по дата-центрам",
              "исторический термин начала двухтысячных"
            ],
            [
              "Everflux",
              "почти ежедневные инкрементальные обновления индекса",
              "пришло на смену месячному «танцу»"
            ],
            [
              "Update Fritz",
              "сообщественное имя перехода 2003 года",
              "internally этот переход связывали с системой Bart"
            ],
            [
              "Алгоритмический апдейт",
              "изменение правил оценки документов",
              "это не то же самое, что заливка нового индекса"
            ],
            [
              "Свежесть контента",
              "потребность запроса в новых материалах",
              "связана с индексом, но не равна «танцу»"
            ],
            [
              "Core Update",
              "современные широкие обновления ранжирования",
              "их нельзя задним числом называть Google Dance"
            ]
          ],
          note: "Сам Google это выражение почти не использует в текущей документации: это язык вебмастеров того периода."
        }
      ]
    },
    {
      id: "chto-proveryat",
      title: "Что проверять, если позиции заметно колеблются",
      tocLabel: "Что проверять",
      blocks: [
        {
          type: "p",
          text: "Сначала зафиксируйте, прыгает ли один URL, целый раздел или весь сайт, и совпадает ли это с известным обновлением ранжирования. Проверьте индекс: страница могла временно выпасть, отдать ошибку или подменить содержимое. Затем смотрите логи обхода и сниппеты. A short change in search results does not by itself mean the old monthly dance is back. Today the search engine updates the index continuously; large swings are more often an algorithm or quality change, a technical fault, or a shift in the query."
        },
        {
          type: "flow",
          caption: "Как разобрать колебание позиций без мифа о «танце»",
          steps: [
            {
              label: "Запишите даты, запросы и тип страниц",
              note: "один URL это не весь индекс"
            },
            {
              label: "Проверьте доступность и наличие в индексе",
              note: "ошибка сервера легко маскируется под «скачок»"
            },
            {
              label: "Сверьте сниппет и заголовок в выдаче",
              note: "иногда меняется только описание"
            },
            {
              label: "Отделите известный алгоритмический апдейт от технической причины",
              note: "это разные истории"
            },
            {
              label: "Наблюдайте несколько дней, а не час",
              note: "разовый скачок ещё не вывод"
            }
          ]
        },
        {
          type: "ul",
          items: [
            "Называть любую текущую турбулентность выдачи Google Dance",
            "Путать обновление индекса со сменой алгоритма ранжирования",
            "Писать статью про поисковый термин и иметь в виду танец ассистента или Google Play",
            "Ждать особую «неделю танца» как в начале двухтысячных",
            "Игнорировать технические ошибки, спрятанные за красивым историческим именем"
          ],
          style: "mistakes"
        }
      ]
    },
    {
      id: "kak-eto-vyglyadelo",
      title: "Как это выглядело для вебмастеров и почему термин устарел",
      tocLabel: "Как это выглядело",
      blocks: [
        {
          type: "p",
          text: "Для вебмастера тех лет Google Dance был календарным событием. People watched Webmaster World threads, compared rankings from different data centers, and tried to guess whether a page had already landed in the new index. Some used special tools and even the old Google Dance toolbar jokes to see if a query was still «dancing». Link counts and visible PageRank data also refreshed on their own schedule, so it was easy to mix an index update with a ranking change. The content of the site did not have to change that week for the results to look different: the search engine was simply serving a new copy of the web index."
        },
        {
          type: "p",
          text: "Почему термин сегодня чаще мешает, чем помогает. The monthly ritual ended more than twenty years ago. Robots still crawl, the blog of Google Search still announces major algorithm updates, and a webmaster can still see a URL appear or drop, but this is not the old dance week. Оптимизация и продвижение теперь разбирают по конкретным системам и по качеству страницы, а не по алфавитному имени месячной заливки. Если «танец» используют как красивое слово для любой турбулентности, проще сразу спросить: изменился индекс одного URL, сменился сниппет, пришёл core update или сайт отдал ошибку? Яндекс и другие системы к историческому Google Dance не имеют отношения, даже если позиции там тоже могут колебаться."
        },
        {
          type: "p",
          text: "Отдельно стоит помнить границу 2003 года. После перехода к everflux рынок ещё видел крупные алгоритмические события, в том числе Florida той же осени, но это уже были изменения оценки документов, а не недельная раскатка целого индекса. Путать их — значит лечить не ту причину: правки на сервере и в файле robots полезны всегда, однако «вернуть танец» нельзя. Обычно достаточно смотреть логи обхода, индекс и выдачу несколько дней и не делать выводов по одному утреннему скачку."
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
          text: "Снимок Wordstat снят 05.12.2026, Россия, все регионы, все устройства. Запрос «google dance» за период 02.11.2026 – 01.12.2026 показал 127 обращений, но спрос смешанный: в «запросах со словами» рядом стоят «google play dance» — 20, «скачать рингтон google pixel 6a dance party» — 5 и «google dance исправление» — 5, а «похожие запросы» уводят в танцы, музыку и обувь. Формулировка «google dance алгоритм» за период 04.11.2026 – 04.12.2026 дала 0. Запрос «танец google» в выгрузке указан как «пусто, повтор». Эти 127 нельзя читать как чистую частотность SEO-термина."
        }
      ]
    }
  ],
  modules: {
    id: "google-dance-titlo",
    title: "Какие инструменты Титло помогают отличить колебание индекса от смены видимости",
    intro: "Сегодня «танец» как месячное событие больше не ждут. Смотрят индекс, обход и реальные изменения позиций.",
    items: [
      {
        slug: "proverka-indeksacii",
        title: "Проверка индексации",
        text: "Показывает, есть ли URL в индексе и не выпал ли он отдельно от колебаний позиций."
      },
      {
        slug: "monitoring-pozicii-sayta",
        title: "Мониторинг позиций",
        text: "Помогает увидеть, это разовый скачок или устойчивое изменение видимости."
      },
      {
        slug: "audit-sajta",
        title: "Аудит сайта",
        text: "Нужен, когда за «танцем» на самом деле скрывается техническая проблема страниц."
      }
    ]
  },
  related: [
    "Индексация сайта",
    "Индекс поисковой системы",
    "Свежесть контента",
    "Ранжирование",
    "Core Update",
    "Выпасть из индекса"
  ],
  takeaways: [
    "Google Dance — историческое имя месячных обновлений индекса Google примерно с лета 2000 до лета 2003 года.",
    "Колебания длились несколько дней, потому что новый индекс заливали по дата-центрам по очереди.",
    "Это обновление индекса, а не алгоритм качества и не сегодняшний Core Update.",
    "После Update Fritz / системы Bart поиск перешёл к почти ежедневным инкрементальным обновлениям, которые называли everflux.",
    "В русском Wordstat запрос «google dance» сильно смешан с музыкой, играми и приложениями."
  ],
  faq: [
    {
      q: "Google Dance ещё происходит раз в месяц?",
      a: "Нет. Месячная раскатка целого индекса закончилась около лета 2003 года, когда Google перешла к инкрементальным обновлениям."
    },
    {
      q: "Это то же самое, что алгоритмический апдейт?",
      a: "Нет. Dance описывал, как новый индекс появлялся в разных дата-центрах. Алгоритмический апдейт меняет правила оценки документов."
    },
    {
      q: "Что такое everflux?",
      a: "Так рынок называл более мелкие ежедневные изменения индекса после отказа от месячного «танца»."
    },
    {
      q: "Почему позиции всё равно иногда прыгают?",
      a: "Индекс и алгоритмы обновляются постоянно. Это уже не исторический Google Dance, и причину нужно искать в конкретном обновлении, запросе или техническом состоянии страницы."
    },
    {
      q: "Откуда в Wordstat десятки запросов на «google dance»?",
      a: "Часть людей ищет музыку, игры и рингтоны. Для SEO-термина показатель смешанный и его нельзя принимать за чистый спрос."
    }
  ],
  datePublished: "2026-12-05",
  dateModified: "2026-12-05"
};
