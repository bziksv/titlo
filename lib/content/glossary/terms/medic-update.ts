import type { GlossaryTerm } from "../types";

/**
 * Бриф: кабинет #292 «Medic Update».
 * Google MSK TOP-20, history 108576, запрос «medic update google», 19.11.2026.
 */
export const MEDIC_UPDATE: GlossaryTerm = {
  slug: "medic-update",
  term: "Medic Update",
  aliases: [
    "medic update google",
    "medic update",
    "медицинский апдейт google",
    "google medic",
    "medic core update"
  ],
  categoryId: "algoritmy-i-apdeyty-google",
  h1: "Medic Update: что это было за обновление Google, почему его так назвали и чем оно отличается от «медицинского фильтра»",
  seoTitle: "Medic Update Google: широкий core update августа 2018 года, YMYL и почему имя не равно официальной цели",
  seoDescription: "Medic Update — отраслевое имя широкого core update Google от 1 августа 2018 года. Как компания описывала обновление, почему рынок связал его с медицинской тематикой и что проверять на YMYL-страницах сейчас.",
  short: "Medic Update — отраслевое имя широкого [Core Update](/slovar/core-update/), который Google подтвердила 1 августа 2018 года. Официально это был «broad core algorithm update» для всех категорий поиска, а не отдельный медицинский фильтр. Рынок назвал его Medic, потому что особенно заметно изменилась видимость многих сайтов про здоровье, медицину и другие [YMYL](/slovar/ymyl/)-темы. Практический вывод с тех пор тот же, что и у поздних широких обновлений: смотреть качество и пользу страниц, [E-E-A-T](/slovar/e-e-a-t/) и опыт автора, а не искать «кнопку снять Medic».",
  definition: "Medic Update — отраслевое название широкого обновления основных систем ранжирования Google, которое компания подтвердила 1 августа 2018 года как broad core algorithm update. Google говорила, что такие обновления выходят несколько раз в год, действуют глобально и затрагивают поиск в целом, а не одну нишу. Имя Medic дал рынок из-за сильного эффекта в медицинской и смежной тематике; сама компания не объявляла отдельный «медицинский алгоритм» и позже подчёркивала, что обновление не проектировали специально против health или YMYL-сайтов.",
  sections: [
    {
      id: "chto-takoe",
      title: "Что такое Medic Update простыми словами",
      tocLabel: "Определение",
      blocks: [
        {
          type: "p",
          text: "1 августа 2018 года аккаунт Google SearchLiaison подтвердил: «This week we released a broad core algorithm update, as we do several times per year». Guidance remains the same as in March that year: some sites may note drops or gains, and there is no special «fix» other than to remain focused on building great content. Over time, it may be that your content may rise relative to other pages. Danny Sullivan later called this a global update involving all searches, not one vertical."
        },
        {
          type: "p",
          text: "Отраслевые аналитики, в том числе Barry Schwartz, дали событию имя Medic Update, потому что в данных особенно заметно двигались medical, health and fitness sites, а также многие другие [YMYL](/slovar/ymyl/)-страницы — про деньги, здоровье и важные жизненные решения. This does not mean Google announced a medical-only filter. The official wording was a broad core update, and sites in entertainment, travel and other categories could move as well. The nickname stuck because the medical impact was easier to see, not because there was a separate «Medic algorithm» in the documentation."
        },
        {
          type: "callout",
          variant: "tip",
          text: "Если видимость упала на медицинских страницах, проверяйте пользу, источники и опыт автора. Имя апдейта само по себе ничего не «снимает»."
        }
      ]
    },
    {
      id: "chem-ne-yavlyaetsya",
      title: "Чем Medic Update не является",
      tocLabel: "Чем не является",
      blocks: [
        {
          type: "p",
          text: "Medic Update — не ручной бан клиники и не отдельная спам-политика. Это широкий [Core Update](/slovar/core-update/), то есть пересчёт того, какие страницы системы считают более полезными и заслуживающими показа. Google прямо писала, что у страниц, которые стали видимыми слабее, не обязательно «что-то сломано»: changes to our systems are benefiting pages that were previously under-rewarded."
        },
        {
          type: "p",
          text: "Позже, уже в обсуждениях после раскатки, звучала формулировка, что августовское обновление не проектировали специально против health или YMYL websites; заметный эффект в этой вертикали описывали как совпадение, а не как объявленную цель. Имеет смысл держать это как заявление представителей, а не как повод игнорировать качество медицинских страниц. Для [YMYL](/slovar/ymyl/) линии [E-E-A-T](/slovar/e-e-a-t/) и полезного содержания остались важны и в более поздних core updates, включая логику, которую позже развивал [Helpful Content Update](/slovar/helpful-content-update/)."
        },
        {
          type: "table",
          caption: "Как отличать Medic от соседних понятий",
          head: [
            "Понятие",
            "Что это",
            "Практический вывод"
          ],
          rows: [
            [
              "Medic Update",
              "рыночное имя широкого core update августа 2018 года",
              "не отдельный «медицинский фильтр»"
            ],
            [
              "Core Update",
              "широкое обновление основных систем ранжирования",
              "смотрят качество и пользу страниц"
            ],
            [
              "YMYL",
              "тематика, где ошибка дорого стоит человеку",
              "медицина, финансы, важные решения"
            ],
            [
              "E-E-A-T",
              "опыт, экспертность, авторитетность, надёжность",
              "особенно важно на YMYL-страницах"
            ],
            [
              "Helpful Content Update",
              "более поздняя линия пользы содержания",
              "не тождественна Medic, но продолжает ту же заботу о пользе"
            ],
            [
              "Малополезный контент",
              "страницы без реальной помощи человеку",
              "типичный риск на медицинских витринах и агрегаторах"
            ]
          ],
          note: "Windows Update Medic Service к этому термину не относится: в Wordstat часть спроса на «medic update» уходит в системную службу Windows."
        }
      ]
    },
    {
      id: "chto-proveryat",
      title: "Что проверять на сайте после широкого обновления",
      tocLabel: "Что проверять",
      blocks: [
        {
          type: "p",
          text: "Для медицинской и любой другой YMYL-страницы полезен один и тот же разбор. Кто автор и какой у него опыт. Есть ли понятный ответ, а не набор ключей. Откуда взяты утверждения и не устарели ли они. Не подменяет ли рекламный или партнёрский блок саму пользу. Не выглядят ли карточки услуг и статьи как [малополезный контент](/slovar/malopoleznyy-kontent/). Marketing pages can rank, but this update rewarded content that better helps the user, especially when the query can affect health or money."
        },
        {
          type: "flow",
          caption: "Как разбирать просадку без мифа о «медицинском фильтре»",
          steps: [
            {
              label: "Отделите совпадение по датам от технической аварии",
              note: "индекс, доступность, шаблон"
            },
            {
              label: "Соберите запросы и типы URL, которые просели",
              note: "статьи, карточки, витрины"
            },
            {
              label: "Проверьте пользу, авторство и источники",
              note: "особенно на YMYL-страницах"
            },
            {
              label: "Усильте оригинальный и понятный ответ человеку",
              note: "а не объём ради объёма"
            },
            {
              label: "Наблюдайте выдачу после переработки",
              note: "широкие обновления не имеют кнопки отмены"
            }
          ]
        },
        {
          type: "ul",
          items: [
            "Считать Medic отдельным фильтром только для клиник",
            "Искать разовую «кнопку», которую Google как раз не обещала",
            "Игнорировать авторство и источники на медицинских страницах",
            "Путать поисковый апдейт со службой Windows Update Medic Service",
            "Списывать на Medic любые поздние core updates без сверки дат"
          ],
          style: "mistakes"
        }
      ]
    },
    {
      id: "kak-chitat",
      title: "Как читать старые разборы и что из них ещё работает",
      tocLabel: "Как читать",
      blocks: [
        {
          type: "p",
          text: "If you read an English blog from 2018, you will see more charts than official details. Many reviews tried to show which sites have lost rankings and how a medical business should react. The useful part of those articles is the quality advice: have clear authorship, cite information a person can trust, and write pages that help, not only pages that target a search engine. The weak part is any claim of a secret Medic checklist that Google never published."
        },
        {
          type: "p",
          text: "How should a site prepare for later core updates? The same way this update was officially described. Improve the quality of the content, keep YMYL pages responsible, and watch rankings over time rather than chasing one news cycle. More helpful pages can recover; thin affiliate or rewritten medical text usually cannot be saved by a title tweak. A business site in health still needs expert review, even if the nickname Medic is already history."
        },
        {
          type: "p",
          text: "In August 2018 the update rolled out across search results worldwide. Owners asked what this does to rankings and whether a content strategy can improve recovery. Google’s public guidance did not publish a special medical checklist: work on high-quality pages, show who wrote the text, name the source of claims, and make the user experience better. Product pages and thin affiliate posts in health rarely got a free pass just because a brand was known online. Later write-ups tried to measure impact with ranking data; they can inform a review, but they are not an official scoring formula. If results dropped, first know which queries and URL types moved, then improve the written answer — not the nickname of the update. High expertise, clear authorship and pages that actually help the user still matter more than a slogan about Medic. Google’s guidelines on expertise, authoritativeness and trustworthiness explain why: websites on financial or health topics need to provide a source, show who stands behind the content and answer the question a person is looking for. These pages were affected not because of design or one keyword, but because the industry is sensitive to wrong advice."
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
          text: "Снимок Wordstat снят 05.12.2026, Россия, все регионы, все устройства. Запросы «medic update google» и «медицинский апдейт google» за период 04.11.2026 – 04.12.2026 дали 0, таблицы пусты. Формулировка «medic update» за период 02.11.2026 – 01.12.2026 показала 79 обращений, но это смешанный спрос: в таблице «запросы со словами» стоят «medic update» — 79 и «windows update medic service» — 74, а «похожие запросы» уводят в обновления Windows, игр и устройств, а не в SEO. Эти 79 нельзя читать как частотность именно медицинского апдейта Google."
        }
      ]
    }
  ],
  modules: {
    id: "medic-update-titlo",
    title: "Какие инструменты Титло помогают оценить страницы после широкого обновления",
    intro: "После просадки смотрят содержание, полезность и видимость запросов, а не ищут ручной «медицинский фильтр».",
    items: [
      {
        slug: "monitoring-pozicii-sayta",
        title: "Мониторинг позиций",
        text: "Показывает, какие запросы и типы страниц изменились вместе с обновлением."
      },
      {
        slug: "analiz-teksta",
        title: "Анализ текста",
        text: "Полезен, когда нужно разобрать конкретные материалы, а не гадать об имени апдейта."
      },
      {
        slug: "audit-sajta",
        title: "Аудит сайта",
        text: "Помогает отделить технические проблемы от вопроса качества контента."
      }
    ]
  },
  related: [
    "Core Update",
    "YMYL",
    "E-E-A-T",
    "Helpful Content Update",
    "Малополезный контент",
    "Ранжирование"
  ],
  takeaways: [
    "Medic Update — рыночное имя широкого core update Google, подтверждённого 1 августа 2018 года.",
    "Официально это было глобальное обновление всех категорий поиска, а не объявленный «медицинский алгоритм».",
    "Имя появилось потому, что эффект был особенно заметным в медицинской и YMYL-тематике.",
    "Google не предлагала точечного «лечения», кроме работы над полезным содержанием.",
    "В русском Wordstat часть запроса «medic update» относится к службе Windows, а не к поиску."
  ],
  faq: [
    {
      q: "Google сама назвала обновление Medic?",
      a: "Нет. Компания говорила о broad core algorithm update. Имя дал рынок из-за заметного эффекта в медицинской тематике."
    },
    {
      q: "Это обновление било только по медицинским сайтам?",
      a: "Нет. Официально его описывали как глобальное и затрагивающее все категории. Медицинские и YMYL-сайты просто чаще обсуждали, потому что сдвиги там были заметнее."
    },
    {
      q: "Можно ли «снять Medic» запросом в поддержку?",
      a: "Нет отдельной кнопки. Как и для других core updates, Google советовала улучшать содержание и со временем смотреть, как страницы выглядят относительно других."
    },
    {
      q: "Чем это отличается от обычного Core Update?",
      a: "По классу это и есть широкий core update. Medic — только отраслевое имя конкретного августовского события."
    },
    {
      q: "Почему в Wordstat «medic update» выглядит частотным?",
      a: "Рядом идёт «windows update medic service». Для статьи про Google эти числа нельзя считать чистым SEO-спросом."
    }
  ],
  datePublished: "2026-12-05",
  dateModified: "2026-12-05"
};
