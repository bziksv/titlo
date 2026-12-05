import type { GlossaryTerm } from "../types";

/**
 * Бриф: кабинет #287 «Mobilegeddon».
 * Google MSK TOP-20, history 108582, запрос «mobilegeddon google», 19.11.2026.
 */
export const MOBILEGEDDON: GlossaryTerm = {
  slug: "mobilegeddon",
  term: "Mobilegeddon",
  aliases: [
    "mobilegeddon",
    "mobilegeddon google",
    "алгоритм mobilegeddon",
    "mobile-friendly update",
    "мобильный алгоритм google 2015"
  ],
  categoryId: "algoritmy-i-apdeyty-google",
  h1: "Mobilegeddon: что это было за обновление Google, как работал Mobile-Friendly Update и что проверять сейчас",
  seoTitle: "Mobilegeddon: что такое Mobile-Friendly Update Google, как он влиял на выдачу и что важно мобильным страницам сегодня",
  seoDescription: "Mobilegeddon — неофициальное имя Mobile-Friendly Update Google 2015 года. Как обновление влияло на мобильную выдачу, чем оно отличается от mobile-first индексации и какие признаки адаптивности проверять сейчас.",
  short: "Mobilegeddon — рыночное имя обновления Google Mobile-Friendly Update. В апреле 2015 года Google начал сильнее учитывать, удобна ли страница на смартфоне, в [мобильной выдаче](/slovar/mobilnaya-vydacha/). Это был не «конец сайтов», а сигнал: если с телефона трудно читать и нажимать, страница слабее конкурирует с удобными. Сегодня ту же линию продолжают [mobile-first индексация](/slovar/mobile-first-indeksatsiya/), [адаптивная вёрстка](/slovar/adaptivnaya-verstka/) и [Page Experience](/slovar/page-experience/), поэтому имя 2015 года полезно как история, а проверять нужно текущую мобильную версию.",
  definition: "Mobilegeddon — неофициальное название Mobile-Friendly Update, которое Google начал раскатывать 21 апреля 2015 года. Обновление повысило роль удобства страницы на мобильном устройстве в мобильном поиске: если текст мелкий, кнопки узкие, а вёрстка не сжимается, документ слабее ранжируется на смартфонах. Это не отдельный «фильтр-наказание» на весь домен и не то же самое, что поздняя mobile-first индексация, хотя обе линии про мобильный поиск.",
  sections: [
    {
      id: "chto-takoe",
      title: "Что такое Mobilegeddon простыми словами",
      tocLabel: "Определение",
      blocks: [
        {
          type: "p",
          text: "Имя Mobilegeddon родилось в отраслевых статьях и новостях как игра вокруг «судного дня» для неудобных мобильных сайтов. Официально Google говорила о Mobile-Friendly Update: с 21 апреля 2015 года в мобильном поиске вырос вес сигнала «страницу удобно открывать на смартфоне». Сайты с нормальной [адаптивной вёрсткой](/slovar/adaptivnaya-verstka/), читаемым текстом и нормальными зонами нажатия получили преимущество в mobile search. Десктопная выдача этим обновлением не переписывалась целиком."
        },
        {
          type: "p",
          text: "Это важно для сегодняшнего чтения старых текстов. Mobilegeddon не уничтожал домены автоматически и не был ручным баном. Это был ranking update: Google сильнее учитывал mobile-friendly сигнал в выдаче для смартфонов. Если сайт уже был удобен на телефоне, «конец света» для него не наступил. Если страница открывалась крошечным десктопным макетом, который нужно масштабировать пальцами, она стала слабее выглядеть именно в мобильном поиске."
        },
        {
          type: "callout",
          variant: "tip",
          text: "Проверяйте не имя обновления, а текущую мобильную страницу: читается ли текст, можно ли нажать кнопку, не перекрывает ли всплывающий слой весь контент."
        }
      ]
    },
    {
      id: "chem-ne-yavlyaetsya",
      title: "Чем Mobilegeddon не является",
      tocLabel: "Чем не является",
      blocks: [
        {
          type: "p",
          text: "Mobilegeddon — не [mobile-first индексация](/slovar/mobile-first-indeksatsiya/). Индексация «сначала мобильная версия» пришла позже и отвечает на другой вопрос: какую версию Google берёт как основную для индекса. Обновление 2015 года влияло на ранжирование в мобильной выдаче, но не означало, что десктопный документ перестали обходить."
        },
        {
          type: "p",
          text: "Это также не [Page Experience](/slovar/page-experience/) и не [Core Web Vitals](/slovar/core-web-vitals/) как набор сегодняшних метрик. Скорость, стабильность вёрстки и удобство сейчас обсуждают уже в этих терминах. Исторический Mobile-Friendly Update был более узким: в первую очередь «можно ли нормально пользоваться страницей на телефоне», а не полный современный page experience."
        },
        {
          type: "table",
          caption: "Что обычно путают с Mobilegeddon",
          head: [
            "Явление",
            "Про что оно",
            "Что проверять сейчас"
          ],
          rows: [
            [
              "Mobilegeddon / Mobile-Friendly Update",
              "сигнал удобства в мобильной выдаче 2015 года",
              "читаемость, кнопки, вёрстка на смартфоне"
            ],
            [
              "Mobile-first индексация",
              "какую версию Google берёт в индекс",
              "мобильный HTML, контент и ссылки в мобильной версии"
            ],
            [
              "Адаптивная вёрстка",
              "технический способ сделать страницу удобной",
              "шаблон, viewport, масштабирование"
            ],
            [
              "Мобильная выдача",
              "результаты поиска на смартфоне",
              "не путать с отдельным «мобильным индексом» как ярлыком"
            ],
            [
              "Page Experience",
              "более поздний набор сигналов удобства",
              "Core Web Vitals, HTTPS, навязчивые слои"
            ],
            [
              "Скорость загрузки",
              "как быстро открывается страница",
              "она важна, но в 2015 году речь была шире, чем только скорость"
            ]
          ],
          note: "Имя Mobilegeddon — рыночный ярлык одного обновления, а не вечная «метка» на домене."
        }
      ]
    },
    {
      id: "chto-proveryat",
      title: "Что проверять на сайте сегодня",
      tocLabel: "Что проверять",
      blocks: [
        {
          type: "p",
          text: "Откройте ключевые URL на реальном смартфоне и в эмуляции: главный экран, статьи, карточки, формы. Текст должен читаться без горизонтальной прокрутки, кнопки и ссылки не должны слипаться, всплывающие окна не должны закрывать весь контент. Проверьте [meta viewport](/slovar/meta-viewport/), чтобы макет умел подстраиваться под ширину экрана. Посмотрите, не отдаёт ли сайт мобильным пользователям урезанную версию без важных блоков, которые есть на десктопе: для сегодняшней mobile-first логики это уже отдельный риск."
        },
        {
          type: "p",
          text: "Затем сверьте мобильную и общую видимость. Если страница удобна, не нужно «лечить Mobilegeddon» как фильтр. Если на телефоне по-прежнему десктопный узкий макет, править нужно шаблон и контент, а не ждать отката обновления 2015 года. Полезны и данные Search Console о удобстве для мобильных, и живая проверка руками: отчёт не заменяет ощущение пользователя."
        },
        {
          type: "flow",
          caption: "Как спокойно проверить мобильную гипотезу",
          steps: [
            {
              label: "Откройте страницу на смартфоне и дождитесь загрузки",
              note: "смотрите текст, кнопки и всплывающие слои"
            },
            {
              label: "Сверьте, не урезана ли мобильная версия по сравнению с десктопом",
              note: "контент, ссылки и разметка должны быть на месте"
            },
            {
              label: "Исправьте вёрстку, viewport и зоны нажатия",
              note: "это полезно и без привязки к имени 2015 года"
            },
            {
              label: "Проверьте скорость и стабильность шаблона",
              note: "сегодня это уже линия Page Experience"
            },
            {
              label: "Наблюдайте мобильную выдачу после переобхода",
              note: "без ожидания отдельного «отката Mobilegeddon»"
            }
          ]
        }
      ]
    },
    {
      id: "oshibki",
      title: "Какие ошибки делают, когда вспоминают Mobilegeddon",
      tocLabel: "Ошибки",
      blocks: [
        {
          type: "ul",
          items: [
            "Списывать любой современный спад на обновление 2015 года",
            "Путать Mobile-Friendly Update с mobile-first индексацией",
            "Делать отдельный бедный мобильный сайт и думать, что «для Google так и надо»",
            "Править только скорость и не трогать мелкий текст и узкие кнопки",
            "Считать, что десктопная версия больше не важна пользователям, хотя проверка всё равно нужна глазами"
          ],
          style: "mistakes"
        }
      ]
    },
    {
      id: "kak-anonsirovali",
      title: "Как Google анонсировала обновление и какие инструменты тогда предлагали",
      tocLabel: "Как анонсировали",
      blocks: [
        {
          type: "p",
          text: "В английских текстах Mobilegeddon почти всегда идёт рядом с официальными записями Google Search / Webmaster Central. 26 февраля 2015 года в блоге для вебмастеров вышел материал «Finding more mobile-friendly search results»: компания сообщила, что с 21 апреля mobile-friendliness станет более сильным ranking signal в мобильном поиске, и это затронет search results во всех языках. 21 апреля вышли посты «Rolling out the mobile-friendly update» и «Ranking change to help you find mobile-friendly sites rolling out today». Именно эти заголовки, а не рыночное прозвище, стоит цитировать, когда нужно понять, что именно менялось."
        },
        {
          type: "p",
          text: "В официальном тексте было прямо сказано, на что влияет this update. The Mobile-Friendly Update affects only search rankings on mobile devices, applies to individual pages, not entire websites, and can leave a high-quality page visible even if the site was not fully mobile-friendly — intent of the query remains a strong signal. То есть неудобный website не «исчезал» из Google Search автоматически. Users could still see such a page, if the content was the best answer. This is why the industry panic around «the end of the website» was stronger than the wording Google used."
        },
        {
          type: "p",
          text: "How can webmasters check a site? Тогда рекомендовали Mobile-Friendly Test для отдельных URL и отчёт Mobile Usability в Webmaster Tools — том интерфейсе, который позже стал Google Search Console. Using these tools, a webmaster could see which pages have issues: small text, tight tap targets, content wider than the screen. If the website becomes mobile-friendly, Google wrote that it will automatically re-process the pages; webmasters could also use Fetch as Google with Submit to Index, чтобы ускорить переобход. New data after a fix mattered more than the nickname of the update."
        },
        {
          type: "p",
          text: "В отраслевых SEO-статьях и video-обзорах тех недель часто повторяли те же английские формулы: mobile-friendly pages, mobile search results, more sites, new signal, your website, webmaster tools. Имеет смысл читать их как пересказ официального анонса, а не как отдельный «секретный алгоритм Mobilegeddon». Если в старом материале фигурируют Matt Cutts или другие спикеры Search Central, проверяйте дату и источник: для этого обновления каноничны записи блога и FAQ «FAQs about the April 21st mobile-friendly update», а не любая презентация про mobile SEO."
        }
      ]
    },
    {
      id: "chto-ostalos",
      title: "Что из той логики осталось полезным для работы с сайтом",
      tocLabel: "Что осталось",
      blocks: [
        {
          type: "p",
          text: "Для пользователя мало что изменилось по сути: если on a mobile phone the page is hard to read, he leaves. Для SEO today this still means that the content, links and structured data of the mobile version should be complete, а не «облегчённой копией» десктопа. Sitemap и корректные URL помогают переобходу, но сами по себе не делают page mobile-friendly. Технический аудит, удобство шаблона и скорость работают вместе: faster loading helps, yet the original 2015 update was about using the page, not only about the server response time."
        },
        {
          type: "p",
          text: "Полезный практический набор такой. Сначала исправьте вёрстку и зоны нажатия. Затем убедитесь, что другие версии адреса — http и https, www и без www, AMP, если он ещё есть — не путают обход. Потом смотрите поисковые запросы и позиции именно в mobile search, а не только общую таблицу. Оптимизация под смартфон здесь ближе к продуктовой задаче, чем к «магии алгоритма»: users have to be able to read the text and submit a form. Если это есть, имя Mobilegeddon можно оставить истории."
        },
        {
          type: "p",
          text: "Для бизнес-сайтов impact был не одинаковым. A local business with a responsive design and clear services pages could get more mobile visits, тогда как тяжёлый старый шаблон терял позиции в mobile search даже при нормальном marketing-трафике с компьютеров. Does this algorithm still define policy today? Нет: now Google uses a broader set of page experience signals. All the same, the Mobile Usability report and live checks still help improve how the site works for real users. Если design не адаптирован, search engine results on a phone will keep showing stronger optimized pages."
        },
        {
          type: "p",
          text: "Как читать старые обзоры. В SEO-blog и video 2015 года часто путали «введение нового алгоритма» и точечный ranking signal. Introducing a stronger mobile-friendly signal не означало, что все остальные факторы ранжирования отменили. The official blog gave webmasters practical information: fix the page, request a recrawl, wait for new results. Запросы пользователей при этом остаются главными: если человек ищет точный ответ, неудобная, но уникальная страница всё ещё могла остаться в выдаче. На сервере быстрее отдавать ресурсы полезно, но адрес и шаблон должны открываться на телефоне без горизонтальной прокрутки. Для реальных проектов это проверка шаблона, а не охота за рыночным именем."
        }
      ]
    },
    {
      id: "dlya-vladelca",
      title: "Что владельцу сайта имеет смысл сделать с этой историей",
      tocLabel: "Для владельца",
      blocks: [
        {
          type: "p",
          text: "Site owners usually need a simple strategy, not a new myth about the algorithm. When people search on a phone, they look for one useful answer: a product, a contact page, a service, an address. The latest reports in Search Console, the Mobile Usability report and, if needed, analytics help you see which URL still may fail on a small screen. A non-responsive desktop layout, heavy images, an interstitial that hides the content, or a broken app banner can all make the visit harder. Just fixing these features is the direct way to improve performance."
        },
        {
          type: "p",
          text: "Learn how crawl and indexing work after the fix. Robots.txt should not block CSS and resources the phone needs; otherwise the page may look unstyled in Google’s tools. Support for different languages does not replace a readable template. Wordstat here almost empty, so owners should not wait for a demand study under the name Mobilegeddon: traffic comes from ordinary queries, and the site has to be easier to use. Email alerts from Search Console, media write-ups and old blog posts are optional sources; the source of truth is the live page."
        },
        {
          type: "p",
          text: "Privacy policy, cookie banners and marketing pixels started appearing more aggressively after 2015, but they were not the definition of this update. Coming back to the official wording helps: the change was about mobile search results, not about every event in digital marketing. Optimization for desktop users can stay, yet the first version Google now prefers to crawl is usually the mobile one. If the file of the template or a block of the card is unreadable, a person cannot get the answer, and the resource loses mobile results. Обычно это видно прямо по шаблону, без отдельной «метки Mobilegeddon» в системах учёта."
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
          text: "Снимок Wordstat снят 05.12.2026, Россия, все регионы, все устройства. Запрос «mobilegeddon» за период 04.11.2026 – 04.12.2026 показал 2 обращения, «mobilegeddon google» и «алгоритм mobilegeddon» за тот же период дали 0. Имя почти не ищут, но в английских SEO-текстах оно до сих пор встречается как ярлык Mobile-Friendly Update. В русской статье поэтому рядом стоят и рыночное имя, и официальное название обновления, и то, что проверять на сайте сейчас."
        }
      ]
    }
  ],
  modules: {
    id: "mobilegeddon-titlo",
    title: "Какие инструменты Титло помогают проверить мобильную версию без паники из-за старого имени",
    intro: "Сначала смотрят текущую страницу на смартфоне и индекс, а не ищут «кнопку отменить Mobilegeddon».",
    items: [
      {
        slug: "audit-sajta",
        title: "Аудит сайта",
        text: "Помогает найти технические проблемы шаблона, которые мешают мобильной версии."
      },
      {
        slug: "monitoring-pozicii-sayta",
        title: "Мониторинг позиций",
        text: "Показывает, отличается ли видимость в мобильной выдаче от десктопной."
      },
      {
        slug: "proverka-indeksacii",
        title: "Проверка индексации",
        text: "Отделяет проблему удобства страницы от выпадения URL из индекса."
      }
    ]
  },
  related: [
    "Mobile-first индексация",
    "Адаптивная вёрстка",
    "Мобильная выдача",
    "Page Experience",
    "Core Web Vitals",
    "Скорость загрузки как фактор",
    "Мета-тег viewport",
    "Ранжирование"
  ],
  takeaways: [
    "Mobilegeddon — рыночное имя Mobile-Friendly Update Google, которое начали раскатывать 21 апреля 2015 года.",
    "Обновление усилило роль удобства страницы в мобильной выдаче, а не «обнулило» все неудобные домены.",
    "Это не mobile-first индексация и не полный набор сегодняшнего Page Experience.",
    "На практике проверяют текущую мобильную вёрстку, текст, кнопки и всплывающие слои.",
    "Лечить нужно шаблон и контент на смартфоне, а не ждать отката исторического апдейта."
  ],
  faq: [
    {
      q: "Mobilegeddon ещё действует как отдельное обновление?",
      a: "Как разовое событие 2015 года его уже не ждут. Удобство мобильной страницы при этом осталось важным и сегодня учитывается в более широких сигналах, включая mobile-first индексацию и Page Experience."
    },
    {
      q: "Если сайт хорошо выглядит на компьютере, в мобильном поиске всё будет в порядке?",
      a: "Не обязательно. Обновление 2015 года как раз усилило разницу: в мобильной выдаче важна именно телефонная версия страницы."
    },
    {
      q: "Это был фильтр или бан?",
      a: "Нет. Это обновление ранжирования в мобильном поиске, а не ручная блокировка домена."
    },
    {
      q: "Нужно ли делать отдельный домен для мобильной версии?",
      a: "Не обязательно и часто вредно. Обычно достаточно адаптивной вёрстки, чтобы одна страница нормально открывалась на разных экранах."
    },
    {
      q: "Чем это отличается от mobile-first индексации?",
      a: "Mobilegeddon влиял на ранжирование удобных страниц в мобильной выдаче. Mobile-first отвечает, какую версию Google считает основной для индекса."
    }
  ],
  datePublished: "2026-12-05",
  dateModified: "2026-12-05"
};
