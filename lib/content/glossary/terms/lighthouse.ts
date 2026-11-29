import type { GlossaryTerm } from "../types";

/**
 * Бриф: кабинет #432 «Lighthouse».
 * Google MSK TOP-20, history TBD, запрос «google lighthouse», 19.11.2026.
 */
export const LIGHTHOUSE: GlossaryTerm = {
  slug: "lighthouse",
  term: "Lighthouse",
  aliases: [
    "google lighthouse",
    "lighthouse",
    "лайтхаус",
    "lighthouse seo",
    "google lighthouse online"
  ],
  categoryId: "tekhnicheskiy-seo-i-indeksatsiya",
  h1: "Google Lighthouse: что это за инструмент, как запустить проверку и как читать отчёт по скорости и SEO",
  seoTitle: "Google Lighthouse: как проверить сайт, категории отчёта, метрики производительности и SEO-аудит",
  seoDescription: "Lighthouse — бесплатный инструмент Google с открытым кодом для проверки качества веб-страниц: производительности, доступности, рекомендуемых практик и базового SEO. Как запустить его в Chrome DevTools, PageSpeed Insights и из командной строки, какие метрики он показывает и как правильно интерпретировать баллы.",
  short: "Google Lighthouse — бесплатный инструмент с открытым исходным кодом, который проверяет веб-страницу и выдаёт отчёт с баллами по нескольким категориям: производительность, доступность, рекомендуемые практики и SEO. Его можно запустить во вкладке Lighthouse в Chrome DevTools, через PageSpeed Insights или из командной строки. Lighthouse даёт лабораторные данные: тест в контролируемых условиях, который помогает найти проблемы, но не заменяет данные реальных пользователей.",
  definition: "Lighthouse — автоматизированный инструмент аудита веб-страниц, разработанный Google и распространяемый с открытым исходным кодом. Он загружает страницу в браузере Chrome с заданными параметрами устройства и сети, выполняет набор проверок и формирует отчёт: баллы от 0 до 100 по категориям, значения метрик, список проблем и рекомендации по исправлению.",
  sections: [
    {
      id: "chto-takoe",
      title: "Что такое Google Lighthouse простыми словами",
      tocLabel: "Определение",
      blocks: [
        {
          type: "p",
          text: "Lighthouse — это автоматический проверяющий для веб-страниц. Вы даёте ему адрес, он открывает страницу в браузере, замеряет, как быстро она загружается, проверяет разметку, доступность и типичные технические ошибки, а затем показывает отчёт с баллами и списком того, что можно улучшить."
        },
        {
          type: "p",
          text: "Название переводится как «маяк». Инструмент встроен в браузер Chrome, лежит в основе лабораторной части PageSpeed Insights и доступен как отдельная программа для командной строки. Код открыт, поэтому Lighthouse используют и в сторонних сервисах мониторинга."
        },
        {
          type: "callout",
          variant: "important",
          text: "Lighthouse показывает лабораторные данные: результат одного теста на эмулированном устройстве. Реальные пользователи могут видеть сайт быстрее или медленнее, поэтому для оценки Core Web Vitals важнее полевые данные."
        },
        {
          type: "flow",
          caption: "Как Lighthouse проверяет страницу",
          steps: [
            {
              label: "Адрес",
              note: "вы указываете URL и выбираете мобильное или десктопное устройство"
            },
            {
              label: "Загрузка",
              note: "страница открывается в Chrome с эмуляцией устройства и сети"
            },
            {
              label: "Замеры",
              note: "собираются метрики загрузки и данные о ресурсах"
            },
            {
              label: "Проверки",
              note: "выполняются аудиты по каждой категории"
            },
            {
              label: "Отчёт",
              note: "баллы, метрики, проблемы и рекомендации"
            }
          ]
        }
      ]
    },
    {
      id: "kategorii",
      title: "Категории отчёта Lighthouse",
      tocLabel: "Категории",
      blocks: [
        {
          type: "p",
          text: "Отчёт состоит из нескольких категорий, по каждой выставляется балл от 0 до 100. Цвет балла подсказывает, насколько всё хорошо."
        },
        {
          type: "table",
          caption: "Категории проверки Lighthouse",
          head: [],
          rows: [
            [
              "Категория",
              "Что проверяет",
              "Пример проверки"
            ],
            [
              "Производительность",
              "скорость загрузки и отзывчивость",
              "LCP, CLS, общее время блокировки"
            ],
            [
              "Доступность",
              "удобство для людей с ограничениями",
              "контраст текста, подписи к изображениям"
            ],
            [
              "Рекомендуемые практики",
              "безопасность и современные стандарты",
              "HTTPS, ошибки в консоли"
            ],
            [
              "SEO",
              "базовая готовность страницы к индексации",
              "title, description, мета-тег viewport, код ответа"
            ],
            [
              "Цвет балла",
              "от 0 до 49 — красный, от 50 до 89 — оранжевый, от 90 до 100 — зелёный",
              "ориентир для быстрой оценки"
            ]
          ],
          textOnly: true,
          note: "Раньше в отчёте была категория PWA для прогрессивных веб-приложений, в новых версиях её убрали."
        }
      ],
      subsections: [
        {
          title: "Метрики производительности",
          blocks: [
            {
              type: "p",
              text: "Балл производительности складывается из нескольких лабораторных метрик с разными весами: First Contentful Paint, Largest Contentful Paint, Total Blocking Time, Cumulative Layout Shift и Speed Index. INP в лабораторном тесте не измеряется, потому что для него нужны действия реального пользователя; его косвенно отражает Total Blocking Time."
            },
            {
              type: "table",
              caption: "Метрики производительности в Lighthouse",
              head: [],
              rows: [
                [
                  "Метрика",
                  "Что показывает"
                ],
                [
                  "First Contentful Paint",
                  "когда появился первый контент"
                ],
                [
                  "Largest Contentful Paint",
                  "когда отрисован самый крупный элемент первого экрана"
                ],
                [
                  "Total Blocking Time",
                  "сколько времени основной поток был заблокирован скриптами"
                ],
                [
                  "Cumulative Layout Shift",
                  "насколько смещался макет при загрузке"
                ],
                [
                  "Speed Index",
                  "как быстро заполняется видимая часть экрана"
                ]
              ],
              textOnly: true,
              note: "Веса метрик меняются от версии к версии Lighthouse, поэтому баллы разных версий не всегда сравнимы."
            }
          ]
        }
      ]
    },
    {
      id: "seo",
      title: "Lighthouse и SEO",
      tocLabel: "SEO",
      blocks: [
        {
          type: "p",
          text: "Категория SEO в Lighthouse проверяет только базовые вещи: есть ли title и description, корректен ли код ответа, не закрыта ли страница от индексации, есть ли мета-тег viewport, правильно ли оформлены ссылки и атрибуты hreflang. Высокий балл означает, что на странице нет грубых технических ошибок, но ничего не говорит о качестве контента, ссылках или соответствии запросу."
        },
        {
          type: "table",
          caption: "Что Lighthouse может и не может сказать о SEO",
          head: [],
          rows: [
            [
              "Может",
              "Не может"
            ],
            [
              "найти отсутствующие title и description",
              "оценить, насколько текст отвечает на запрос"
            ],
            [
              "заметить запрет индексации",
              "показать позиции сайта в поиске"
            ],
            [
              "проверить мета-тег viewport",
              "оценить ссылочный профиль"
            ],
            [
              "найти ссылки без понятного текста",
              "сравнить страницу с конкурентами"
            ],
            [
              "проверить код ответа страницы",
              "проверить весь сайт за один запуск"
            ]
          ],
          textOnly: true,
          note: "Балл SEO в Lighthouse не является оценкой поисковой системы."
        },
        {
          type: "callout",
          variant: "mistake",
          text: "Частая ошибка — добиваться сотни баллов любой ценой. Разница между 90 и 100 в производительности редко заметна пользователям, а усилия на последние баллы лучше потратить на контент и реальные метрики."
        }
      ]
    },
    {
      id: "metriki-podrobno",
      title: "Метрики производительности: что означают значения",
      tocLabel: "Метрики",
      blocks: [
        {
          type: "p",
          text: "Каждая метрика в отчёте окрашена по значению: зелёный цвет означает хороший результат, оранжевый — средний, красный — плохой. Границы заданы по рекомендациям web.dev для мобильного профиля. Если метрика красная, не пытайтесь «поднять балл» вслепую: сначала поймите, что именно она измеряет и какая часть загрузки отвечает за задержку."
        },
        {
          type: "table",
          caption: "Значения метрик Lighthouse для мобильного профиля",
          head: [],
          rows: [
            [
              "Метрика",
              "Хорошо",
              "Плохо",
              "Частые причины плохого значения"
            ],
            [
              "First Contentful Paint",
              "до 1,8 секунды",
              "больше 3 секунд",
              "медленный сервер, редиректы, блокирующие CSS и скрипты, шрифты"
            ],
            [
              "Largest Contentful Paint",
              "до 2,5 секунды",
              "больше 4 секунд",
              "тяжёлое главное изображение, поздняя загрузка, медленный сервер"
            ],
            [
              "Total Blocking Time",
              "до 200 миллисекунд",
              "больше 600 миллисекунд",
              "тяжёлый JavaScript, сторонние скрипты, длинные задачи"
            ],
            [
              "Cumulative Layout Shift",
              "до 0,1",
              "больше 0,25",
              "изображения без размеров, реклама, шрифты, вставляемые блоки"
            ],
            [
              "Speed Index",
              "до 3,4 секунды",
              "больше 5,8 секунды",
              "медленная отрисовка видимой части страницы"
            ]
          ],
          textOnly: true,
          note: "Lighthouse измеряет метрики в лаборатории, поэтому значения отличаются от значений реальных пользователей. Для оценки сайта поисковой системой используют только полевые данные."
        }
      ],
      subsections: [
        {
          title: "Total Blocking Time и длинные задачи",
          blocks: [
            {
              type: "p",
              text: "Total Blocking Time суммирует время, на которое основной поток браузера блокировался длинными задачами между первой отрисовкой и моментом, когда страница стала интерактивной. Задача считается длинной, если она выполняется дольше пятидесяти миллисекунд; в сумму входит только превышение этого порога. Пока основной поток занят, страница не отвечает на нажатия. Чаще всего блокировку вызывают большие пакеты JavaScript, обработка данных на клиенте и сторонние скрипты. Решения: разделить код на части, отложить второстепенные скрипты, убрать ненужные библиотеки и вынести тяжёлую работу в веб-воркеры."
            }
          ]
        },
        {
          title: "Largest Contentful Paint и главное изображение",
          blocks: [
            {
              type: "p",
              text: "Отчёт Lighthouse показывает, какой элемент стал самым крупным, и разбивает LCP на части: время до первого байта, задержку загрузки ресурса, время загрузки и задержку отрисовки. Это помогает понять, где потеряна основная часть времени. Если большая часть времени уходит на загрузку изображения, его нужно сжать, выбрать подходящий формат и размер, повысить приоритет через fetchpriority и не загружать лениво. Если долго ждёт сервер, нужно ускорять ответ. Если изображение находится в CSS или создаётся скриптом, браузер узнаёт о нём поздно, и его лучше вынести в обычный тег img в HTML."
            }
          ]
        },
        {
          title: "Cumulative Layout Shift и стабильность макета",
          blocks: [
            {
              type: "p",
              text: "CLS суммирует неожиданные сдвиги элементов в видимой части страницы. Типичные причины — изображения и видео без указанных размеров, рекламные блоки и баннеры, которые добавляются сверху уже отрисованного контента, и веб-шрифты, которые заменяют запасной шрифт при другой ширине букв. Для исправления задавайте атрибуты width и height или свойство aspect-ratio, резервируйте место под рекламу и динамические блоки, а при использовании шрифтов подбирайте похожий запасной шрифт."
            }
          ]
        }
      ]
    },
    {
      id: "english-lh",
      title: "Google Lighthouse: key points in English",
      tocLabel: "English",
      blocks: [
        {
          type: "p",
          text: "Lighthouse is an open-source, automated tool for improving the quality of web pages. You can run it against any web page, public or requiring authentication. It has audits for performance, accessibility, best practices and SEO. You can run Lighthouse in Chrome DevTools, from the command line, as a Node module, or via PageSpeed Insights. You give Lighthouse a URL to audit, it runs a series of tests against the page, and then it generates a report on how well the page did. From there, use the failing audits as indicators on how to improve the page."
        },
        {
          type: "table",
          caption: "Lighthouse in short",
          head: [],
          rows: [
            [
              "Question",
              "Answer"
            ],
            [
              "Who makes it",
              "the Chrome team at Google, as an open-source project on GitHub"
            ],
            [
              "What it needs",
              "Chrome and, for the command line, Node"
            ],
            [
              "What it produces",
              "a report with scores from 0 to 100 and a list of audits"
            ],
            [
              "How to run it",
              "in Chrome DevTools, from the CLI, as a Node module or in PageSpeed Insights"
            ],
            [
              "What it measures",
              "performance, accessibility, best practices and SEO"
            ],
            [
              "What it does not show",
              "real user data, rankings or backlinks"
            ]
          ],
          textOnly: true,
          note: "Use the extension or DevTools for a quick check, and the command line and Lighthouse CI to test the site automatically after every change."
        },
        {
          type: "p",
          text: "To start in Chrome, open the page, open DevTools, go to the Lighthouse tab, choose the device and the categories, and click the button to generate the report. To run it from the terminal, install the package with npm and run the command with the URL of your page. You can save the result as an HTML or JSON file and share it with your team. Many developers also add the audit to the build process, so a drop of the score fails the build."
        },
        {
          type: "p",
          text: "The report is built from audits. Each audit has a title, a description and a result. Opportunities show how much time you can save, and diagnostics give extra information about the page. The passed audits are collapsed at the bottom of the report, so you can check what the page already does well."
        },
        {
          type: "p",
          text: "A good score does not mean that the site is perfect. Lighthouse checks only a limited set of rules, runs one load in one environment, and cannot measure how useful the content is. Use it to find the technical problems, test fixes quickly, and combine it with field data, Search Console and your own analytics."
        }
      ]
    },
    {
      id: "spros",
      title: "Что показывает Wordstat по теме Lighthouse",
      tocLabel: "Спрос",
      blocks: [
        {
          type: "p",
          text: "По данным Wordstat за 23.10–21.11.2026 запрос «google lighthouse» набрал 101 показ, в том числе «google lighthouse online» — 6. Короткий «lighthouse» набрал 13 321 показ, но это слово означает «маяк» и встречается в названиях брендов, игр и песен. Запрос «lighthouse seo» за 26.10–26.11.2026 набрал 7 показов."
        }
      ]
    },
    {
      id: "chastye-voprosy",
      title: "Частые вопросы о Lighthouse",
      tocLabel: "Вопросы"
    }
  ],
  modules: {
    id: "lighthouse-titlo",
    title: "Чем Титло поможет в техническом аудите",
    intro: "Lighthouse проверяет одну страницу за раз; для всего сайта нужен отдельный обход.",
    items: [
      {
        slug: "audit-sajta",
        title: "Аудит сайта",
        text: "Находит технические ошибки на страницах сайта."
      },
      {
        slug: "http-headers",
        title: "HTTP-заголовки",
        text: "Показывает код ответа и заголовки сервера для страницы."
      }
    ]
  },
  related: [
    "PageSpeed Insights",
    "Core Web Vitals",
    "LCP",
    "CLS",
    "FCP",
    "INP",
    "TTFB",
    "Скорость загрузки как фактор",
    "Технический аудит",
    "Мета-тег viewport"
  ],
  takeaways: [
    "Lighthouse — бесплатный инструмент Google с открытым кодом для аудита веб-страниц.",
    "Отчёт включает категории производительности, доступности, рекомендуемых практик и SEO.",
    "Запустить проверку можно в Chrome DevTools, PageSpeed Insights или из командной строки.",
    "Lighthouse даёт лабораторные данные, которые не заменяют данные реальных пользователей.",
    "Высокий балл SEO означает отсутствие грубых технических ошибок, но не гарантирует позиций."
  ],
  faq: [
    {
      q: "Что такое Google Lighthouse?",
      a: "Это бесплатный инструмент с открытым кодом, который проверяет веб-страницу и выдаёт отчёт по производительности, доступности, рекомендуемым практикам и SEO."
    },
    {
      q: "Как запустить Lighthouse?",
      a: "Откройте страницу в Chrome, нажмите F12, перейдите на вкладку Lighthouse и запустите анализ. Также можно использовать PageSpeed Insights."
    },
    {
      q: "Чем Lighthouse отличается от PageSpeed Insights?",
      a: "PageSpeed Insights использует Lighthouse для лабораторного теста и дополнительно показывает полевые данные реальных пользователей."
    },
    {
      q: "Почему баллы Lighthouse меняются при каждом запуске?",
      a: "Результат зависит от нагрузки на компьютер, сеть и сервер, поэтому значения колеблются. Лучше запускать проверку несколько раз."
    },
    {
      q: "Влияет ли балл Lighthouse на позиции в поиске?",
      a: "Напрямую нет. Поисковики учитывают реальные показатели удобства страниц, а балл Lighthouse — лабораторная оценка."
    }
  ],
  datePublished: "2026-11-27",
  dateModified: "2026-11-27"
};
