import type { GlossaryTerm } from "../types";

/**
 * Бриф: кабинет #288 «Google Caffeine».
 * Google MSK TOP-20, history 108579, запрос «google caffeine», 19.11.2026.
 */
export const GOOGLE_CAFFEINE: GlossaryTerm = {
  slug: "google-caffeine",
  term: "Google Caffeine",
  aliases: [
    "google caffeine",
    "алгоритм caffeine google",
    "caffeine google",
    "индекс caffeine",
    "кофеин google поиск"
  ],
  categoryId: "algoritmy-i-apdeyty-google",
  h1: "Google Caffeine: что это было за обновление индекса, чем оно отличалось от смены алгоритма и что из этого важно сейчас",
  seoTitle: "Google Caffeine: новый индекс Google 2010 года, свежесть выдачи и отличие от алгоритмических апдейтов",
  seoDescription: "Caffeine — новая система индексации Google, о завершении которой компания объявила в июне 2010 года. Как непрерывный индекс ускорил появление страниц в поиске и почему это не отдельный «фильтр ранжирования».",
  short: "Google Caffeine — новая инфраструктура [индекса поисковой системы](/slovar/indeks-poiskovoy-sistemy/), о завершении которой Google объявила 9 июня 2010 года в материале «Our new search index: Caffeine». Система анализировала веб небольшими порциями и обновляла индекс непрерывно, поэтому результаты становились свежее, чем при старой схеме со слоями, которые пересобирали реже. Это не смена формулы [ранжирования](/slovar/ranzhirovanie/) и не «фильтр за контент»: Caffeine меняла, как быстро найденная страница попадает в индекс. Сегодня та же логика живёт в непрерывной [индексации сайта](/slovar/indeksatsiya/) и в системах [свежести контента](/slovar/svezhest-kontenta/).",
  definition: "Google Caffeine — веб-индексирующая система, которую Google представила как завершённую 9 июня 2010 года. По официальному описанию она давала примерно на 50 процентов более свежие результаты, чем предыдущий индекс, и позволяла добавлять новые или обновлённые страницы в индекс сразу, а не ждать пересборки целого слоя. Это инфраструктурное обновление поиска, а не отдельный алгоритм ранжирования и не рыночный «фильтр Caffeine».",
  sections: [
    {
      id: "chto-takoe",
      title: "Что такое Caffeine простыми словами",
      tocLabel: "Определение",
      blocks: [
        {
          type: "p",
          text: "До Caffeine индекс Google был устроен слоями: часть данных обновлялась быстрее, основной слой — заметно реже, по официальному сравнению вплоть до нескольких недель. Чтобы обновить слой, система по сути заново анализировала большой объём веба, и между находкой страницы и её появлением в поиске возникала задержка. Caffeine анализирует веб небольшими порциями и обновляет search index continuously, globally. As new pages or new information on existing pages are found, they can be added straight to the index."
        },
        {
          type: "p",
          text: "Именно поэтому в SEO-статьях Caffeine часто связывают со [свежестью контента](/slovar/svezhest-kontenta/). Но свежесть выдачи здесь следствие инфраструктуры, а не отдельный «кофейный алгоритм качества». The official blog post by Carrie Grimes, Software Engineer, called Caffeine «a new web indexing system» and «the largest collection of web content» Google had offered at that time. Whether it is a news story, a blog or a forum post, users could find links to relevant content sooner after it was published."
        },
        {
          type: "callout",
          variant: "tip",
          text: "Если страница долго не появляется в поиске, ищите причину в обходе, доступе и качестве документа, а не в «включённом фильтре Caffeine»."
        }
      ]
    },
    {
      id: "chem-ne-yavlyaetsya",
      title: "Чем Caffeine не является",
      tocLabel: "Чем не является",
      blocks: [
        {
          type: "p",
          text: "Caffeine — не смена ranking algorithm. В комментариях того времени, в том числе у Matt Cutts для Search Engine Land, прямо подчёркивалось: this is a change in indexing architecture, not a rewrite of how documents are scored. Инфраструктура могла позже упростить хранение новых сигналов, но сам запуск не был объявлен как апдейт вроде [алгоритма «Панда»](/slovar/google-panda/) или [Core Update](/slovar/core-update/)."
        },
        {
          type: "p",
          text: "Это также не программа Caffeine для компьютера, которая не даёт экрану погаснуть, и не любые сторонние сервисы с тем же именем. В поисковой выдаче по запросу «google caffeine» такие страницы встречаются, но к индексу Google они не относятся. Не стоит путать Caffeine и с более поздними системами freshness: «query deserves freshness» — отдельная линия, которая решает, когда запросу нужны новые материалы, а не то, как устроен сам индекс."
        },
        {
          type: "table",
          caption: "Чем Caffeine отличается от соседних понятий",
          head: [
            "Понятие",
            "Что это",
            "Практический вывод"
          ],
          rows: [
            [
              "Caffeine",
              "новая система индексации, анонс июня 2010 года",
              "быстрее появление уже обойденной страницы в индексе"
            ],
            [
              "Индекс поисковой системы",
              "база документов, по которой идёт поиск",
              "пользователь ищет не «живой веб», а индекс"
            ],
            [
              "Свежесть контента",
              "потребность запроса в новых материалах",
              "важно не только попасть в индекс, но и быть уместно новым"
            ],
            [
              "Алгоритмический апдейт",
              "изменение оценки и сортировки документов",
              "Caffeine так не объявляли"
            ],
            [
              "Выпасть из индекса",
              "страница перестала быть в базе поиска",
              "это другая проблема, не «отключение Caffeine»"
            ],
            [
              "Непрерывный обход",
              "регулярное повторное сканирование URL",
              "Caffeine ускоряла обработку после обхода, а не обязана была чаще краулить каждый сайт"
            ]
          ],
          note: "Официальный заголовок стоит помнить точно: «Our new search index: Caffeine», а не рыночное «алгоритм Кофеин»."
        }
      ]
    },
    {
      id: "kak-anonsirovali",
      title: "Как анонсировали систему и что из этого следует для сайта",
      tocLabel: "Как анонсировали",
      blocks: [
        {
          type: "p",
          text: "Первый публичный шаг был раньше: 10 августа 2009 года в Webmaster Central Blog вышел текст «Help test some next-generation infrastructure». Google открыла web developer preview новой инфраструктуры, потому что most users might not notice a difference, а веб-разработчики могли увидеть отличия и прислать feedback. Завершение системы объявили 9 июня 2010 года: Caffeine is now live, provides 50 percent fresher results, and analyzes the web in small portions."
        },
        {
          type: "p",
          text: "Для владельца сайта practical meaning was simpler. The new system does not replace the need to make content crawlable. If robots, a server error or a weak internal link keep the URL unseen, the index cannot add the page faster. Using Search Console, sitemaps and clean HTML still helps Googlebot find the document. Tools and webmaster reports show coverage, not a special «Caffeine score». This infrastructure made it possible for new content to become searchable sooner after the crawl, including pages that were not labeled as real-time news."
        },
        {
          type: "p",
          text: "How can you read old SEO tips today? Many articles mixed Caffeine with ranking advice: «publish more, get live traffic, improve the website immediately». Some of that is ordinary good practice, but the official wording was about the search engine index, data and speed of updates, not about a new content quality policy. Stay close to the blog text, and look at your own crawl and index status."
        }
      ]
    },
    {
      id: "chto-proveryat",
      title: "Что проверять, если страница запаздывает в поиске",
      tocLabel: "Что проверять",
      blocks: [
        {
          type: "p",
          text: "Сначала убедитесь, что URL доступен, отдаёт правильный код и не закрыт от обхода. Затем посмотрите, есть ли он в индексе и когда его видели в последний раз. Если документ уже в индексе, но позиция слабая, это уже вопрос [факторов ранжирования](/slovar/ranzhirovanie/), а не «сломавшегося Caffeine». Если документ обновляли, а в выдаче долго висит старый сниппет, имеет смысл проверить переобход и то, не отдаёт ли сайт разные версии с http и https, с параметрами и без."
        },
        {
          type: "flow",
          caption: "Как отделить задержку индекса от проблемы ранжирования",
          steps: [
            {
              label: "Проверьте, открывается ли страница поисковому роботу",
              note: "доступ, код ответа, директивы и ссылки"
            },
            {
              label: "Сверьте наличие URL в индексе",
              note: "отдельно от позиций в выдаче"
            },
            {
              label: "Обновите документ и запросите переобход",
              note: "если содержание уже изменилось"
            },
            {
              label: "Наблюдайте свежесть сниппета и дату обхода",
              note: "это ближе к индексу, чем к «фильтру»"
            },
            {
              label: "Если страница в индексе, разбирайте качество и релевантность",
              note: "Caffeine здесь ни при чём"
            }
          ]
        },
        {
          type: "ul",
          items: [
            "Называть Caffeine фильтром или алгоритмом качества",
            "Путать инфраструктуру индекса с Core Update",
            "Ждать, что любая правка «мгновенно» попадёт в выдачу без обхода",
            "Списывать выпадение из индекса на «отключение Кофеина»",
            "Вести на страницу про поисковый индекс статьи про программы keep-awake с тем же именем"
          ],
          style: "mistakes"
        }
      ]
    },
    {
      id: "dlya-vebmastera",
      title: "Что из той инфраструктуры полезно вебмастеру сейчас",
      tocLabel: "Для вебмастера",
      blocks: [
        {
          type: "p",
          text: "When a site owner asks how Caffeine works today, the honest answer is: the old layered index is gone, and all modern Google Search is built on continuous indexing. Learn to read coverage reports, sitemaps and crawl stats, not a special Caffeine video or marketing score. If a page is blocked, the system cannot add it, no matter how fresh the index is. App content, support pages and ordinary services URLs all follow the same rule: the document must be crawlable, then the index can absorb new information quickly."
        },
        {
          type: "p",
          text: "Reviews of the 2010 launch still help as history. The official blog and contemporaneous articles explained that Caffeine processes huge volumes of pages in parallel and stores a very large collection of web data. That scale is why a news story or a small site update can appear sooner than in the previous architecture. It is not a promise that every URL will rank, and it is not customer support for a desktop keep-awake app of the same name. Полезным для пользователя остаётся простой цикл: исправить доступ, попросить обход, проверить индекс, и только потом разбирать позиции."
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
          text: "Снимок Wordstat снят 05.12.2026, Россия, все регионы, все устройства. Запросы «google caffeine» и «caffeine google» за период 04.11.2026 – 04.12.2026 показали по 2 обращения, «алгоритм caffeine google» — 0. Таблицы «запросы со словами» и «похожие запросы» по всем трём формулировкам пусты (в выгрузке указано «пусто, повтор»). Имя почти не ищут на русском рынке; в статье оно нужно как исторический термин инфраструктуры индекса, а не как массовый коммерческий запрос."
        }
      ]
    }
  ],
  modules: {
    id: "google-caffeine-titlo",
    title: "Какие инструменты Титло помогают смотреть индекс, а не искать «кнопку Caffeine»",
    intro: "Сначала проверяют, попала ли страница в индекс и как быстро обновляется, а не ищут исторический ярлык 2010 года.",
    items: [
      {
        slug: "proverka-indeksacii",
        title: "Проверка индексации",
        text: "Показывает, видит ли поиск URL и не выпал ли он из индекса."
      },
      {
        slug: "audit-sajta",
        title: "Аудит сайта",
        text: "Помогает найти технические причины, из-за которых документ плохо обходится и долго не обновляется."
      },
      {
        slug: "monitoring-pozicii-sayta",
        title: "Мониторинг позиций",
        text: "Полезен, когда нужно отделить задержку индексации от изменения видимости в выдаче."
      }
    ]
  },
  related: [
    "Индексация сайта",
    "Индекс поисковой системы",
    "Свежесть контента",
    "Выпасть из индекса",
    "Ранжирование",
    "Факторы ранжирования"
  ],
  takeaways: [
    "Caffeine — система индексации Google, о завершении которой объявили 9 июня 2010 года в тексте «Our new search index: Caffeine».",
    "Официально её описывали как более свежий и непрерывно обновляемый индекс, а не как новый алгоритм ранжирования.",
    "Для сайта важны обход, доступность и попадание URL в индекс, а не поиск отдельного «фильтра Caffeine».",
    "Предпросмотр инфраструктуры открывали ещё в августе 2009 года для веб-разработчиков.",
    "Не путайте поисковый индекс Caffeine с одноимёнными программами и сервисами вне Google Search."
  ],
  faq: [
    {
      q: "Caffeine ещё можно «включить» или «снять» для сайта?",
      a: "Нет. Это историческая замена инфраструктуры индекса, а не ручной фильтр на домен."
    },
    {
      q: "Значит ли Caffeine, что любая новая страница сразу будет в выдаче?",
      a: "Нет. Сначала робот должен её обойти и обработать. Система ускоряла путь уже найденной страницы в индекс, а не отменяла обход."
    },
    {
      q: "Это то же самое, что системы свежести в современном поиске?",
      a: "Нет. Caffeine — про устройство индекса. Отдельные системы решают, когда самому запросу нужны более новые материалы."
    },
    {
      q: "Влияло ли обновление на ранжирование?",
      a: "Прямо его не объявляли как смену формулы ранжирования. Изменение инфраструктуры могло позже облегчить работу с новыми сигналами, но это не «качественный фильтр»."
    },
    {
      q: "Почему в поиске по этому имени много постороннего?",
      a: "Слово Caffeine используют и другие продукты. В SEO-контексте речь только о системе индекса Google 2010 года."
    }
  ],
  datePublished: "2026-12-05",
  dateModified: "2026-12-05"
};
