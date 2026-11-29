import type { GlossaryTerm } from "../types";

/**
 * Бриф: кабинет #422 «Пререндеринг».
 * Google MSK TOP-20, history 104711, запрос «пререндеринг», 19.11.2026.
 */
export const PRERENDERING: GlossaryTerm = {
  slug: "prerendering",
  term: "Пререндеринг",
  aliases: [
    "пререндеринг",
    "prerender",
    "prerendering",
    "предварительный рендеринг",
    "пререндер"
  ],
  categoryId: "tekhnicheskiy-seo-i-indeksatsiya",
  h1: "Пререндеринг: что это, как предварительный рендеринг помогает индексации JavaScript-сайтов и чем он отличается от SSR",
  seoTitle: "Пререндеринг (prerender): что это, виды предварительного рендеринга, динамический рендеринг и SEO",
  seoDescription: "Пререндеринг — подготовка готового HTML страницы заранее, до запроса пользователя или робота. Какие бывают виды пререндеринга, чем он отличается от SSR и рендеринга в браузере, почему Google называет динамический рендеринг временным обходным решением и как выбрать подход для сайта на JavaScript.",
  short: "Пререндеринг — подготовка готового HTML-кода страницы заранее, чтобы браузеру или поисковому роботу не нужно было собирать контент с помощью JavaScript. Чаще всего так решают проблему индексации сайтов на React, Vue и других фреймворках, которые формируют страницу в браузере. Пререндеринг бывает статическим — при сборке сайта — и динамическим, когда роботам отдают отдельную заранее отрисованную версию.",
  definition: "Пререндеринг (prerendering, предварительный рендеринг) — техника, при которой HTML-разметка страницы формируется заранее: при сборке проекта, по расписанию или с помощью безголового браузера, а затем отдаётся клиенту в готовом виде. Термин также используют для функции браузеров, которые заранее загружают и отрисовывают страницу, на которую пользователь, вероятно, перейдёт.",
  sections: [
    {
      id: "chto-takoe",
      title: "Что такое пререндеринг простыми словами",
      tocLabel: "Определение",
      blocks: [
        {
          type: "p",
          text: "Многие современные сайты собираются прямо в браузере: сервер отдаёт почти пустой HTML и набор скриптов, а уже скрипты загружают данные и рисуют страницу. Пользователь этого не замечает, но поисковому роботу приходится выполнять JavaScript, чтобы увидеть контент. Это требует времени и ресурсов, и не всегда проходит без ошибок."
        },
        {
          type: "p",
          text: "Пререндеринг решает задачу заранее. Страница отрисовывается не в момент визита, а раньше, и сохраняется как готовый HTML. Когда приходит робот или пользователь, он сразу получает полноценную страницу с текстом, заголовками и ссылками."
        },
        {
          type: "callout",
          variant: "important",
          text: "Пререндеринг меняет способ доставки страницы, но не её содержание. Робот и пользователь должны видеть один и тот же контент, иначе это может быть расценено как клоакинг."
        },
        {
          type: "flow",
          caption: "Как работает пререндеринг",
          steps: [
            {
              label: "Запуск",
              note: "при сборке сайта или по расписанию запускается отрисовка страниц"
            },
            {
              label: "Безголовый браузер",
              note: "выполняет JavaScript и собирает итоговую страницу"
            },
            {
              label: "Сохранение",
              note: "готовый HTML сохраняется в файлы или кэш"
            },
            {
              label: "Запрос",
              note: "пользователь или робот запрашивает страницу"
            },
            {
              label: "Ответ",
              note: "сервер сразу отдаёт готовый HTML без ожидания скриптов"
            }
          ]
        }
      ]
    },
    {
      id: "vidy",
      title: "Виды пререндеринга",
      tocLabel: "Виды",
      blocks: [
        {
          type: "p",
          text: "Под словом «пререндеринг» понимают несколько разных подходов. Их полезно различать, потому что у них разные последствия для SEO."
        },
        {
          type: "table",
          caption: "Подходы к отрисовке страниц",
          head: [],
          rows: [
            [
              "Подход",
              "Где и когда формируется HTML",
              "Особенности"
            ],
            [
              "Рендеринг на клиенте",
              "в браузере при каждом визите",
              "роботу нужно выполнять JavaScript"
            ],
            [
              "Статический пререндеринг",
              "при сборке проекта",
              "быстро и надёжно, но данные обновляются при новой сборке"
            ],
            [
              "SSR",
              "на сервере при каждом запросе",
              "всегда актуальные данные, нагрузка на сервер"
            ],
            [
              "Динамический рендеринг",
              "роботам отдают заранее отрисованную версию, людям — обычную",
              "обходное решение, требует поддержки двух версий"
            ],
            [
              "Пререндеринг в браузере",
              "браузер заранее готовит вероятную следующую страницу",
              "ускоряет переходы для пользователя, на индексацию не влияет"
            ]
          ],
          textOnly: true,
          note: "Многие фреймворки сочетают подходы: часть страниц собирается статически, часть — на сервере."
        }
      ],
      subsections: [
        {
          title: "Статический пререндеринг",
          blocks: [
            {
              type: "p",
              text: "Генераторы статических сайтов и фреймворки вроде Next.js, Nuxt или Astro умеют создавать HTML для каждой страницы при сборке. Такие страницы быстро отдаются из кэша или CDN и одинаково видны людям и роботам. Подход хорошо подходит для блогов, документации, лендингов и каталогов, которые меняются не каждую минуту."
            }
          ]
        },
        {
          title: "Динамический рендеринг",
          blocks: [
            {
              type: "p",
              text: "При динамическом рендеринге сервер определяет, кто пришёл. Поисковым роботам он отдаёт заранее отрисованную версию из специального сервиса, а людям — обычное приложение на JavaScript. Google в документации называет динамический рендеринг обходным решением, а не рекомендуемым способом, и советует использовать серверный рендеринг, статическую генерацию или гидратацию."
            }
          ]
        }
      ]
    },
    {
      id: "seo",
      title: "Пререндеринг и SEO",
      tocLabel: "Влияние на SEO",
      blocks: [
        {
          type: "p",
          text: "Главная польза пререндеринга для SEO — надёжная индексация. Робот сразу получает текст, заголовки, мета-теги и ссылки и не зависит от того, успешно ли выполнится JavaScript. Это важно и для Google, который умеет рендерить скрипты, но делает это с задержкой, и для других поисковых систем и сервисов, которые выполняют JavaScript хуже."
        },
        {
          type: "table",
          caption: "Проблемы JavaScript-сайтов, которые решает пререндеринг",
          head: [],
          rows: [
            [
              "Проблема",
              "Как помогает пререндеринг"
            ],
            [
              "Робот видит пустую страницу",
              "контент есть в исходном HTML"
            ],
            [
              "Ссылки создаются скриптами",
              "робот находит ссылки без выполнения JavaScript"
            ],
            [
              "Мета-теги подставляются скриптом",
              "title и description есть сразу"
            ],
            [
              "Долгая отрисовка",
              "первый контент появляется быстрее"
            ],
            [
              "Превью в соцсетях не формируется",
              "разметка Open Graph доступна сразу"
            ]
          ],
          textOnly: true,
          note: "Для проверки сравните исходный HTML страницы с отрисованной версией в инструментах для вебмастеров."
        },
        {
          type: "ul",
          items: [
            "Убедитесь, что робот и пользователь получают одинаковый контент",
            "Следите за актуальностью: устаревший кэш показывает старые цены и тексты",
            "Проверяйте коды ответа: несуществующие страницы должны отдавать 404, а не пустой шаблон с кодом 200",
            "Сравнивайте отрисованный HTML в Google Search Console и Яндекс Вебмастере"
          ],
          style: "check"
        },
        {
          type: "callout",
          variant: "mistake",
          text: "Ошибка — отдавать роботам пререндеренную версию с другим текстом или дополнительными ссылками. Это нарушает правила поисковых систем и может быть расценено как клоакинг."
        },
        {
          type: "callout",
          variant: "tip",
          text: "Если сайт только проектируется, проще сразу выбрать фреймворк со статической генерацией или SSR, чем потом добавлять отдельный сервис пререндеринга."
        }
      ]
    },
    {
      id: "ssr-ssg",
      title: "Пререндеринг, SSG и SSR: чем отличаются подходы",
      tocLabel: "Сравнение",
      blocks: [
        {
          type: "p",
          text: "В английской документации встречаются сокращения, которые важно не путать. CSR (client-side rendering) — рендеринг на стороне клиента, когда страницу собирает браузер. SSR (server-side rendering) — рендеринг на стороне сервера: HTML формируется в ответ на каждый запрос. SSG (static site generation) — статическая генерация: все страницы формируются один раз при сборке, а сервер отдаёт готовые файлы. Статический пререндеринг по сути совпадает с SSG, а динамический рендеринг — это отдельная схема, в которой структура сайта остаётся клиентской, а роботам отдают отрисованную копию."
        },
        {
          type: "p",
          text: "Главное различие — момент, в котором появляется HTML страницы. Чем раньше он готов, тем меньше работы остаётся браузеру и роботу, но тем сложнее поддерживать актуальность данных. Поэтому единого лучшего решения нет: выбор зависит от того, как часто меняется содержимое страницы и сколько страниц на сайте."
        },
        {
          type: "table",
          caption: "Какой подход выбрать для сайта",
          head: [],
          rows: [
            [
              "Ситуация",
              "Что подойдёт",
              "Почему"
            ],
            [
              "Блог, документация, лендинги",
              "SSG или статический пререндеринг",
              "содержимое меняется редко, страницы отдаются как обычные файлы"
            ],
            [
              "Каталог с частыми изменениями цен и остатков",
              "SSR или частичная перегенерация",
              "данные должны быть актуальными при каждом запросе"
            ],
            [
              "Личный кабинет за авторизацией",
              "рендеринг на клиенте",
              "индексировать нечего, страницы закрыты от поисковых систем"
            ],
            [
              "Старый сайт на клиентском фреймворке, переписать который нельзя",
              "динамический рендеринг как временная мера",
              "не нужно менять приложение, но придётся поддерживать отдельный сервис"
            ],
            [
              "Сайт на WordPress или другой CMS",
              "обычно отдельный пререндеринг не нужен",
              "HTML формируется на сервере, а скрипты лишь дополняют страницу"
            ]
          ],
          textOnly: true,
          note: "Если сомневаетесь, проверьте исходный HTML: если основной текст страницы в нём уже есть, пререндеринг не требуется."
        }
      ],
      subsections: [
        {
          title: "Какие инструменты умеют готовить страницы заранее",
          blocks: [
            {
              type: "p",
              text: "Большинство современных фреймворков поддерживают предварительную генерацию из коробки. Next.js умеет создавать статические страницы при сборке и статический экспорт всего проекта. Nuxt формирует статический сайт командой generate. Astro по умолчанию отдаёт статический HTML и подключает JavaScript только там, где он нужен. Angular поддерживает пререндеринг маршрутов при сборке приложения. Для проектов без такой поддержки используют сервисы и скрипты, которые открывают страницы в безголовом браузере, например через Puppeteer, и сохраняют итоговую разметку."
            },
            {
              type: "table",
              caption: "Основные способы получить готовый HTML",
              head: [],
              rows: [
                [
                  "Способ",
                  "Когда выполняется",
                  "Что нужно учесть"
                ],
                [
                  "Статический экспорт фреймворка",
                  "при сборке проекта",
                  "после каждого изменения данных нужна новая сборка"
                ],
                [
                  "Серверный рендеринг фреймворка",
                  "при запросе",
                  "растёт нагрузка на сервер, нужен кэш"
                ],
                [
                  "Безголовый браузер",
                  "по расписанию или при запросе",
                  "требует ресурсов, сложнее обновлять кэш"
                ],
                [
                  "Внешний сервис пререндеринга",
                  "при запросе робота",
                  "это платная зависимость, нужно следить за ответом сервиса"
                ],
                [
                  "Инструменты сборки для одностраничных приложений",
                  "при сборке",
                  "подходят для небольшого числа стабильных страниц"
                ]
              ],
              textOnly: true
            }
          ]
        }
      ]
    },
    {
      id: "browser-prerender",
      title: "Пререндеринг в браузере и Speculation Rules",
      tocLabel: "Браузер",
      blocks: [
        {
          type: "p",
          text: "Кроме подготовки HTML на стороне сайта есть пререндеринг в самом браузере. Chrome умеет заранее загрузить страницу, выполнить её скрипты и отрисовать в скрытой вкладке, а когда пользователь переходит по ссылке, мгновенно показать её. Для этого сайт может подсказать браузеру вероятные переходы с помощью Speculation Rules API: на странице размещают блок скрипта с типом speculationrules, где перечислены адреса для предварительной загрузки (prefetch) или для полного пререндеринга (prerender)."
        },
        {
          type: "p",
          text: "Такой пререндеринг не влияет на то, как поисковый робот видит страницу, но улучшает пользовательские метрики: страница открывается почти без ожидания, а значит, лучше показатели скорости, например LCP (Largest Contentful Paint) и CLS (Cumulative Layout Shift). Эти данные входят в Core Web Vitals."
        },
        {
          type: "callout",
          variant: "important",
          text: "Скрипты предварительно отрисованной страницы выполняются до того, как пользователь на неё перешёл. Аналитику и счётчики показов нужно запускать только после активации страницы, иначе визиты будут засчитаны ошибочно. Состояние можно проверить через свойство document.prerendering и событие prerenderingchange."
        },
        {
          type: "p",
          text: "Не стоит включать пререндеринг для всех ссылок подряд: каждая лишняя страница тратит трафик и ресурсы устройства. Обычно выбирают одну-две наиболее вероятные следующие страницы, например карточку товара из списка или следующий шаг оформления."
        }
      ]
    },
    {
      id: "check-prerender",
      title: "Как проверить, что пререндеринг работает",
      tocLabel: "Проверка",
      blocks: [
        {
          type: "p",
          text: "Пререндеринг легко настроить так, что роботу придут пустые или устаревшие страницы, а владелец сайта этого не заметит. Поэтому проверку нужно делать регулярно: после выкладки, после обновления фреймворка и после изменений в CDN или кэше."
        },
        {
          type: "steps",
          items: [
            {
              title: "Откройте исходный код",
              text: "в браузере откройте просмотр исходного кода страницы (не инспектор элементов) и убедитесь, что основной текст, заголовки, ссылки и мета-теги уже есть в HTML."
            },
            {
              title: "Отключите JavaScript",
              text: "временно отключите скрипты в браузере и загрузите страницу: если она остаётся читаемой, готовый HTML работает."
            },
            {
              title: "Проверьте как робот",
              text: "в инструменте проверки URL в Google Search Console посмотрите отрисованный HTML и скриншот, а в Яндекс Вебмастере — ответ сервера для страницы."
            },
            {
              title: "Сравните версии",
              text: "убедитесь, что версия для робота и версия для пользователя совпадают по тексту, ссылкам и разметке."
            },
            {
              title: "Проверьте коды ответа",
              text: "несуществующие страницы должны возвращать код 404, а перенесённые — редирект 301, а не пустой шаблон с кодом 200."
            },
            {
              title: "Проверьте служебные файлы",
              text: "убедитесь, что robots.txt и карта XML доступны роботу, а скрипты, стили CSS и API не закрыты от сканирования."
            }
          ]
        }
      ],
      subsections: [
        {
          title: "Частые причины проблем",
          blocks: [
            {
              type: "p",
              text: "Чаще всего ошибки связаны не с самим пререндерингом, а с тем, как он встроен в сайт. Устаревший кэш показывает старые цены и описания. Динамический рендеринг по ошибке отдаёт роботу страницу-заглушку. Адреса с параметрами и разные версии с HTTPS и без него создают дубли. Сервис пререндеринга не успевает отвечать, и робот получает ошибку сервера. Любая из этих проблем снижает видимость страниц в результатах поиска."
            }
          ]
        }
      ]
    },
    {
      id: "polzovateli",
      title: "Что пререндеринг даёт реальным посетителям",
      tocLabel: "Для посетителей",
      blocks: [
        {
          type: "p",
          text: "Пререндеринг полезен не только поисковым роботам. Посетителю, который открывает страницу в медленной сети или на слабом телефоне, браузер сразу получает готовую разметку и может показать содержимое, не дожидаясь, пока скрипты соберут страницу. Для веб-приложений на JavaScript это часто самое заметное улучшение: первый экран появляется быстрее, а интерактивные элементы подключаются позже. Качество работы стоит оценивать по данным реальных пользователей, а не только по лабораторным проверкам."
        },
        {
          type: "table",
          caption: "Какие показатели меняет пререндеринг",
          head: [],
          rows: [
            [
              "Показатель",
              "Как влияет пререндеринг",
              "Что проверить"
            ],
            [
              "TTFB, время до первого байта",
              "готовый файл из кеша отдаётся быстрее, чем страница, которую сервер собирает заново",
              "время ответа сервера и CDN"
            ],
            [
              "First Contentful Paint",
              "текст и разметка есть в первом ответе",
              "момент появления первого содержимого"
            ],
            [
              "Largest Contentful Paint",
              "главный блок не зависит от загрузки данных после старта скриптов",
              "время отрисовки крупного элемента"
            ],
            [
              "Interaction to Next Paint",
              "зависит от того, сколько работы выполняет гидратация",
              "задержку первых действий посетителя"
            ],
            [
              "Размер HTML",
              "готовая разметка тяжелее пустого шаблона",
              "вес ответа и сжатие"
            ],
            [
              "Cumulative Layout Shift",
              "стабильность зависит от размеров изображений и шрифтов, а не от пререндеринга",
              "сдвиги после загрузки"
            ]
          ],
          textOnly: true
        },
        {
          type: "p",
          text: "Важно помнить, что пререндеринг не ускоряет всё подряд. Если после отправки готовой страницы браузер всё равно загружает большой бандл и долго выполняет скрипты, посетитель увидит текст, но не сможет сразу нажать на кнопку. Поэтому пререндеринг сочетают с разбиением кода, ленивой загрузкой и аккуратной гидратацией."
        }
      ]
    },
    {
      id: "english-speculation",
      title: "Browser prerendering and the Speculation Rules API",
      tocLabel: "English",
      blocks: [
        {
          type: "p",
          text: "Prerendering also has a second meaning that is closer to the user than to the crawler. In Chrome, the browser can load a page that the visitor is likely to open next, run its scripts and render it in a hidden state, then show it at once when the visitor navigates. The page behaves as if it were opened in an invisible background tab, and on navigation that tab replaces the current one, which Chrome calls activation. This guide to browser prerendering explains how it works, how a site can use it and what limits apply."
        }
      ],
      subsections: [
        {
          title: "How Chrome prerenders a page",
          blocks: [
            {
              type: "p",
              text: "A page can be prerendered in four ways, and all of them aim to make the next navigation quicker. Chrome may prerender a page when a person types a URL in the address bar and the browser has high confidence about the destination, when the pointer is held over a bookmark, or when a search engine asks for the results page to be prerendered. The fourth way is available to every site: the Speculation Rules API, which lets a page tell the browser which URLs to prerender. The rules can exist in the HTML or be inserted by JavaScript when the application decides it is needed."
            },
            {
              type: "p",
              text: "If a prerendered page is activated before it has fully loaded, it moves to the foreground and continues loading, so the visitor still gets a head start. APIs that could cause intrusive behavior, such as permission prompts, are not activated in the hidden state and are delayed until the page is activated. Prerendering is only a hint: the browser may choose not to act on it because of user settings, memory usage or other heuristics, so it should be treated as a progressive enhancement."
            }
          ]
        },
        {
          title: "Speculation rules: lists and document rules",
          blocks: [
            {
              type: "p",
              text: "The rules are written as JSON inside a script element with the type speculationrules. A rule can contain a list of URLs, or it can use a where condition that selects links found in the document by href pattern or CSS selector. Document rules are useful for large sites because the browser handles many cases without extra code: a site can match all same-site links and exclude the ones that should never be prerendered, such as a cart action, a login page or any link marked with a class."
            },
            {
              type: "p",
              text: "A rule can also set an eagerness value, which describes when the browser should start the speculation."
            },
            {
              type: "table",
              caption: "Eagerness levels in speculation rules",
              head: [],
              rows: [
                [
                  "Eagerness",
                  "When the speculation starts",
                  "Typical use"
                ],
                [
                  "immediate",
                  "as soon as the rules are observed",
                  "a short list of URLs the next page is almost sure to be"
                ],
                [
                  "eager",
                  "shortly after the user shows interest in a link, for example on a brief hover",
                  "links that are very likely to be opened"
                ],
                [
                  "moderate",
                  "after the pointer rests on a link for about 200 milliseconds, or on pointer down",
                  "a safe default for document rules on content sites"
                ],
                [
                  "conservative",
                  "on pointer down or touch down",
                  "heavy pages or sites where wasted loads are costly"
                ]
              ],
              textOnly: true
            },
            {
              type: "p",
              text: "The default for list rules is immediate, and the default for document rules is conservative. A lightweight static site can afford to speculate more eagerly, while a site with heavy pages and complex architecture should wait for a clearer signal of intent from the user."
            }
          ]
        },
        {
          title: "Prerender, prefetch and NoState Prefetch",
          blocks: [
            {
              type: "p",
              text: "These three terms are often mixed up. A prefetch only downloads the document, without rendering it. A full prerender downloads the page and its resources, runs the scripts and renders everything, which is why it can give an almost instant load. The older link rel=prerender hint was replaced by NoState Prefetch, which fetches the subresources of the next page but does not execute JavaScript, so it improves loading but does not match a full prerender."
            },
            {
              type: "table",
              caption: "Prefetch and prerender compared",
              head: [],
              rows: [
                [
                  "Technique",
                  "What the browser does",
                  "Cost for the user",
                  "Result"
                ],
                [
                  "Prefetch",
                  "fetches the HTML document and keeps it in memory",
                  "low",
                  "faster response, the page is still rendered after navigation"
                ],
                [
                  "NoState Prefetch",
                  "fetches the page and the resources it needs",
                  "low to moderate",
                  "quicker loading, no JavaScript run in advance"
                ],
                [
                  "Prerender",
                  "loads, runs scripts and renders the page in a hidden tab",
                  "higher memory and network use",
                  "near-instant navigation"
                ],
                [
                  "Legacy link rel=prefetch",
                  "downloads a resource into the HTTP cache",
                  "low",
                  "meant for subresources, not for document navigations"
                ],
                [
                  "Prerender until script",
                  "prerenders the page until the first script is found, still an experiment",
                  "moderate",
                  "a step between prefetch and prerender"
                ]
              ],
              textOnly: true
            },
            {
              type: "p",
              text: "Prefetch is often a good first step on the road to prerendering, because it is cheaper and carries a lower risk of side effects from scripts."
            }
          ]
        },
        {
          title: "Limits and conditions in the browser",
          blocks: [
            {
              type: "p",
              text: "Over-speculation has a cost in bandwidth, memory and processor time, both for users and for the site itself, so Chrome places limits on it. Rules with immediate eagerness have the highest limits, up to fifty prefetches and ten prerenders. Rules that depend on user interaction work in a first in, first out order with a small limit: when a new speculation starts after the limit is reached, the oldest one is cancelled and replaced."
            },
            {
              type: "p",
              text: "Chrome also prevents speculation in some conditions, for example when Save-Data is on, when energy saver is enabled, when memory is constrained, when a page is opened in a background tab, or when the preload pages setting is turned off. That setting can be turned off by a browser extension, so a share of visitors will never see a prerendered page. Cross-origin iframes on a prerendered page are not rendered until activation by default."
            }
          ]
        },
        {
          title: "Practical tips for a site",
          blocks: [
            {
              type: "ul",
              items: [
                "Start with a small number of likely next pages, or with document rules and moderate eagerness, and measure the effect before widening the rules.",
                "Exclude URLs with side effects, such as logout, add to cart and any action that changes data on the server.",
                "Delay analytics, ad impressions and other counters until the page is activated, using the document.prerendering property and the prerenderingchange event. Otherwise a visit is counted before the person has seen the page.",
                "Remember that the rules work for full page navigations managed by the browser. A single page app can use them to prerender the application from a previous page, but route changes inside the app cannot be prerendered.",
                "Speculation rules can be delivered in an HTTP header that points to a JSON file with the type application/speculationrules+json. This helps a CDN or a server add the rules without changing the page content.",
                "Requests from a speculation can be recognized on the server by the Sec-Purpose header and tags, so a server or CDN can decide whether to serve them from the cache."
              ]
            }
          ]
        },
        {
          title: "Measuring the effect",
          blocks: [
            {
              type: "p",
              text: "Prerendering can improve Core Web Vitals: the largest contentful paint of an activated page can be close to zero, layout shifts that happen during loading occur before the first view, and interaction to next paint can improve because loading has finished before the visitor interacts. To check that it works, open Chrome DevTools, find the speculative loads panel in the Application tab and look at the status of each rule. In analytics, compare the metrics of prerendered and regular navigations separately, so that the average does not hide the difference."
            },
            {
              type: "callout",
              variant: "important",
              text: "Browser prerendering and the prerendering of HTML for search robots solve different tasks. The first speeds up the next visit of a person and does not change what a crawler receives. The second prepares the finished HTML for crawlers and for visitors who have no JavaScript."
            }
          ]
        }
      ]
    },
    {
      id: "spros",
      title: "Что показывает Wordstat по теме пререндеринга",
      tocLabel: "Спрос",
      blocks: [
        {
          type: "p",
          text: "По данным Wordstat за 23.10–21.11.2026 запрос «пререндеринг» набрал 14 показов, а «prerender» — 66. Запрос «пререндеринг seo» за 26.10–26.11.2026 набрал 1 показ. Тема узкая и интересует в основном разработчиков и технических SEO-специалистов."
        }
      ]
    },
    {
      id: "chastye-voprosy",
      title: "Частые вопросы о пререндеринге",
      tocLabel: "Вопросы"
    }
  ],
  modules: {
    id: "prerendering-titlo",
    title: "Чем Титло поможет проверить отдачу страниц",
    intro: "После настройки пререндеринга важно убедиться, что сервер отдаёт роботу правильный ответ.",
    items: [
      {
        slug: "http-headers",
        title: "HTTP-заголовки",
        text: "Показывает код ответа и заголовки сервера для страницы."
      },
      {
        slug: "proverka-indeksacii",
        title: "Проверка индексации",
        text: "Показывает, какие страницы сайта есть в индексе поисковых систем."
      }
    ]
  },
  related: [
    "SSR",
    "JavaScript SEO",
    "Индексация сайта",
    "Сканирование",
    "Клоакинг",
    "Скорость загрузки как фактор",
    "Кэширование",
    "Core Web Vitals",
    "Техническая оптимизация",
    "Технический аудит"
  ],
  takeaways: [
    "Пререндеринг — подготовка готового HTML страницы заранее, до запроса.",
    "Он помогает индексировать сайты, которые собирают контент с помощью JavaScript.",
    "Статический пререндеринг выполняется при сборке, динамический отдаёт роботам отдельную версию.",
    "Google называет динамический рендеринг обходным решением и рекомендует SSR или статическую генерацию.",
    "Робот и пользователь должны видеть одинаковый контент."
  ],
  faq: [
    {
      q: "Что такое пререндеринг?",
      a: "Это подготовка готового HTML страницы заранее, чтобы браузеру и роботу не нужно было собирать её через JavaScript."
    },
    {
      q: "Чем пререндеринг отличается от SSR?",
      a: "При пререндеринге HTML готовится заранее, при SSR — на сервере в момент каждого запроса."
    },
    {
      q: "Нужен ли пререндеринг для SEO?",
      a: "Нужен, если контент сайта формируется только в браузере. Если сайт уже отдаёт готовый HTML, отдельный пререндеринг не требуется."
    },
    {
      q: "Не будет ли динамический рендеринг клоакингом?",
      a: "Нет, если роботу и пользователю показывается одинаковый контент. Разный контент для робота и человека нарушает правила."
    },
    {
      q: "Что такое пререндеринг в браузере?",
      a: "Это функция браузера, который заранее загружает и отрисовывает страницу, на которую пользователь, вероятно, перейдёт, чтобы переход был мгновенным."
    }
  ],
  datePublished: "2026-11-27",
  dateModified: "2026-11-27"
};
