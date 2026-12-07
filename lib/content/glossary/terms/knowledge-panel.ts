import type { GlossaryTerm } from "../types";

/**
 * Бриф: кабинет #299 «Knowledge Panel».
 * Google MSK TOP-20, history 109775, запрос «knowledge panel google», 19.11.2026.
 */
export const KNOWLEDGE_PANEL: GlossaryTerm = {
  slug: "knowledge-panel",
  term: "Knowledge Panel",
  aliases: [
    "Knowledge Panel",
    "панель знаний Google",
    "Google Knowledge Panel",
    "блок знаний",
    "граф знаний в выдаче",
    "карточка знаний"
  ],
  categoryId: "algoritmy-i-apdeyty-google",
  h1: "Knowledge Panel Google: что такое панель знаний, откуда берутся данные и как получить или изменить её",
  seoTitle: "Knowledge Panel (панель знаний Google) — что это, источники данных, как подтвердить и отредактировать",
  seoDescription: "Knowledge Panel — информационный блок справа в выдаче Google с фактами о человеке, компании, бренде или месте. Как панель знаний связана с Knowledge Graph, откуда Google берёт данные, как подтвердить права на панель (Get verified), предложить правки и повысить шансы на её появление.",
  short: "Knowledge Panel (панель знаний) — информационный блок в выдаче Google, который появляется справа на компьютере или вверху на мобильных устройствах, когда пользователь ищет известную сущность: человека, компанию, бренд, организацию, произведение, место. В панели показываются краткое описание, фотографии, ключевые факты, ссылки на официальный сайт и соцсети. Данные берутся из [Knowledge Graph](/slovar/knowledge-graph/) — базы знаний Google о сущностях и связях между ними, — которую Google наполняет из открытых источников, официальных сайтов, лицензированных данных и структурированной разметки. Создать панель вручную нельзя, но владелец может подтвердить права на неё (Get verified) и предлагать правки. Для локального бизнеса похожий блок формирует профиль компании в Google, а не Knowledge Graph.",
  definition: "Knowledge Panel — блок в выдаче Google с основными фактами о сущности (человеке, организации, бренде, месте, произведении), который формируется автоматически на основе Knowledge Graph.",
  sections: [
    {
      id: "chto-takoe",
      title: "Что такое Knowledge Panel",
      tocLabel: "Определение",
      blocks: [
        {
          type: "p",
          text: "Knowledge Panel — один из элементов выдачи Google, так называемых SERP-фич. Если вы ищете известного человека, компанию или фильм, справа от обычных результатов на компьютере появляется карточка с фотографией, кратким описанием, датами, ключевыми фактами и ссылками. На смартфоне похожий блок показывается вверху выдачи. Это и есть панель знаний. Google в справке описывает её так: knowledge panels are information boxes that appear on Google when you search for entities (people, places, organizations, things) that are in the Knowledge Graph."
        },
        {
          type: "p",
          text: "Панель знаний появилась в 2012 году вместе с запуском Knowledge Graph. Google тогда объявил о переходе «от строк к сущностям» (things, not strings): поиск должен понимать не только слова в запросе, но и то, о каком объекте реального мира идёт речь. Панель стала самым заметным проявлением этого подхода."
        },
        {
          type: "p",
          text: "Для пользователя панель — быстрый способ получить ответ без перехода на сайты. Для бренда или человека — витрина в поиске: она формирует первое впечатление, показывает официальный сайт и соцсети и повышает доверие. Поэтому многие компании и публичные люди стремятся получить панель и следить за точностью данных в ней."
        }
      ]
    },
    {
      id: "soderzhanie",
      title: "Что показывается в панели знаний",
      tocLabel: "Содержание",
      blocks: [
        {
          type: "p",
          text: "Содержимое панели зависит от типа сущности. У человека это фото, род занятий, даты рождения, известные работы, родственники, профили в соцсетях. У компании — логотип, описание, основатели, дата основания, штаб-квартира, дочерние компании, акции. У фильма — постер, рейтинг, актёры, режиссёр, где посмотреть."
        },
        {
          type: "table",
          caption: "Содержимое панели по типам сущностей",
          head: [
            "Тип сущности",
            "Что обычно показывается"
          ],
          rows: [
            [
              "Человек",
              "фото, описание, даты, профессия, известные работы, соцсети"
            ],
            [
              "Компания или бренд",
              "логотип, описание, основатели, дата основания, сайт, соцсети"
            ],
            [
              "Организация",
              "описание, руководство, адрес, официальный сайт"
            ],
            [
              "Произведение",
              "обложка, автор, год, рейтинги, где посмотреть или купить"
            ],
            [
              "Место или достопримечательность",
              "фото, описание, адрес, часы работы, отзывы"
            ],
            [
              "Понятие или событие",
              "краткое описание из Википедии, связанные темы"
            ]
          ]
        },
        {
          type: "p",
          text: "Описание в панели часто берётся из Википедии, и рядом есть ссылка на источник. Остальные факты собираются из разных источников и объединяются в Knowledge Graph. Блок «Люди также ищут» (People also search for) показывает связанные сущности — это наглядная иллюстрация того, что Google хранит не только факты, но и связи между объектами."
        }
      ]
    },
    {
      id: "istochniki",
      title: "Откуда Google берёт данные для панели",
      tocLabel: "Источники",
      blocks: [
        {
          type: "p",
          text: "Google не раскрывает полный список источников, но в справке называет основные: общедоступная информация в интернете, лицензированные данные, а также сведения от самих сущностей, которые подтвердили права на панель. На практике важную роль играют Википедия и Wikidata, официальный сайт и его структурированная разметка, профили в соцсетях и авторитетные справочники."
        },
        {
          type: "table",
          caption: "Источники данных для Knowledge Graph",
          head: [
            "Источник",
            "Что даёт",
            "Как влиять"
          ],
          rows: [
            [
              "Википедия",
              "описание и факты",
              "только при соблюдении правил значимости Википедии"
            ],
            [
              "Wikidata",
              "структурированные факты и идентификаторы",
              "корректные данные со ссылками на источники"
            ],
            [
              "Официальный сайт",
              "название, логотип, контакты, соцсети",
              "разметка Organization или Person в JSON-LD"
            ],
            [
              "Соцсети и профили",
              "ссылки и подтверждение личности",
              "единые названия, ссылки с сайта через sameAs"
            ],
            [
              "СМИ и справочники",
              "упоминания и факты",
              "PR, публикации в авторитетных источниках"
            ],
            [
              "Подтверждённый владелец",
              "правки и предложения",
              "подтверждение прав через Google"
            ]
          ]
        },
        {
          type: "p",
          text: "[Микроразметка](/slovar/json-ld/) Schema.org на официальном сайте помогает Google однозначно связать сайт с сущностью. Для компании используют тип Organization с полями name, logo, url, sameAs (ссылки на соцсети и профили), для человека — тип Person. Разметка не гарантирует появления панели, но снижает риск, что Google перепутает вашу компанию с одноимённой."
        }
      ]
    },
    {
      id: "poluchit",
      title: "Как повысить шансы на появление панели",
      tocLabel: "Практика",
      blocks: [
        {
          type: "p",
          text: "Создать Knowledge Panel вручную нельзя: Google показывает её только тогда, когда достаточно уверен в сущности. Поэтому задача — сделать так, чтобы информация о вас была последовательной, подтверждённой и доступной в авторитетных источниках."
        },
        {
          type: "flow",
          caption: "Шаги к появлению панели знаний",
          steps: [
            {
              label: "Сделайте сильную страницу «О компании» или «Обо мне»",
              note: "полное название, описание, история, руководство, контакты"
            },
            {
              label: "Добавьте разметку Organization или Person",
              note: "name, logo, url, sameAs со ссылками на соцсети"
            },
            {
              label: "Приведите профили к единому виду",
              note: "одинаковое название и описание во всех соцсетях и справочниках"
            },
            {
              label: "Получите упоминания в авторитетных источниках",
              note: "СМИ, отраслевые издания, каталоги"
            },
            {
              label: "Проверьте Wikidata и Википедию",
              note: "если сущность значима, данные должны быть точными и со ссылками на источники"
            },
            {
              label: "Отслеживайте брендовую выдачу",
              note: "как Google показывает сущность и что в ней меняется"
            }
          ]
        },
        {
          type: "callout",
          variant: "tip",
          text: "Не создавайте статью о своей компании в Википедии, если не соблюдены правила значимости: такие статьи удаляют, а попытка саморекламы может навредить репутации."
        }
      ]
    },
    {
      id: "podtverdit",
      title: "Как подтвердить права и изменить панель",
      tocLabel: "Управление",
      blocks: [
        {
          type: "p",
          text: "Если панель уже есть, её можно «забрать» — подтвердить, что вы представляете эту сущность. Внизу панели есть ссылка Claim this knowledge panel, в русском интерфейсе — «Подтвердить права на эту панель» (в разных версиях интерфейса формулировка может отличаться). Google попросит войти в аккаунт и подтвердить связь с сущностью через один из официальных профилей: например, сайт в Search Console, YouTube-канал или аккаунты в соцсетях. Если автоматическое подтверждение невозможно, Google может запросить документы."
        },
        {
          type: "p",
          text: "После подтверждения владелец получает возможность предлагать правки: изменить фото, описание, ссылки на соцсети, исправить неверные факты. Правки рассматриваются Google и не всегда принимаются: поисковик сверяет их с другими источниками. Любой пользователь, даже без подтверждения, может отправить отзыв через ссылку Feedback внизу панели."
        },
        {
          type: "table",
          caption: "Что можно и нельзя изменить в панели",
          head: [
            "Действие",
            "Возможно ли",
            "Как"
          ],
          rows: [
            [
              "Предложить другое фото",
              "да",
              "после подтверждения прав"
            ],
            [
              "Исправить неверный факт",
              "да",
              "предложить правку со ссылкой на источник"
            ],
            [
              "Добавить ссылки на соцсети",
              "да",
              "правка в панели и sameAs на сайте"
            ],
            [
              "Изменить описание из Википедии",
              "косвенно",
              "только через правку статьи Википедии по её правилам"
            ],
            [
              "Удалить панель",
              "нет",
              "Google не удаляет панели по запросу владельца"
            ],
            [
              "Создать панель с нуля",
              "нет",
              "панель формируется автоматически"
            ]
          ]
        }
      ]
    },
    {
      id: "lokalnaya",
      title: "Knowledge Panel и профиль компании",
      tocLabel: "Локальный бизнес",
      blocks: [
        {
          type: "p",
          text: "Часто путают панель знаний и карточку локального бизнеса. Для кафе, магазина или салона справа в выдаче показывается блок с адресом, часами работы, отзывами и маршрутом. Внешне он похож на Knowledge Panel, но формируется из профиля компании в Google (Google Business Profile), а не из Knowledge Graph. Управлять им проще: владелец создаёт и подтверждает профиль сам и напрямую редактирует данные."
        },
        {
          type: "p",
          text: "У крупного бренда может быть и то, и другое: панель знаний по запросу названия бренда и локальные карточки по запросам конкретных филиалов. В России аналогичную роль для локального поиска играют Яндекс Бизнес и карточки организаций в Яндекс Картах."
        }
      ]
    },
    {
      id: "english",
      title: "Краткая памятка на английском для международных команд",
      tocLabel: "English",
      blocks: [
        {
          type: "p",
          text: "Если сайт или бренд работает на зарубежных рынках, с панелью знаний часто занимаются англоязычные специалисты. Ниже — короткая памятка на английском с основными терминами, которые встречаются в справке Google и профильных статьях."
        },
        {
          type: "p",
          text: "A knowledge panel is an information box that appears in Google Search results when people search for an entity — a person, a company, a brand, an organization, a place or a creative work. The panel is generated automatically from the Knowledge Graph, Google's database of facts about entities and the connections between them. Google gets this information from many sources across the web, including Wikipedia, Wikidata, official websites, licensed data and structured data such as Schema.org markup."
        },
        {
          type: "p",
          text: "You cannot create a knowledge panel yourself, and you cannot pay Google to show one. What you can do is help Google understand your entity: make an About page with clear facts, add Organization or Person schema with name, logo, url and sameAs links, keep the same brand name and description on every social profile, and earn mentions on trusted websites and news sources."
        },
        {
          type: "p",
          text: "When a panel already appears, the person or company it represents can claim it. Click the button at the bottom of the panel, sign in with a Google account and verify your identity through an official profile, for example a website in Search Console, a YouTube channel or social media accounts. Once verified, you can suggest edits to the photo, description, social links and other facts. Google reviews each edit and may reject changes that other sources do not support. Anyone can also send feedback about a panel without verification."
        },
        {
          type: "p",
          text: "For local businesses, the box on the right side of the results usually comes from the Google Business Profile, not from the Knowledge Graph. In that case, the owner can create and manage the business profile directly, add photos, update opening hours and reply to reviews."
        },
        {
          type: "p",
          text: "Why does this matter? A knowledge panel gives your brand more visibility on the first screen of the results, shows users which website is official and helps people find your contact details and social profiles. How long does it take to get one? There is no fixed time: Google needs to see enough consistent information first. Who can claim a panel? Only the person or organization it is about, or an official representative. Does it help rankings? Not directly, but it builds trust and makes your brand easier to find."
        },
        {
          type: "p",
          text: "A simple checklist that many SEO blogs and tools recommend: check whether you already have a panel, find all the places where your brand is listed online, make your details consistent on every platform, add structured data to your site, provide clear facts on the About page, and use free tools from Google to monitor how your brand appears in search. Featured snippets and AI Overviews may also use the same entity data, so consistent content helps all of these features at once."
        },
        {
          type: "p",
          text: "What can go wrong? Sometimes the panel shows an old logo, a wrong photo or facts about another company with the same name. In that case, claim the panel if you can and suggest edits, update the data on your own site and profiles first, and fix the source that Google uses, for example Wikidata. If you have not claimed the panel yet, click Feedback and explain which details are wrong. Changes do not appear at once: Google needs to check them against other sources before the panel is updated."
        },
        {
          type: "table",
          caption: "Английские термины по теме панели знаний",
          head: [
            "Термин",
            "Перевод",
            "Значение"
          ],
          rows: [
            [
              "knowledge panel",
              "панель знаний",
              "блок с фактами о сущности в выдаче"
            ],
            [
              "Knowledge Graph",
              "граф знаний",
              "база данных Google о сущностях и связях"
            ],
            [
              "entity",
              "сущность",
              "объект: человек, компания, место, произведение"
            ],
            [
              "claim / get verified",
              "подтвердить права",
              "получить доступ к управлению панелью"
            ],
            [
              "suggest edits",
              "предложить правки",
              "изменить фото, описание, ссылки"
            ],
            [
              "sameAs",
              "то же самое",
              "свойство Schema.org со ссылками на официальные профили"
            ],
            [
              "Google Business Profile",
              "профиль компании в Google",
              "источник карточки локального бизнеса"
            ],
            [
              "People also search for",
              "люди также ищут",
              "блок связанных сущностей в панели"
            ]
          ]
        }
      ]
    },
    {
      id: "yandex",
      title: "Аналог в Яндексе",
      tocLabel: "Яндекс",
      blocks: [
        {
          type: "p",
          text: "У Яндекса похожая функция называется объектным ответом. По запросам о известных людях, компаниях, фильмах, городах Яндекс показывает справа от выдачи карточку с фото, кратким описанием и фактами. Данные берутся из собственной базы знаний Яндекса, которую он наполняет из Википедии, справочников, сайтов и других источников. Для организаций Яндекс показывает карточку из Яндекс Бизнеса с адресом, телефоном и отзывами."
        }
      ]
    },
    {
      id: "seo",
      title: "Зачем Knowledge Panel нужна в SEO",
      tocLabel: "Значение",
      blocks: [
        {
          type: "p",
          text: "Панель знаний не влияет напрямую на позиции сайта, но сильно влияет на то, как бренд выглядит в поиске. По брендовым запросам она занимает большую часть первого экрана, показывает официальный сайт и соцсети и вытесняет вниз сторонние ресурсы, в том числе негативные отзывы. Это важно для репутации и для [E-E-A-T](/slovar/e-e-a-t/): Google лучше понимает, кто стоит за сайтом."
        },
        {
          type: "p",
          text: "С другой стороны, панель усиливает [zero-click поиск](/slovar/zero-click-poisk/): пользователь получает ответ прямо в выдаче и может не перейти на сайт. Для информационных запросов это означает меньше переходов, но для брендовых — дополнительную видимость и доверие."
        },
        {
          type: "ul",
          items: [
            "Пытаются создать панель вручную или через платные «гарантированные» услуги",
            "Используют разные названия компании на сайте, в соцсетях и справочниках",
            "Не добавляют разметку Organization и ссылки sameAs на официальном сайте",
            "Пишут рекламную статью о себе в Википедии без соблюдения правил",
            "Не подтверждают права на существующую панель и не следят за ошибками в ней"
          ],
          style: "mistakes"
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
          text: "Снимок Wordstat снят 07.12.2026, Россия, все регионы, все устройства. За период 03.11.2026 – 02.12.2026 «knowledge panel» набрал 16 обращений. За период 06.11.2026 – 06.12.2026 формулировки «knowledge panel google» и «панель знаний google» обращений не набрали. Тема интересует в основном специалистов, которые работают с брендовой выдачей Google."
        }
      ]
    }
  ],
  modules: {
    id: "knowledge-panel-titlo",
    title: "Какие инструменты Титло помогают, когда вы укрепляете бренд в поиске",
    intro: "Панель знаний появляется у сущностей, о которых поиск уверенно знает. Сайт — главный официальный источник этих знаний.",
    items: [
      {
        slug: "audit-sajta",
        title: "Аудит сайта",
        text: "Проверяет микроразметку и технические ошибки официального сайта."
      },
      {
        slug: "monitoring-pozicii-sayta",
        title: "Мониторинг позиций",
        text: "Показывает, как сайт ранжируется по брендовым запросам."
      },
      {
        slug: "analiz-teksta",
        title: "Анализ текста",
        text: "Помогает сделать страницу «О компании» полной и понятной поисковику."
      }
    ]
  },
  related: [
    "Knowledge Graph",
    "Энтити",
    "JSON-LD",
    "Zero-click поиск",
    "E-E-A-T",
    "Мобильная выдача"
  ],
  takeaways: [
    "Knowledge Panel — блок с фактами о сущности в выдаче Google.",
    "Данные берутся из Knowledge Graph: Википедия, Wikidata, официальные сайты, лицензированные источники.",
    "Создать панель вручную нельзя, но можно подтвердить права и предлагать правки.",
    "Шансы повышают разметка Organization или Person, единые профили и упоминания в авторитетных источниках.",
    "Карточка локального бизнеса формируется из профиля компании, а не из Knowledge Graph."
  ],
  faq: [
    {
      q: "Что такое Knowledge Panel простыми словами?",
      a: "Это карточка справа в выдаче Google с фото, описанием и фактами о человеке, компании, бренде или месте."
    },
    {
      q: "Можно ли создать панель знаний самому?",
      a: "Нет. Google формирует её автоматически. Можно только повысить шансы и подтвердить права на существующую."
    },
    {
      q: "Как изменить информацию в панели?",
      a: "Подтвердить права через ссылку в панели и предложить правки. Без подтверждения можно отправить отзыв."
    },
    {
      q: "Откуда берётся описание в панели?",
      a: "Чаще всего из Википедии; остальные факты — из Knowledge Graph, официального сайта и других источников."
    },
    {
      q: "Есть ли аналог в Яндексе?",
      a: "Да, объектный ответ: карточка с фактами справа от выдачи по запросам о известных объектах."
    }
  ],
  datePublished: "2026-12-07",
  dateModified: "2026-12-07"
};
