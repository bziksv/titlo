import type { GlossaryTerm } from "../types";

/**
 * Бриф: кабинет #540 «Domain Authority».
 * Google MSK TOP-20, history 108602, запрос «domain authority», 19.11.2026.
 */
export const DOMAIN_AUTHORITY: GlossaryTerm = {
  slug: "domain-authority",
  term: "Domain Authority",
  aliases: [
    "Domain Authority",
    "DA",
    "Domain Authority Moz",
    "DA Moz"
  ],
  categoryId: "ssylki-i-vneshnyaya-optimizatsiya",
  h1: "Domain Authority: что это за метрика Moz и чем она не является",
  seoTitle: "Domain Authority Moz: что значит показатель DA, как его читают и чем он отличается от Domain Rating",
  seoDescription: "Domain Authority — метрика Moz по шкале примерно от нуля до ста, которая сравнивает силу домена в ссылочном профиле. Это не фактор Google, не Domain Rating Ahrefs и не гарантия позиций.",
  short: "Domain Authority, часто сокращают как DA, — метрика компании Moz. Она оценивает, насколько домен выглядит сильным по ссылочным данным Moz, и выводится по относительной шкале примерно от 0 до 100. Domain Authority не является фактором ранжирования Google и не равен [Domain Rating](/slovar/domain-rating/) Ahrefs: это разные шкалы и разные базы ссылок. Высокий DA не обещает топ, а низкий не доказывает «бан». Это сравнительный индикатор для ссылочной работы, а не оценка качества страницы и не «официальный балл поиска».",
  definition: "Domain Authority (DA) — метрика компании Moz, которая по относительной шкале примерно от 0 до 100 сравнивает ссылочную силу домена в модели Moz. Это не фактор ранжирования Google и не [Domain Rating](/slovar/domain-rating/) Ahrefs: у шкал разные базы и разные формулы.",
  sections: [
    {
      id: "chto-takoe",
      title: "Что такое Domain Authority",
      tocLabel: "Определение",
      blocks: [
        {
          type: "p",
          text: "Domain Authority — прогноз Moz того, как часто домен может рассчитывать на видимость в поиске относительно других доменов в их модели. Балл считают по ссылочным признакам из индекса Moz: количество и качество входящих доменов, характер профиля и связанные сигналы. Шкала относительная: «вырасти с 20 до 30» и «вырасти с 70 до 80» — разная сложность, потому что вверху шкалы места меньше."
        },
        {
          type: "p",
          text: "В интерфейсах и статьях метрику называют Domain Authority, Moz DA, website authority в широком смысле. Сама цифра всегда привязана к базе и формуле Moz на дату расчёта. Если инструмент показывает «authority» без подписи Moz, это уже может быть другая шкала. Поэтому в протоколах лучше писать полное имя Domain Authority и источник, а не голое «DA 45»."
        }
      ]
    },
    {
      id: "chem-ne-yavlyaetsya",
      title: "Чем Domain Authority не является",
      tocLabel: "Чем не является",
      blocks: [
        {
          type: "p",
          text: "Google не публикует Domain Authority и не использует балл Moz как фактор ранжирования. Страница ранжируется по множеству сигналов, и сторонний score их не заменяет. Не стоит также ставить знак равенства между DA и [трастом](/slovar/trast-sayta/) в широком смысле: траст — размытое рабочее слово, DA — конкретная метрика одного сервиса."
        },
        {
          type: "p",
          text: "[Domain Rating](/slovar/domain-rating/) Ahrefs решает похожую задачу — сравнить ссылочную силу домена — но считается по другой базе и другой шкале. У одного сайта DA и DR часто расходятся, и это нормально. Переносить цели «довести DA до такого-то числа» из отчёта Ahrefs бессмысленно. Не путают метрику и с возрастом домена, ИКС, количеством страниц в индексе и позицией по одному запросу."
        },
        {
          type: "p",
          text: "Чекеры Website Authority удобны, чтобы быстро взглянуть на число и связанные домены, но страница инструмента — не доказательство качества сайта. Тонкий домен с удачными ссылками может получить высокий балл, сильный полезный проект в новой нише — более скромный."
        },
        {
          type: "table",
          caption: "Как не перепутать похожие шкалы и ярлыки",
          head: [
            "Имя",
            "Чья метрика",
            "Как читать"
          ],
          rows: [
            [
              "Domain Authority",
              "Moz",
              "относительный балл ссылочной силы домена в модели Moz"
            ],
            [
              "Domain Rating",
              "Ahrefs",
              "похожая задача, другая база и другая шкала"
            ],
            [
              "«Website authority» без источника",
              "разные инструменты",
              "сначала уточнить, какой сервис считает число"
            ],
            [
              "Траст",
              "рабочий ярлык, не одна формула",
              "не подменять им DA и не наоборот"
            ],
            [
              "Позиции и трафик",
              "поведение в поиске",
              "главный практический результат, который DA не заменяет"
            ]
          ],
          note: "Если в отчёте нужно сравнить домены, подписывают метрику и дату. «У них выше авторитет» без имени шкалы почти ничего не значит."
        }
      ]
    },
    {
      id: "kak-ispolzovat",
      title: "Как пользоваться баллом без самообмана",
      tocLabel: "Как пользоваться",
      blocks: [
        {
          type: "flow",
          caption: "Как читать Domain Authority в работе",
          steps: [
            {
              label: "Зафиксируйте источник и дату балла",
              note: "Moz DA, а не «просто authority»"
            },
            {
              label: "Сравнивайте домены внутри одной ниши и одной шкалы",
              note: "не ставьте цель «как у глобального медиа»"
            },
            {
              label: "Смотрите тренд и ссылочный профиль, а не одно число",
              note: "новые, потерянные и сомнительные размещения важнее скачка на пункт"
            },
            {
              label: "Не покупайте ссылки ради роста DA",
              note: "накрутка шкалы не равна пользе для поиска и для людей"
            },
            {
              label: "Рядом держите позиции, индекс и качество страниц",
              note: "иначе отчёт превращается в спор о калькуляторе"
            }
          ]
        },
        {
          type: "p",
          text: "Балл полезен как грубый ориентир: новый домен против известного отраслевого сайта, динамика после потери крупного донора, сравнение конкурентов в одной выдаче. Он плохо подходит как KPI «поднять DA на N пунктов за месяц». Формула и индекс Moz обновляются, поэтому число может измениться даже без ваших действий."
        },
        {
          type: "p",
          text: "Для страниц у Moz есть и отдельные метрики уровня URL, но в разговоре «domain authority» почти всегда про домен целиком. Сильная внутренняя страница всё равно нуждается в содержании, внутренних ссылках и соответствии запросу: доменный балл её не «вытягивает» автоматически."
        }
      ]
    },
    {
      id: "oshibki",
      title: "Какие ошибки делают с Domain Authority",
      tocLabel: "Ошибки",
      blocks: [
        {
          type: "ul",
          items: [
            "Считают DA официальным фактором Google",
            "Приравнивают его к Domain Rating и переносят цели с одной шкалы на другую",
            "Ставят KPI только по росту балла и покупают любые ссылки, лишь бы число подросло",
            "Сравнивают молодой локальный сайт с мировым медиа и делают вывод, что «нас никогда не будет в поиске»",
            "Объясняют любой спад позиций падением DA на один пункт"
          ],
          style: "mistakes"
        },
        {
          type: "callout",
          variant: "important",
          text: "Domain Authority можно использовать как вспомогательное сравнение доменов. Решения о ссылках, контенте и технике принимают по фактам профиля и поведению в поиске, а не по желанию «дотянуть шкалу»."
        }
      ]
    },
    {
      id: "kak-chitat-shkalu",
      title: "How to read a Domain Authority score without myths",
      tocLabel: "Как читать шкалу",
      blocks: [
        {
          type: "p",
          text: "Moz Domain Authority is a comparative score, not a promise that the site will win search ranking. Tools and free website authority checkers can show the number, related linking domains and some backlink stats, but they do not replace a look at the actual link profile and at the pages that should rank. If two sites in the same niche have a similar DA, the better content, the clearer site structure and the more useful page can still get more visibility. A higher score is harder to get near the top of the scale, because the metric is relative."
        },
        {
          type: "p",
          text: "This is why goals like “we must get DA 70 this quarter” are usually poor. You can use the number to compare a new domain with known competitors, or to see whether a large loss of backlinks moved the metric. You cannot use it as the only KPI of link building quality. Good placements still have to make sense for people: relevant mentions, working links, pages that are worth citing. Buying any link that a checker might like is not a strategy, and it can harm the site."
        },
        {
          type: "p",
          text: "Are Moz DA and other “website authority” scores the same? They are not. Ahrefs Domain Rating, other metrics and informal “trust” labels use different data. A site can look strong in one tool and average in another. When you report the number, write Domain Authority, the date and the source, then show what actually happened to rankings and traffic. How the checker calculated a free snapshot is less important than whether the link profile is clean and the content deserves to rank."
        }
      ]
    },
    {
      id: "tools-and-reports",
      title: "What a checker can and cannot tell you",
      tocLabel: "Что показывает чекер",
      blocks: [
        {
          type: "p",
          text: "A Domain Authority checker can be a convenient first look: it may show the score, some referring domains, and a rough comparison with other sites. It cannot tell you whether a given page deserves to rank, whether the backlinks are still live, or whether the content is better than the page that currently sits above you in search. Use the tool as a snapshot, then open the actual link report and the landing pages."
        },
        {
          type: "p",
          text: "How do teams get into trouble here? They chase a higher number and forget why the links were meant to exist. Good link building is still about relevant mentions and useful content, not about feeding a free metric. If the score moves but rankings and leads do not, the metric is not the story. If the score drops after a cleanup of spammy links, that can even be a healthy change. Can DA help a report? Yes, as one comparative line, dated and labeled as Moz Domain Authority, next to traffic and positions — never instead of them."
        }
      ]
    },
    {
      id: "more-english",
      title: "Why teams still mention Domain Authority in English-language SEO",
      tocLabel: "Почему метрику оставляют по-английски",
      blocks: [
        {
          type: "p",
          text: "Most English-language SEO pages keep the name Domain Authority, talk about Moz, and then explain how to use a checker without treating the score as a Google ranking factor. They are right about that part: you can look at the number, you can compare one site with another, but you cannot get a good result only by chasing a higher DA. The quality of the page, the relevance of the content and the cleanliness of the backlinks still matter more than any single metric."
        },
        {
          type: "p",
          text: "If you need a practical rule, use it like this. Watch the score a few times a year, not every day. When it changes, open the link report and ask what actually happened: a useful mention, a lost domain, a tool refresh, or a batch of spam. This keeps the conversation about the site, not about the free widget on a checker homepage."
        },
        {
          type: "p",
          text: "One more practical line for reports: write the Moz Domain Authority score, the date, and a short note on whether backlinks, content or the checker itself likely moved the number. This is enough for most teams and keeps the metric in its place — a comparison tool, not a substitute for search performance."
        },
        {
          type: "p",
          text: "Search marketing teams also ask whether they should use Semrush, Moz, Ahrefs or another guide to “increase DA”. The honest answer is that no checker and no keywords-only service can improve search engine rankings by lifting one metric. You can watch Domain Authority as a comparative web score, but if you want a better result you still work on the site: content quality, useful pages, and clean links. Which tool you open for a screenshot matters less than whether those pages deserve to rank and whether the contact or service page is actually helpful."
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
          text: "Снимок Wordstat снят 05.12.2026, Россия, все регионы, все устройства. «Domain authority» за период 02.11.2026 – 01.12.2026 — 176 обращений, «da moz» за тот же период — 31, «domain authority moz» за 04.11.2026 – 04.12.2026 — 3. Спрос узкий и в основном англоязычный: в русских текстах метрику обычно оставляют как Domain Authority или DA Moz и сразу поясняют, что это шкала Moz, а не фактор Google и не Domain Rating."
        }
      ]
    }
  ],
  modules: {
    id: "domain-authority-titlo",
    title: "Какие инструменты Титло полезны рядом со ссылочными метриками",
    intro: "Сначала смотрят сам ссылочный профиль и видимость, а баллы сторонних шкал используют только как вспомогательное сравнение.",
    items: [
      {
        slug: "otslezhivanie-ssylok",
        title: "Отслеживание ссылок",
        text: "Помогает увидеть, какие размещения реально появились, пропали или ведут на не те URL, вместо того чтобы спорить только о балле DA."
      },
      {
        slug: "monitoring-pozicii-sayta",
        title: "Мониторинг позиций",
        text: "Нужен, чтобы не принимать изменение Domain Authority за объяснение всех взлётов и падений в выдаче."
      },
      {
        slug: "audit-sajta",
        title: "Аудит сайта",
        text: "Отделяет ссылочные гипотезы от технических и контентных проблем на самом домене."
      }
    ]
  },
  related: [
    "Domain Rating",
    "Траст",
    "Внешняя оптимизация",
    "Вечные ссылки",
    "Возраст домена",
    "Факторы ранжирования"
  ],
  takeaways: [
    "Domain Authority — относительная метрика Moz о ссылочной силе домена, обычно по шкале от нуля до ста.",
    "Это не фактор ранжирования Google и не обещание позиций.",
    "Domain Authority и Domain Rating нельзя считать одним числом: разные сервисы и разные базы.",
    "Балл используют для сравнения и для тренда, а не как единственный KPI ссылочной работы.",
    "В отчётах всегда подписывают источник метрики и дату расчёта."
  ],
  faq: [
    {
      q: "Какой Domain Authority считается хорошим?",
      a: "Абсолютного порога нет. Смотрят ближайших конкурентов в той же нише и регионе. DA «как у крупного медиа» для местного сервиса обычно недостижим и не нужен как цель."
    },
    {
      q: "Почему DA изменился, хотя мы не строили ссылки?",
      a: "Индекс и формула Moz обновляются, меняется и окружение доменов. Число относительное, поэтому может сдвинуться без ваших действий."
    },
    {
      q: "Можно ли «поднять DA» служебными страницами и сетью сайтов?",
      a: "Попытки накрутить шкалу не делают домен полезнее для людей и рискованны для поиска. Если и работать со ссылками, то с понятными размещениями, а не ради калькулятора."
    },
    {
      q: "Нужно ли смотреть DA каждый день?",
      a: "Нет. Для наблюдения достаточно редких срезов и разбора ссылочного профиля. Ежедневные колебания на пункт почти ничего не значат."
    },
    {
      q: "Чем он отличается от Domain Rating?",
      a: "Оба сравнивают ссылочную силу домена, но считаются разными компаниями по разным данным. Расхождение — обычная ситуация, а не ошибка одного из сервисов."
    }
  ],
  datePublished: "2026-12-05",
  dateModified: "2026-12-05"
};
