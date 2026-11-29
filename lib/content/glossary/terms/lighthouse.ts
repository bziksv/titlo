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
      id: "zapusk",
      title: "Как запустить проверку Lighthouse",
      tocLabel: "Запуск",
      blocks: [
        {
          type: "p",
          text: "Есть несколько способов, и для большинства задач хватает первых двух."
        },
        {
          type: "ul",
          items: [
            "В Chrome DevTools: откройте страницу, нажмите F12, перейдите на вкладку Lighthouse и запустите анализ",
            "В PageSpeed Insights: введите адрес страницы, и сервис покажет отчёт Lighthouse вместе с полевыми данными",
            "Из командной строки: установите Lighthouse через npm и запускайте проверки скриптами",
            "В системах непрерывной интеграции: Lighthouse CI проверяет страницы при каждом изменении кода"
          ],
          style: "check"
        },
        {
          type: "p",
          text: "Проверка в DevTools удобна для страниц, закрытых авторизацией, и для локальной разработки. PageSpeed Insights удобнее, когда нужно сразу увидеть и лабораторный тест, и данные реальных пользователей."
        },
        {
          type: "callout",
          variant: "tip",
          text: "Запускайте проверку в режиме инкогнито или в чистом профиле браузера: расширения могут замедлить страницу и исказить результат."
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
      id: "rezhimy",
      title: "Режимы Lighthouse и профили устройств",
      tocLabel: "Режимы",
      blocks: [
        {
          type: "p",
          text: "Lighthouse умеет проверять страницу в трёх режимах. Они отвечают на разные вопросы, поэтому важно выбрать подходящий, прежде чем сравнивать результаты. Режим навигации (navigation) загружает страницу с нуля и даёт полный отчёт: это основной режим для оценки скорости загрузки. Режим временного диапазона (timespan) записывает то, что происходит на странице, пока вы с ней работаете: нажимаете кнопки, прокручиваете список, открываете меню. Он нужен, чтобы увидеть сдвиги макета и блокировки основного потока после загрузки. Снимок состояния (snapshot) анализирует страницу в её текущем виде, например с открытым окном или заполненной формой, и подходит для проверки доступности."
        },
        {
          type: "table",
          caption: "Режимы проверки",
          head: [],
          rows: [
            [
              "Режим",
              "Что анализирует",
              "Для чего подходит"
            ],
            [
              "Navigation",
              "загрузку страницы с начала",
              "оценка производительности, SEO и рекомендуемых практик"
            ],
            [
              "Timespan",
              "работу страницы за выбранный период",
              "поиск причин сдвигов и задержек после действий пользователя"
            ],
            [
              "Snapshot",
              "текущее состояние страницы",
              "проверка доступности открытых окон, меню и форм"
            ],
            [
              "Мобильный профиль",
              "эмуляция смартфона и медленной сети",
              "основной сценарий, на который ориентируются при оценке"
            ],
            [
              "Десктопный профиль",
              "эмуляция компьютера и быстрой сети",
              "дополнительная проверка, значения метрик получаются лучше"
            ]
          ],
          textOnly: true,
          note: "Для сравнения версий сайта используйте один режим, один профиль и одно и то же окружение, иначе разница в баллах покажет не изменения сайта, а изменения условий теста."
        }
      ],
      subsections: [
        {
          title: "Как складывается балл производительности",
          blocks: [
            {
              type: "p",
              text: "Итоговый балл производительности — это взвешенное среднее оценок отдельных метрик. В Lighthouse десятой версии наибольший вес у Total Blocking Time — 30 процентов, у Largest Contentful Paint и Cumulative Layout Shift — по 25 процентов, у First Contentful Paint и Speed Index — по 10 процентов. Значения метрик переводятся в оценки по кривым, построенным по данным реальных сайтов, а затем объединяются. Поэтому небольшое улучшение у плохого результата повышает балл заметнее, чем такое же улучшение у уже хорошего."
            },
            {
              type: "table",
              caption: "Веса метрик в Lighthouse десятой версии",
              head: [],
              rows: [
                [
                  "Метрика",
                  "Вес в баллах",
                  "Что отражает"
                ],
                [
                  "Total Blocking Time",
                  "30 процентов",
                  "насколько долго скрипты блокируют реакцию страницы"
                ],
                [
                  "Largest Contentful Paint",
                  "25 процентов",
                  "скорость появления главного содержимого"
                ],
                [
                  "Cumulative Layout Shift",
                  "25 процентов",
                  "стабильность макета"
                ],
                [
                  "First Contentful Paint",
                  "10 процентов",
                  "скорость появления первого контента"
                ],
                [
                  "Speed Index",
                  "10 процентов",
                  "как быстро заполняется видимая часть страницы"
                ]
              ],
              textOnly: true,
              note: "В отчёте есть калькулятор баллов: он показывает, как изменится итог при заданных значениях метрик. Метрика INP в лабораторном тесте навигации не измеряется, вместо неё используют TBT."
            }
          ]
        }
      ]
    },
    {
      id: "komandnaya-stroka",
      title: "Lighthouse из командной строки и в автоматизации",
      tocLabel: "CLI",
      blocks: [
        {
          type: "p",
          text: "Консольная версия нужна, когда проверку надо повторять: по расписанию, для десятков страниц или при каждой публикации. Для запуска требуется Node.js. Lighthouse устанавливают через менеджер пакетов npm, после чего запускают командой lighthouse с адресом страницы. Результат можно сохранить в виде страницы HTML или файла JSON, который удобно обрабатывать скриптами и загружать в системы мониторинга."
        },
        {
          type: "table",
          caption: "Основные команды и параметры",
          head: [],
          rows: [
            [
              "Команда или параметр",
              "Что делает"
            ],
            [
              "npm install -g lighthouse",
              "устанавливает Lighthouse глобально"
            ],
            [
              "lighthouse https://example.com --view",
              "запускает проверку и открывает отчёт в браузере"
            ],
            [
              "--preset=desktop",
              "включает десктопный профиль вместо мобильного"
            ],
            [
              "--only-categories=seo",
              "проверяет только выбранную категорию, например SEO"
            ],
            [
              "--output=json --output-path=./report.json",
              "сохраняет результат в файл JSON"
            ],
            [
              "--chrome-flags=\"--headless\"",
              "запускает Chrome без окна, удобно для серверов"
            ]
          ],
          textOnly: true,
          note: "Параметры меняются от версии к версии, поэтому сверяйтесь со справкой команды lighthouse --help и с документацией проекта на GitHub."
        },
        {
          type: "p",
          text: "Для постоянного контроля используют Lighthouse CI. Он запускает проверки при каждом изменении кода, сравнивает результаты с предыдущими и может остановить публикацию, если балл упал ниже заданного порога. Для этого настраивают утверждения (assertions) и бюджеты производительности: допустимый размер скриптов, изображений и число запросов. Так контроль скорости становится частью обычной разработки, а не разовой проверкой перед запуском сайта."
        }
      ]
    },
    {
      id: "dostupnost",
      title: "Доступность и рекомендуемые практики",
      tocLabel: "Остальные категории",
      blocks: [
        {
          type: "p",
          text: "Категории доступности и рекомендуемых практик не влияют на ранжирование напрямую, но показывают проблемы, которые ухудшают впечатление от сайта и его надёжность. Проверки доступности находят изображения без alt, элементы управления без подписей, низкий контраст текста, неправильные атрибуты ARIA и ошибки в порядке заголовков. Категория рекомендуемых практик (Best practices) проверяет, используется ли HTTPS, нет ли ошибок в консоли браузера, нет ли устаревших API, правильно ли заданы пропорции изображений и указана ли кодировка документа."
        },
        {
          type: "table",
          caption: "Что проверяют остальные категории",
          head: [],
          rows: [
            [
              "Категория",
              "Типичные находки",
              "Что исправить"
            ],
            [
              "Доступность",
              "низкий контраст текста, кнопки без подписи",
              "изменить цвета, добавить текстовую подпись или атрибут aria-label"
            ],
            [
              "Доступность",
              "изображения без alt",
              "добавить краткое описание содержимого"
            ],
            [
              "Рекомендуемые практики",
              "смешанное содержимое на странице с HTTPS",
              "загружать все ресурсы по защищённому протоколу"
            ],
            [
              "Рекомендуемые практики",
              "ошибки JavaScript в консоли",
              "исправить скрипты или убрать ненужные"
            ],
            [
              "Рекомендуемые практики",
              "неправильные пропорции изображений",
              "задать width и height в соответствии с оригиналом"
            ],
            [
              "Рекомендуемые практики",
              "уязвимые версии сторонних библиотек",
              "обновить библиотеки"
            ]
          ],
          textOnly: true,
          note: "Автоматическая проверка доступности находит только часть проблем. Полную оценку нужно дополнять ручной проверкой с клавиатурой и программой экранного чтения."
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
      id: "audit-sayta",
      title: "Как использовать Lighthouse в аудите сайта",
      tocLabel: "Аудит",
      blocks: [
        {
          type: "p",
          text: "Lighthouse проверяет одну страницу за запуск, а сайт состоит из шаблонов. Поэтому для аудита выбирают репрезентативные страницы: главную, категорию, карточку или статью, страницу поиска по сайту, страницу с формой. Их проверяют на мобильном профиле и сравнивают с конкурентами. Результаты фиксируют в таблице и расставляют приоритеты по влиянию на пользователей и трудозатратам."
        },
        {
          type: "steps",
          items: [
            {
              title: "Составьте список шаблонов",
              text: "выпишите все типы страниц, которые видят пользователи и роботы, и выберите по одной-две страницы каждого типа."
            },
            {
              title: "Запустите проверки",
              text: "выполните тест на мобильном профиле минимум три раза и сохраните отчёты. Для большого списка адресов используйте консольную версию и скрипт-цикл."
            },
            {
              title: "Соберите результаты",
              text: "в одной таблице сведите баллы, значения метрик и главные замечания для каждого шаблона."
            },
            {
              title: "Сопоставьте с полевыми данными",
              text: "откройте PageSpeed Insights и отчёт Core Web Vitals: какие шаблоны реально проблемные для посетителей."
            },
            {
              title: "Расставьте приоритеты",
              text: "сначала исправляйте проблемы, которые повторяются в шаблонах и затрагивают много страниц."
            },
            {
              title: "Проверьте результат",
              text: "после правок повторите тест и через несколько недель посмотрите изменения в полевых данных."
            }
          ]
        },
        {
          type: "table",
          caption: "Пример таблицы результатов аудита",
          head: [],
          rows: [
            [
              "Шаблон",
              "Балл производительности",
              "Главная проблема",
              "Исполнитель"
            ],
            [
              "Главная страница",
              "средний",
              "большое главное изображение",
              "дизайн и разработка"
            ],
            [
              "Страница категории",
              "низкий",
              "много скриптов и тяжёлый список товаров",
              "разработка"
            ],
            [
              "Карточка товара",
              "средний",
              "сдвиги макета при загрузке отзывов",
              "разработка"
            ],
            [
              "Статья блога",
              "высокий",
              "незначительные замечания",
              "контент-менеджер"
            ],
            [
              "Страница контактов",
              "высокий",
              "карта грузится сразу",
              "разработка"
            ]
          ],
          textOnly: true
        }
      ]
    },
    {
      id: "oshibki",
      title: "Типичные ошибки при работе с Lighthouse",
      tocLabel: "Ошибки",
      blocks: [
        {
          type: "p",
          text: "Результаты Lighthouse часто трактуют неправильно: гонятся за баллом, сравнивают разные условия, не учитывают полевые данные. Эти ошибки приводят к лишней работе и не дают роста трафика."
        },
        {
          type: "ul",
          items: [
            "Сравнивать баллы, полученные на разных компьютерах, в разных версиях и в разное время суток",
            "Ориентироваться на один запуск вместо нескольких и не смотреть медиану",
            "Пытаться добиться 100 баллов за счёт удаления полезных функций сайта",
            "Считать, что высокий балл SEO в Lighthouse гарантирует рост позиций в поиске",
            "Игнорировать полевые данные и отчёты Search Console",
            "Проверять только главную страницу и не проверять шаблоны категорий и карточек",
            "Исправлять замечания по порядку, а не по влиянию на пользователей"
          ],
          style: "mistakes"
        }
      ],
      subsections: [
        {
          title: "Что делать вместо этого",
          blocks: [
            {
              type: "p",
              text: "Определите цель: ускорить загрузку, исправить сдвиги макета или устранить технические ошибки. Для каждой цели выберите метрику и страницы, измерьте исходное значение, внесите одно изменение и измерьте снова. Фиксируйте версию Lighthouse, режим, профиль и условия теста. После публикации изменений следите за полевыми данными и за поведением пользователей, а не только за лабораторным баллом."
            }
          ]
        }
      ]
    },
    {
      id: "english-guide",
      title: "How to read a Lighthouse report: a short guide",
      tocLabel: "English guide",
      blocks: [
        {
          type: "p",
          text: "A Lighthouse report starts with four circles that show the scores for performance, accessibility, best practices and SEO. A score from 90 to 100 is good, from 50 to 89 needs improvement, and from 0 to 49 is poor. Below the scores, the report lists the metrics, and then the audits that you can open to see the details: the files that cause the problem, the estimated savings and the explanation of the rule."
        },
        {
          type: "table",
          caption: "Reading the report step by step",
          head: [],
          rows: [
            [
              "Step",
              "What to do",
              "What you learn"
            ],
            [
              "Check the scores",
              "look at the four categories",
              "which area needs the most attention"
            ],
            [
              "Open the metrics",
              "read the values of LCP, TBT, CLS, FCP and Speed Index",
              "which part of the page load is slow"
            ],
            [
              "Filter the audits",
              "choose a metric to show only related audits",
              "which fixes can improve this metric"
            ],
            [
              "Expand an audit",
              "read the details and the list of resources",
              "which files, scripts or images cause the issue"
            ],
            [
              "Fix and test again",
              "change one thing and run the test again",
              "whether the change helped the page"
            ],
            [
              "Save the results",
              "export the report as JSON or share the link",
              "how the score changes between versions"
            ]
          ],
          textOnly: true,
          note: "Run the test several times and compare the median value: a single run can be affected by the network, the CPU and the server."
        },
        {
          type: "p",
          text: "If the performance score is low, start from the largest opportunities. The most common problems are large images, unused JavaScript, render-blocking resources and a slow server response. If the SEO score is low, check the title, the meta description, the status code, the robots rules and the links. If accessibility fails, check the alt text, the color contrast and the labels of buttons and forms. After each change, use the same device settings and the same page, so the results can be compared."
        },
        {
          type: "p",
          text: "Lighthouse is only one part of a technical audit. A search engine does not use the lab score to rank pages, but it does look at real user experience, so the field data and the Core Web Vitals report in Search Console remain the main source of truth for website owners."
        }
      ]
    },
    {
      id: "sravnenie-instrumentov",
      title: "Lighthouse, PageSpeed Insights и данные реальных пользователей",
      tocLabel: "Сравнение",
      blocks: [
        {
          type: "p",
          text: "Lighthouse часто путают с другими инструментами оценки скорости. На деле они отвечают на разные вопросы и дополняют друг друга. Lighthouse — это движок аудита. PageSpeed Insights — веб-сервис, который запускает Lighthouse и добавляет к нему данные Chrome User Experience Report. Отчёт Core Web Vitals в Google Search Console строится только на полевых данных и группирует адреса сайта по состоянию метрик."
        },
        {
          type: "table",
          caption: "Чем отличаются инструменты проверки скорости",
          head: [],
          rows: [
            [
              "Инструмент",
              "Тип данных",
              "Что показывает",
              "Где запускается"
            ],
            [
              "Lighthouse в DevTools",
              "лабораторные",
              "полный отчёт по категориям",
              "в вашем браузере"
            ],
            [
              "Lighthouse в консоли",
              "лабораторные",
              "отчёт в файле HTML или JSON",
              "на вашем компьютере или сервере"
            ],
            [
              "PageSpeed Insights",
              "лабораторные и полевые",
              "отчёт Lighthouse и данные реальных пользователей",
              "на серверах Google"
            ],
            [
              "Chrome User Experience Report",
              "полевые",
              "распределение метрик у реальных пользователей",
              "в данных Chrome"
            ],
            [
              "Core Web Vitals в Search Console",
              "полевые",
              "группы адресов с хорошими и плохими показателями",
              "в кабинете вебмастера"
            ]
          ],
          textOnly: true,
          note: "Если лабораторный и полевой результаты расходятся, доверяйте полевым данным: именно они показывают, как страницу видят посетители."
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
