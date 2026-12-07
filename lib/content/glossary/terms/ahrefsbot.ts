import type { GlossaryTerm } from "../types";

/**
 * Бриф: кабинет #117 «AhrefsBot».
 * Google MSK TOP-20, history 109743, запрос «ahrefsbot», 19.11.2026.
 */
export const AHREFSBOT: GlossaryTerm = {
  slug: "ahrefsbot",
  term: "AhrefsBot",
  aliases: [
    "AhrefsBot",
    "AhrefsBot и SEO-боты",
    "робот Ahrefs",
    "сторонние краулеры",
    "SEO-боты"
  ],
  categoryId: "osnovy-seo-i-poiskovye-sistemy",
  h1: "AhrefsBot и другие SEO-боты: что это за роботы и нужно ли их блокировать",
  seoTitle: "AhrefsBot — что это за бот, зачем он сканирует сайт и как его ограничить или заблокировать",
  seoDescription: "AhrefsBot — краулер сервиса Ahrefs, который собирает данные о страницах и ссылках для SEO-анализа. Чем он отличается от поисковых роботов, какие ещё бывают SEO-боты, как проверить, ограничить или заблокировать их в robots.txt.",
  short: "AhrefsBot — робот SEO-сервиса Ahrefs. Он сканирует сайты, чтобы собирать базу страниц и [обратных ссылок](/slovar/obratnye-ssylki/), считать показатели вроде [Domain Rating](/slovar/domain-rating/) и строить отчёты для пользователей сервиса. Это не поисковый робот: от его визитов позиции в Яндексе и Google не зависят. Похожие краулеры есть у Semrush, Majestic, Moz, Serpstat и других сервисов. AhrefsBot подчиняется [robots.txt](/slovar/robots-txt/) и директиве Crawl-delay, поэтому его можно ограничить или заблокировать без вреда для индексации.",
  definition: "AhrefsBot — веб-краулер сервиса Ahrefs, который обходит сайты для сбора данных о страницах и ссылках. Он относится к сторонним SEO-ботам и не влияет напрямую на индексацию в поисковых системах.",
  sections: [
    {
      id: "chto-takoe",
      title: "Что такое AhrefsBot",
      tocLabel: "Определение",
      blocks: [
        {
          type: "p",
          text: "AhrefsBot — краулер, который принадлежит компании Ahrefs, разработчику одного из крупнейших сервисов для SEO-анализа. Робот ежедневно обходит миллиарды страниц, загружает их и сохраняет данные о ссылках, тексте, заголовках и кодах ответа. На основе этой базы пользователи Ahrefs смотрят ссылочный профиль любого сайта, ищут доноров, анализируют конкурентов и проводят аудит."
        },
        {
          type: "p",
          text: "По объёму сканирования AhrefsBot долго входил в число самых активных роботов в интернете — его визиты заметны в логах почти любого сайта. Поэтому вопрос «ahrefsbot что это» обычно задают администраторы, которые увидели в логах незнакомого бота и хотят понять, опасен ли он, нужен ли он сайту и стоит ли его блокировать."
        }
      ]
    },
    {
      id: "otlichie",
      title: "Чем SEO-бот отличается от поискового робота",
      tocLabel: "Отличие",
      blocks: [
        {
          type: "p",
          text: "Поисковые роботы вроде YandexBot и Googlebot собирают страницы для индекса поисковой системы. Если закрыть им доступ, сайт пропадёт из выдачи. Сторонние SEO-боты работают на сервисы аналитики: они строят базы ссылок и страниц, которые потом продают пользователям. Их визиты не помогают ранжированию и не нужны для индексации, но и вреда обычно не приносят, если не создают лишней нагрузки."
        },
        {
          type: "table",
          caption: "Поисковые роботы и SEO-боты",
          head: [
            "Тип робота",
            "Примеры",
            "Что будет при блокировке"
          ],
          rows: [
            [
              "Поисковый робот",
              "YandexBot, Googlebot, Bingbot",
              "страницы выпадут из поиска"
            ],
            [
              "SEO-бот сервиса ссылок",
              "AhrefsBot, SemrushBot, MJ12bot, DotBot",
              "сайт и его ссылки не попадут в базы сервисов"
            ],
            [
              "SEO-краулер для аудита",
              "Screaming Frog, Netpeak Spider",
              "аудит сайта по собственному запросу не сработает"
            ],
            [
              "ИИ-краулер",
              "GPTBot, ClaudeBot, PerplexityBot",
              "контент не будет использоваться в ответах ИИ"
            ],
            [
              "Поддельный бот",
              "парсер под чужим user-agent",
              "ничего не изменится, нагрузка снизится"
            ]
          ],
          note: "У Ahrefs есть и второй робот — AhrefsSiteAudit. Он заходит, когда владелец сайта или его подрядчик запускает аудит в Ahrefs."
        }
      ]
    },
    {
      id: "user-agent",
      title: "Как AhrefsBot представляется сайту",
      tocLabel: "User-agent",
      blocks: [
        {
          type: "p",
          text: "В логах робот виден по строке user-agent вида Mozilla/5.0 (compatible; AhrefsBot/7.0; +http://ahrefs.com/robot/). Версия в строке меняется, но имя AhrefsBot остаётся. На странице ahrefs.com/robot компания публикует описание робота, список IP-диапазонов и инструкции, как ограничить его обход. Проверка IP по этому списку помогает отличить настоящего робота от подделки: имя AhrefsBot, как и имена поисковых роботов, иногда используют парсеры."
        }
      ]
    },
    {
      id: "zachem",
      title: "Зачем AhrefsBot заходит на сайт",
      tocLabel: "Зачем",
      blocks: [
        {
          type: "p",
          text: "Робот собирает данные, которые пользователи сервиса видят в отчётах: какие страницы есть на сайте, на какие страницы ведут ссылки, какие ссылки исходят с сайта, какие у них анкоры и атрибуты. Если ваш сайт ссылается на другой ресурс, эта ссылка попадёт в профиль того сайта в Ahrefs. Если на вас ссылаются, Ahrefs учтёт это в вашем Domain Rating и списке доноров."
        },
        {
          type: "p",
          text: "Отсюда практический вывод. Если вы сами пользуетесь Ahrefs для анализа своего сайта, блокировка робота ухудшит качество данных: часть страниц и ссылок пропадёт из отчётов. Если сайт вам не нужно показывать в сторонних базах — например, это сеть сателлитов или PBN, — владельцы часто закрывают SEO-ботов, чтобы конкуренты не видели ссылочную схему. Сама по себе блокировка поисковые системы не беспокоит."
        }
      ]
    },
    {
      id: "blokirovka",
      title: "Как ограничить или заблокировать AhrefsBot",
      tocLabel: "Блокировка",
      blocks: [
        {
          type: "p",
          text: "AhrefsBot выполняет правила robots.txt. Для полного запрета достаточно блока User-agent: AhrefsBot с директивой Disallow: /. Чтобы только снизить нагрузку, используют Crawl-delay — в отличие от Google, Ahrefs эту директиву учитывает. Можно закрыть отдельные разделы, оставив робота на основных страницах. Изменения вступают в силу после того, как робот перечитает robots.txt, обычно в течение суток."
        },
        {
          type: "flow",
          caption: "Как навести порядок с SEO-ботами",
          steps: [
            {
              label: "Посмотрите логи сервера",
              note: "какие боты заходят и сколько запросов делают"
            },
            {
              label: "Проверьте подлинность",
              note: "сверьте IP с опубликованными списками сервисов"
            },
            {
              label: "Решите, какие боты нужны",
              note: "например, данные Ahrefs полезны, если вы им пользуетесь"
            },
            {
              label: "Задайте правила в robots.txt",
              note: "Disallow для лишних ботов или Crawl-delay для нагрузки"
            },
            {
              label: "Блокируйте подделки на сервере",
              note: "по IP или через защиту в CDN"
            }
          ]
        },
        {
          type: "ul",
          items: [
            "Блокируют все незнакомые боты и случайно закрывают поисковых роботов",
            "Пишут общий Disallow для всех роботов вместо отдельного блока для AhrefsBot",
            "Блокируют робота по user-agent и не замечают, что нагрузку создаёт подделка",
            "Ждут, что блокировка AhrefsBot повлияет на позиции в Яндексе и Google",
            "Закрывают SEO-ботов на собственном сайте и потом не видят его ссылки в отчётах"
          ],
          style: "mistakes"
        },
        {
          type: "callout",
          variant: "tip",
          text: "Если нагрузка от SEO-ботов заметна, начните с Crawl-delay и закрытия тяжёлых разделов с фильтрами. Полная блокировка нужна редко."
        }
      ]
    },
    {
      id: "nagruzka",
      title: "Какую нагрузку создают SEO-боты",
      tocLabel: "Нагрузка",
      blocks: [
        {
          type: "p",
          text: "Для небольших сайтов на хорошем хостинге визиты AhrefsBot почти незаметны. Проблемы начинаются на крупных каталогах с тысячами фильтров и параметров: робот может делать сотни запросов в минуту, если сервер быстро отвечает. На слабом сервере это замедляет сайт для пользователей и поисковых роботов. Тогда помогает ограничение скорости, закрытие параметрических URL и кеширование."
        },
        {
          type: "p",
          text: "Важно смотреть на общую картину бот-трафика. Кроме AhrefsBot, на сайт приходят SemrushBot, MJ12bot, DotBot, BLEXBot, PetalBot, роботы ИИ-сервисов и многочисленные парсеры. Вместе они иногда дают больше запросов, чем живые посетители. В аналитике такие визиты обычно отфильтрованы, поэтому реальную нагрузку видно только в логах сервера и в панели хостинга или CDN."
        }
      ]
    },
    {
      id: "dokumentatsiya",
      title: "Что пишет о роботе сам Ahrefs",
      tocLabel: "Документация",
      blocks: [
        {
          type: "p",
          text: "Описание робота на сайте Ahrefs составлено на английском. Компания пишет, что AhrefsBot is a web crawler that powers the database for Ahrefs and Yep: то есть один и тот же crawler собирает данные и для SEO-сервиса, и для поисковой системы Yep. Там же сказано, что the bot follows robots.txt rules, а владелец сайта может use Crawl-delay to control the crawl rate или block the bot from all pages. Если вы хотите verify the request, Ahrefs предлагает check the IP address по опубликованному списку. В FAQ документации есть короткие ответы: the bot is active every day, it never ignores robots.txt rules, any changes take effect automatically within 24 hours, а для abuse-обращений указан email поддержки. Про impact на сервер сказано, что crawler adapts to server behavior и снижает скорость, если сайт отвечает медленно."
        },
        {
          type: "p",
          text: "Чтобы быстрее разбираться в такой документации и в настройках хостинга или CDN, полезно знать основные английские термины. Они встречаются в справке Ahrefs, Cloudflare, Semrush и в логах сервера."
        },
        {
          type: "table",
          caption: "Английские термины в документации SEO-ботов",
          head: [
            "Термин",
            "Перевод",
            "Где встречается"
          ],
          rows: [
            [
              "web crawler",
              "веб-краулер, робот",
              "описание любого бота"
            ],
            [
              "user agent string",
              "строка user-agent",
              "логи сервера, robots.txt"
            ],
            [
              "crawl rate, crawl-delay",
              "скорость обхода, пауза между запросами",
              "настройки нагрузки"
            ],
            [
              "allow, disallow",
              "разрешить, запретить",
              "правила robots.txt"
            ],
            [
              "block the bot",
              "заблокировать робота",
              "инструкции по блокировке"
            ],
            [
              "verify the IP",
              "проверить IP-адрес",
              "защита от поддельных ботов"
            ],
            [
              "backlink index, database",
              "индекс ссылок, база данных",
              "описание сервиса"
            ],
            [
              "site audit",
              "аудит сайта",
              "робот AhrefsSiteAudit"
            ],
            [
              "rate limits",
              "ограничения частоты запросов",
              "хостинг, CDN, firewall"
            ],
            [
              "documentation, frequently asked questions",
              "документация, частые вопросы",
              "справка сервиса"
            ],
            [
              "privacy policy, legal",
              "политика конфиденциальности, правовая информация",
              "подвал сайта сервиса"
            ]
          ]
        }
      ]
    },
    {
      id: "primery",
      title: "Примеры правил robots.txt для SEO-ботов",
      tocLabel: "Примеры правил",
      blocks: [
        {
          type: "p",
          text: "Правила для ботов пишут отдельными блоками: строка User-agent с именем робота и под ней директивы. Ниже — типичные варианты, которые встречаются в англоязычных гайдах вида «how to block AhrefsBot» и «how to control crawler access to your website»."
        },
        {
          type: "table",
          caption: "Типовые правила для AhrefsBot и других SEO-ботов",
          head: [
            "Задача",
            "Правило в robots.txt",
            "Что получится"
          ],
          rows: [
            [
              "Закрыть весь сайт для Ahrefs",
              "User-agent: AhrefsBot, Disallow: /",
              "робот не будет сканировать ни одной страницы"
            ],
            [
              "Снизить нагрузку",
              "User-agent: AhrefsBot, Crawl-delay: 10",
              "пауза 10 секунд между запросами"
            ],
            [
              "Закрыть фильтры и поиск",
              "User-agent: AhrefsBot, Disallow: /search/ и /filter/",
              "робот обходит только основные страницы"
            ],
            [
              "Закрыть аудит сторонних людей",
              "User-agent: AhrefsSiteAudit, Disallow: /",
              "чужой Site Audit в Ahrefs не сработает"
            ],
            [
              "Закрыть SemrushBot",
              "User-agent: SemrushBot, Disallow: /",
              "сайт не попадёт в новые данные Semrush"
            ],
            [
              "Закрыть MJ12bot и DotBot",
              "отдельные блоки с Disallow: /",
              "Majestic и Moz перестанут обновлять данные"
            ]
          ]
        },
        {
          type: "p",
          text: "В англоязычных источниках эти советы обычно звучат так: «this bot can be blocked in robots.txt», «use the Crawl-delay rule to reduce server load», «check the IP to verify the request», «blocking SEO tools does not affect your rankings in search». Смысл везде одинаковый: SEO crawler — это инструмент сбора data о web pages и backlink profile, а не часть поискового index. Блокировка такого бота меняет только то, какой content и какие link увидят пользователи SEO tools, но не traffic из поиска."
        }
      ]
    },
    {
      id: "server",
      title: "Блокировка на уровне сервера и CDN",
      tocLabel: "Сервер",
      blocks: [
        {
          type: "p",
          text: "Если бот не выполняет robots.txt или это подделка, правила переносят на сервер. В nginx запросы с нужным user-agent отклоняют условием в конфигурации, в Apache — через .htaccess. В Cloudflare и других CDN есть WAF и bot detection: там можно блокировать по IP, ограничивать bandwidth и частоту запросов, а для известных ботов включить управляемые правила по default. Списки IP-адресов Ahrefs публикует и в формате JSON, что удобно для автоматического обновления правил firewall."
        },
        {
          type: "p",
          text: "Для живых данных сервис предлагает бесплатный набор Ahrefs Webmaster Tools: после подтверждения сайта в нём доступны Site Audit и Site Explorer для собственного ресурса. Остальные инструменты — Keywords Explorer, Rank Tracker, API и отчёты по конкурентам — работают в платном account. Все они берут данные из того же индекса, поэтому полная блокировка робота делает эти отчёты по вашему сайту бесполезными."
        }
      ]
    },
    {
      id: "yep",
      title: "Ahrefs и поисковая система Yep",
      tocLabel: "Yep",
      blocks: [
        {
          type: "p",
          text: "В 2022 году Ahrefs запустил собственную поисковую систему Yep с моделью распределения дохода: часть выручки от рекламы компания обещала делить с владельцами сайтов, контент которых показывается в выдаче. Индекс Yep строится на данных того же AhrefsBot. Поэтому формально блокировка робота убирает сайт не только из отчётов SEO-сервиса, но и из небольшого поисковика. Для российского трафика это не имеет значения: доля Yep ничтожна, а основной поисковый трафик дают Яндекс и Google."
        },
        {
          type: "p",
          text: "Для владельца сайта важно другое: ни Ahrefs, ни Yep не передают данные о сайте в Яндекс или Google и не влияют на ранжирование в них. Поисковые системы строят свои индексы своими роботами и сами оценивают ссылки. Показатели Ahrefs — Domain Rating, URL Rating, оценка трафика — это внутренние метрики сервиса, полезные для анализа, но не факторы поиска."
        }
      ]
    },
    {
      id: "logi",
      title: "Как найти AhrefsBot в логах сервера",
      tocLabel: "Логи",
      blocks: [
        {
          type: "p",
          text: "Найти визиты робота проще всего в access-логах веб-сервера. Достаточно отфильтровать строки, в которых user-agent содержит AhrefsBot, и посчитать запросы по дням и разделам сайта. Если робот делает тысячи запросов к страницам фильтров с параметрами, это повод закрыть такие URL в robots.txt для всех SEO-ботов. Если запросы идут с IP, которых нет в списке Ahrefs, это подделка, и её стоит блокировать на сервере или в CDN."
        }
      ]
    },
    {
      "id": "english-summary",
      "title": "AhrefsBot in brief: summary for English-speaking teams",
      "tocLabel": "Summary in English",
      "blocks": [
        {
          "type": "p",
          "text": "AhrefsBot is a web crawler operated by Ahrefs, a company that builds tools for SEO and link analysis. The bot visits websites to collect pages and links, and the data it gathers is used to build the Ahrefs link index, the reports that site owners and marketers see in the tool, and the index of the Yep search engine. Ahrefs publishes details about the robot on its own website: how it identifies itself, which IP ranges it uses and how to control it. The robot follows robots.txt rules, so a website owner can allow it, limit it or stop it."
        },
        {
          "type": "p",
          "text": "How do you know that a request really comes from AhrefsBot? Check the user agent string in your server logs, then verify the IP address against the list that Ahrefs publishes, or use a reverse DNS lookup. Many security services such as Cloudflare treat AhrefsBot as a known, verified bot. Fake bots often use the same name, so the user agent alone is not enough to trust a visitor. If your logs show a large number of requests from addresses that are not on the list, you are dealing with a scraper, not with Ahrefs."
        },
        {
          "type": "ul",
          "style": "check",
          "items": [
            "To reduce the crawl rate, add a Crawl-delay rule for User-agent: AhrefsBot in robots.txt",
            "To stop crawling of a section, add a Disallow rule for that path; to block the whole site, use Disallow: /",
            "Changes in robots.txt are picked up on the next visit, so the effect is not instant",
            "AhrefsSiteAudit is a different bot: it runs when a site owner starts an audit of their own website in Ahrefs",
            "Blocking AhrefsBot does not affect Google or Yandex rankings; it only means your site data in Ahrefs reports will be less complete"
          ]
        },
        {
          "type": "p",
          "text": "Should you block it? For most websites the answer is no: the crawl load is small, and the data helps you and other marketers see your backlinks and content. It makes sense to limit the bot when the server is weak, when the site is large and the logs show many hits per second, or when you do not want competitors to see your link profile in third-party tools. In that case, throttle first, monitor the logs for a few days, and block only if the load stays high."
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
          text: "Снимок Wordstat снят 07.12.2026, Россия, все регионы, все устройства. Запрос «ahrefsbot» за период 03.11.2026 – 02.12.2026 набрал 30 обращений. «ahrefsbot что это» за 06.11.2026 – 06.12.2026 — 2 обращения, «сторонние seo боты» — 0. Спрос очень узкий: его вводят администраторы и вебмастера, которые увидели робота в логах и решают, что с ним делать."
        }
      ]
    }
  ],
  modules: {
    id: "ahrefsbot-titlo",
    title: "Какие инструменты Титло помогают разобраться с ботами и обходом сайта",
    intro: "Сначала смотрят, какие роботы реально заходят и какие страницы получают, затем — не страдает ли от нагрузки поисковый обход.",
    items: [
      {
        slug: "audit-sajta",
        title: "Аудит сайта",
        text: "Проверяет robots.txt, коды ответа и страницы, закрытые от обхода."
      },
      {
        slug: "analiz-teksta",
        title: "Анализ текста",
        text: "Показывает, какой текст получают роботы на странице."
      },
      {
        slug: "monitoring-pozicii-sayta",
        title: "Мониторинг позиций",
        text: "Помогает убедиться, что изменения в правилах для ботов не задели позиции."
      }
    ]
  },
  related: [
    "Поисковый робот",
    "Бот-трафик",
    "robots.txt",
    "Обратные ссылки",
    "Domain Rating",
    "Лог-файлы сервера"
  ],
  takeaways: [
    "AhrefsBot — краулер SEO-сервиса Ahrefs, а не поисковой системы.",
    "Он собирает данные о страницах и ссылках для отчётов и Domain Rating.",
    "Блокировка AhrefsBot не влияет на позиции в Яндексе и Google.",
    "Робот выполняет robots.txt и учитывает Crawl-delay.",
    "Похожие боты есть у Semrush, Majestic, Moz и других сервисов."
  ],
  faq: [
    {
      q: "AhrefsBot — это вредоносный бот?",
      a: "Нет. Это робот известного SEO-сервиса. Он не взламывает сайты, а только загружает страницы, как обычный краулер."
    },
    {
      q: "Нужно ли блокировать AhrefsBot?",
      a: "Обычно нет. Ограничивать стоит, если он создаёт заметную нагрузку или вы не хотите показывать ссылки сайта в сторонних базах."
    },
    {
      q: "Повлияет ли блокировка AhrefsBot на SEO?",
      a: "На позиции в поисковых системах — нет. Но данные о сайте в Ahrefs станут неполными."
    },
    {
      q: "Как заблокировать AhrefsBot?",
      a: "Добавить в robots.txt блок User-agent: AhrefsBot и Disallow: /. Для снижения нагрузки достаточно Crawl-delay."
    },
    {
      q: "Как понять, что это настоящий AhrefsBot?",
      a: "Сверить IP из лога со списком, который Ahrefs публикует на странице робота."
    }
  ],
  datePublished: "2026-12-07",
  dateModified: "2026-12-07"
};
