import type { GlossaryTerm } from "../types";

/**
 * Бриф: кабинет #306 «Scaled Content Abuse».
 * Google MSK TOP-20, history 104684, запрос «scaled content abuse», 19.11.2026.
 */
export const SCALED_CONTENT_ABUSE: GlossaryTerm = {
  slug: "scaled-content-abuse",
  term: "Scaled Content Abuse",
  aliases: [
    "scaled content abuse",
    "scaled content abuse google",
    "масштабированный контент google",
    "недопустимое масштабирование контента",
    "злоупотребление масштабируемым контентом"
  ],
  categoryId: "algoritmy-i-apdeyty-google",
  h1: "Scaled Content Abuse: что такое недопустимое масштабирование контента в правилах Google и как не попасть под санкции",
  seoTitle: "Scaled Content Abuse: недопустимое масштабирование контента в правилах Google о спаме",
  seoDescription: "Scaled Content Abuse — нарушение правил Google о спаме, при котором сайт массово создаёт неоригинальные страницы ради позиций, а не пользы. Что Google считает масштабированием контента, примеры из правил, как связаны ИИ-тексты, какие санкции и как проверить сайт.",
  short: "Scaled Content Abuse, или недопустимое масштабирование контента, — нарушение правил Google о спаме. Это массовое создание множества страниц, которые мало полезны пользователям и нужны прежде всего для манипуляции ранжированием. Google добавил это правило в марте 2024 года. Неважно, как сделан контент — с помощью ИИ, людьми или автоматикой: значение имеют масштаб, неоригинальность и отсутствие пользы.",
  definition: "Scaled Content Abuse — правило Google в отношении спама, которое запрещает создавать множество страниц с целью манипулировать ранжированием, а не помогать пользователям. Нарушение предполагает большой объём неоригинального контента, практически бесполезного для людей, независимо от способа его создания. Правило заменило прежнее понятие спама, созданного автоматически, и распространяется на тексты от генеративного ИИ, копирайтеров и скриптов одинаково.",
  sections: [
    {
      id: "chto-takoe",
      title: "Что такое Scaled Content Abuse простыми словами",
      tocLabel: "Определение",
      blocks: [
        {
          type: "p",
          text: "Scaled Content Abuse — это ситуация, когда сайт выпускает страницы десятками, сотнями или тысячами не потому, что они нужны людям, а чтобы занять как можно больше позиций в поиске. Такие страницы обычно похожи друг на друга, не содержат ничего нового и пересказывают то, что уже есть в интернете. В русской версии правил Google это нарушение называется «Недопустимое масштабирование контента»."
        },
        {
          type: "callout",
          variant: "important",
          text: "Ключевое в правиле — не способ создания, а цель и результат. Тексты от генеративного ИИ сами по себе не нарушают правила. Нарушением становится массовый выпуск страниц без ценности для пользователя ради позиций в поиске."
        },
        {
          type: "flow",
          caption: "Как выглядит масштабированный контент",
          steps: [
            {
              label: "Список запросов",
              note: "собирают тысячи формулировок, городов или товарных вариаций"
            },
            {
              label: "Генерация",
              note: "для каждой формулировки создают страницу по шаблону, ИИ или рерайтом"
            },
            {
              label: "Публикация",
              note: "страницы выпускают массово, без проверки и добавленной ценности"
            },
            {
              label: "Индексация",
              note: "сайт рассчитывает занять позиции по множеству запросов"
            },
            {
              label: "Санкции",
              note: "системы Google понижают такие страницы или применяют ручные меры"
            }
          ]
        }
      ]
    },
    {
      id: "istoriya",
      title: "Когда появилось правило Scaled Content Abuse",
      tocLabel: "История",
      blocks: [
        {
          type: "p",
          text: "Правило появилось в марте 2024 года. Google объявил его вместе с обновлением основного алгоритма и двумя другими новыми правилами о спаме: злоупотреблением репутацией сайта (Site Reputation Abuse) и неправомерным использованием доменов с истекшим сроком регистрации. В посте о запуске Google написал, что рассчитывает сократить количество некачественного неоригинального контента в выдаче примерно на 40%. Позже компания сообщила, что результат составил около 45%."
        },
        {
          type: "table",
          caption: "Правила Google о спаме, представленные в марте 2024 года",
          head: [],
          rows: [
            [
              "Правило",
              "Суть нарушения"
            ],
            [
              "Scaled Content Abuse",
              "массовое создание неоригинальных страниц без пользы ради позиций"
            ],
            [
              "Site Reputation Abuse",
              "размещение стороннего контента на авторитетном сайте ради его рейтинга"
            ],
            [
              "Expired Domain Abuse",
              "покупка домена с историей и размещение на нём малополезного контента"
            ],
            [
              "Связь с Core Update",
              "обновление основного алгоритма одновременно понижало малополезный контент"
            ],
            [
              "Ранее действовавшее правило",
              "спам, созданный автоматически, теперь входит в новое правило"
            ]
          ],
          textOnly: true,
          note: "Описание правил взято из официальной справки Google о спаме и поста о запуске."
        }
      ]
    },
    {
      id: "primery",
      title: "Какие примеры приводит Google",
      tocLabel: "Примеры",
      blocks: [
        {
          type: "p",
          text: "В официальной справке Google перечисляет примеры злоупотребления масштабируемым контентом. Список не исчерпывающий. Основные примеры в оригинальных формулировках справки разобраны ниже, в разделе о тексте правила."
        }
      ],
      subsections: [
        {
          title: "Что не является нарушением",
          blocks: [
            {
              type: "p",
              text: "Масштаб сам по себе не запрещён. Интернет-магазин может иметь тысячи карточек товаров, справочник — тысячи статей, а новостной сайт — публиковать много материалов каждый день. Важно, чтобы каждая страница давала пользователю что-то полезное: уникальные данные, характеристики, опыт, удобный инструмент. Использование ИИ как помощника для черновиков тоже не нарушение, если результат проверяет и дополняет эксперт."
            }
          ]
        }
      ]
    },
    {
      id: "ii-kontent",
      title: "Генеративный ИИ и правило о масштабировании",
      tocLabel: "ИИ-контент",
      blocks: [
        {
          type: "p",
          text: "Правило о масштабировании часто воспринимают как запрет на тексты от нейросетей. Это не так. Ещё в феврале 2023 года Google опубликовал руководство об ИИ-контенте: компания оценивает качество контента, а не способ его производства. Использовать автоматизацию, в том числе генеративный ИИ, для создания контента с основной целью манипулировать ранжированием — нарушение. Использовать ИИ, чтобы помогать создавать полезный и оригинальный контент, — нет."
        },
        {
          type: "p",
          text: "Граница проходит по ценности для пользователя. Если сайт генерирует сотни статей по списку запросов и публикует их без проверки, редактуры и собственного вклада, это масштабирование ради позиций. Если редакция использует ИИ для черновиков, а затем эксперт проверяет факты, добавляет опыт, данные и примеры, результат оценивается как обычный контент."
        },
        {
          type: "table",
          caption: "Где проходит граница",
          head: [],
          rows: [
            [
              "Сценарий",
              "Риск нарушения",
              "Почему"
            ],
            [
              "Массовая генерация статей по списку запросов без редактуры",
              "высокий",
              "много страниц, нет добавленной ценности"
            ],
            [
              "Автоматический перевод чужих материалов",
              "высокий",
              "неоригинальный контент в больших объёмах"
            ],
            [
              "Синонимайзинг и автоматический рерайт",
              "высокий",
              "Google прямо называет это примером нарушения"
            ],
            [
              "ИИ для черновика, затем редактура и проверка экспертом",
              "низкий",
              "есть собственный вклад и контроль качества"
            ],
            [
              "ИИ для описаний товаров с реальными характеристиками",
              "зависит от реализации",
              "важно, чтобы описания были точными и полезными"
            ]
          ],
          textOnly: true,
          note: "Оценка всегда зависит от результата: насколько страницы полезны людям, а не как они были написаны."
        }
      ]
    },
    {
      id: "vyyavlenie",
      title: "Как Google выявляет масштабированный контент",
      tocLabel: "Выявление",
      blocks: [
        {
          type: "p",
          text: "Google не раскрывает точных признаков, но описывает общий подход. Нарушения выявляют автоматические системы, а в сложных случаях — специалисты, которые могут применить ручные меры. Среди автоматических систем Google называет SpamBrain — систему на основе искусственного интеллекта для борьбы со спамом."
        },
        {
          type: "ul",
          items: [
            "Резкий рост количества проиндексированных страниц за короткое время",
            "Шаблонные тексты, где меняются только ключевые слова или названия городов",
            "Пересказ материалов из ТОП без новых данных и примеров",
            "Страницы без автора, источников и даты обновления",
            "Множество страниц, которые не получают ни показов, ни кликов"
          ],
          style: "check"
        }
      ],
      subsections: [
        {
          title: "Как Google реагирует",
          blocks: [
            {
              type: "p",
              text: "Реакция бывает разной. Алгоритмы могут понизить отдельные страницы или весь сайт. Если специалист Google подтвердил нарушение, в Search Console появляется уведомление о мерах, принятых вручную. После исправления можно запросить повторную проверку. При алгоритмическом понижении уведомления нет, и восстановление обычно происходит после того, как системы заново оценят сайт."
            }
          ]
        }
      ]
    },
    {
      id: "programmatic-seo",
      title: "Программатик SEO и масштабирование",
      tocLabel: "Программатик SEO",
      blocks: [
        {
          type: "p",
          text: "Программатик SEO (programmatic SEO) — подход, при котором страницы создаются по шаблону из структурированных данных: каталоги, сравнения, страницы «услуга + город», справочники. Сам по себе он не нарушает правила. Многие полезные сайты построены именно так: расписания, справочники организаций, карточки товаров с реальными характеристиками."
        },
        {
          type: "p",
          text: "Риск появляется, когда за шаблоном нет реальных данных. Если страницы отличаются только подставленным названием города или товара, а остальной текст повторяется, это и есть масштабирование без ценности. Разница между полезным программатик-проектом и нарушением — в том, есть ли у каждой страницы уникальная информация, ради которой пользователь на неё пришёл."
        },
        {
          type: "table",
          caption: "Полезный шаблон и нарушение",
          head: [],
          rows: [
            [
              "Признак",
              "Полезный программатик-проект",
              "Масштабирование без ценности"
            ],
            [
              "Данные",
              "собственные или проверенные данные для каждой страницы",
              "одинаковый текст с подстановкой ключей"
            ],
            [
              "Спрос",
              "страницы создаются под реальные запросы",
              "страницы под все возможные комбинации"
            ],
            [
              "Уникальность",
              "цены, расписания, характеристики, отзывы",
              "только название города или товара"
            ],
            [
              "Контроль качества",
              "проверка выборки страниц перед публикацией",
              "публикация без проверки"
            ],
            [
              "Объём",
              "растёт вместе с данными",
              "растёт ради охвата запросов"
            ]
          ],
          textOnly: true,
          note: "Если вы не можете назвать, чем страница отличается от соседних, кроме ключевого слова, это сигнал риска."
        }
      ]
    },
    {
      id: "kak-proverit",
      title: "Как проверить сайт и не попасть под правило",
      tocLabel: "Профилактика",
      blocks: [
        {
          type: "p",
          text: "Чтобы снизить риск, оцените сайт глазами пользователя и Google. Главный вопрос — зачем существует каждая страница: чтобы помочь человеку или чтобы занять позицию по запросу."
        },
        {
          type: "ul",
          items: [
            "Создавайте страницы под интенты, а не под каждую формулировку запроса",
            "Добавляйте собственный опыт, данные, фото, расчёты и экспертизу",
            "Указывайте авторов и источники, это помогает соответствовать принципам E-E-A-T",
            "Используйте ИИ как инструмент, но не как замену редактору"
          ],
          style: "check"
        },
        {
          type: "callout",
          variant: "tip",
          text: "Если у вас уже есть тысячи шаблонных страниц, не обязательно удалять все сразу. Начните с тех, у которых нет трафика и показов в Search Console, — их проще всего объединить или закрыть от индексации."
        },
        {
          type: "callout",
          variant: "mistake",
          text: "Ошибка — пытаться «разбавить» масштабированные страницы перефразированием или заменой слов. Google прямо называет автоматическую замену слов синонимами примером нарушения. Нужно либо сделать страницы действительно полезными, либо убрать их."
        }
      ]
    },
    {
      id: "sanktsii",
      title: "Какие санкции грозят за Scaled Content Abuse",
      tocLabel: "Санкции",
      blocks: [
        {
          type: "p",
          text: "Google выявляет спам автоматическими системами, а при необходимости специалисты принимают ручные меры. Сайты, которые нарушают правила, могут опуститься ниже в результатах поиска или вовсе исчезнуть из них."
        },
        {
          type: "table",
          caption: "Как Google реагирует на нарушение",
          head: [],
          rows: [
            [
              "Механизм",
              "Что происходит",
              "Как узнать"
            ],
            [
              "Алгоритмическое понижение",
              "системы понижают страницы или весь сайт",
              "падение трафика без уведомления"
            ],
            [
              "Ручные меры",
              "специалист Google применяет санкцию",
              "уведомление в Search Console в разделе «Меры, принятые вручную»"
            ],
            [
              "Исключение из индекса",
              "страницы или сайт перестают показываться",
              "страницы пропадают из поиска"
            ],
            [
              "Обновления основного алгоритма",
              "малополезный контент теряет позиции",
              "изменения после апдейта"
            ],
            [
              "Повторная проверка",
              "после исправлений можно запросить проверку",
              "только для ручных мер"
            ]
          ],
          textOnly: true,
          note: "Для ручных мер Google предлагает исправить проблему и отправить запрос на повторную проверку через Search Console."
        }
      ]
    },
    {
      id: "esli-postradal",
      title: "Что делать, если сайт пострадал",
      tocLabel: "Восстановление",
      blocks: [
        {
          type: "p",
          text: "Если после обновлений Google трафик резко упал, а на сайте много однотипных страниц, стоит проверить, не связано ли это с правилом о масштабировании."
        },
        {
          type: "steps",
          items: [
            {
              title: "Проверьте Search Console",
              text: "откройте раздел «Меры, принятые вручную» и отчёт о проблемах безопасности"
            },
            {
              title: "Сопоставьте даты",
              text: "сравните падение трафика с датами обновлений основного алгоритма и спам-обновлений Google"
            },
            {
              title: "Найдите проблемные разделы",
              text: "определите группы страниц, которые потеряли больше всего показов"
            },
            {
              title: "Оцените ценность",
              text: "для каждой группы ответьте, чем эти страницы полезны пользователю по сравнению с другими результатами"
            },
            {
              title: "Исправьте или удалите",
              text: "улучшите страницы с потенциалом, объедините похожие, закройте от индексации или удалите остальные"
            },
            {
              title: "Запросите проверку",
              text: "если были ручные меры, после исправлений отправьте запрос на повторную проверку"
            }
          ]
        },
        {
          type: "callout",
          variant: "important",
          text: "Восстановление после алгоритмического понижения не происходит мгновенно. Системам Google нужно время, чтобы заново оценить сайт, и обычно изменения становятся заметны после следующих обновлений."
        }
      ]
    },
    {
      id: "english-update",
      title: "Мартовское обновление Google: англоязычная сводка",
      tocLabel: "Сводка обновления",
      blocks: [
        {
          type: "p",
          text: "Большая часть первоисточников о правиле — на английском. Ниже краткая сводка обновления марта 2024 года на английском языке, а под ней — пояснение."
        }
      ],
      subsections: [
        {
          title: "The March update in brief",
          blocks: [
            {
              type: "p",
              text: "On March 5, 2024, Google announced a core update together with new spam policies. The goal was to show less low-quality, unoriginal content in search results. Google said it expected the combination of the core update and the new policies to reduce such content by about 40%; after the rollout it reported a reduction of about 45%."
            },
            {
              type: "p",
              text: "Three new spam policies were introduced: scaled content abuse, site reputation abuse and expired domain abuse. Scaled content abuse builds on the older policy against automatically generated content, but it focuses on the result rather than the method: the content may be created by automation, by humans or by a combination of both. Site reputation abuse enforcement started later, on May 5, 2024."
            }
          ]
        }
      ]
    },
    {
      id: "english-policy",
      title: "Как правило звучит в англоязычной справке Google",
      tocLabel: "Текст правила",
      blocks: [
        {
          type: "p",
          text: "Первоисточник правила — справка Google Search Central о политике в отношении спама. Ниже — ключевые формулировки на английском, как они звучат в документации, и их смысл. Это помогает читать англоязычные обсуждения правила без искажений."
        },
        {
          type: "table",
          caption: "Ключевые формулировки правила на английском",
          head: [],
          rows: [
            [
              "Формулировка в справке",
              "Смысл"
            ],
            [
              "Scaled content abuse is when many pages are generated for the primary purpose of manipulating search rankings and not helping users",
              "масштабирование — когда множество страниц создаётся ради манипуляции ранжированием, а не помощи пользователям"
            ],
            [
              "This abusive practice is typically focused on creating large amounts of unoriginal content that provides little to no value to users, no matter how it's created",
              "обычно это большие объёмы неоригинального контента с минимальной ценностью, независимо от способа создания"
            ],
            [
              "Using generative AI tools or other similar tools to generate many pages without adding value for users",
              "пример: генерация множества страниц инструментами ИИ без добавленной ценности"
            ],
            [
              "Scraping feeds, search results, or other content to generate many pages",
              "пример: создание страниц из чужих фидов, результатов поиска и другого контента"
            ],
            [
              "Stitching or combining content from different web pages without adding value",
              "пример: склейка контента с разных страниц без добавленной ценности"
            ],
            [
              "Creating multiple sites with the intent of hiding the scaled nature of the content",
              "пример: несколько сайтов, чтобы скрыть масштаб"
            ]
          ],
          textOnly: true,
          note: "Формулировки приведены по англоязычной версии справки Google о политике в отношении спама."
        }
      ],
      subsections: [
        {
          title: "English checklist: how to review your pages",
          blocks: [
            {
              type: "p",
              text: "For site owners who work with English-language sources, here is the same review logic in English. Ask these questions about every group of similar pages on your website."
            },
            {
              type: "ul",
              items: [
                "Does each page help users with something they cannot get from other results?",
                "Were many pages created at once from a list of keywords, cities or products?",
                "Is the content original, or does it rewrite, translate or combine other pages without adding value?",
                "Has a human reviewed the generated content for accuracy and quality before publishing?",
                "Would you keep these pages if search engines did not exist?"
              ],
              style: "check"
            },
            {
              type: "p",
              text: "If the honest answer to the last question is no, the pages are likely created for rankings rather than for people. Improve them with original data, expertise and examples, merge them into stronger pages, or remove them from the index."
            }
          ]
        },
        {
          title: "A practical review process in English",
          blocks: [
            {
              type: "p",
              text: "When a website has thousands of similar pages, reviewing them one by one is not realistic. A practical process works with groups of pages instead."
            },
            {
              type: "p",
              text: "First, export all indexed pages and group them by template: product pages, city pages, comparison pages, blog posts. Second, add data for each group: how many pages it has, how many of them get clicks, how many have links, and when they were created. Third, review a sample of pages from each group as a user would. Check whether the content is original, whether it answers the query better than other results, and whether a human has checked it for quality and accuracy."
            },
            {
              type: "p",
              text: "The result of the review should be a decision for each group: keep and improve, merge, or remove. Pages that help users stay. Pages created only to target more keywords are the ones that put the whole site at risk under the scaled content abuse policy."
            }
          ]
        }
      ]
    },
    {
      id: "english-questions",
      title: "Вопросы, которые задают в англоязычных обсуждениях",
      tocLabel: "Вопросы на английском",
      blocks: [
        {
          type: "p",
          text: "В англоязычных обсуждениях правила повторяется несколько вопросов. Ниже они приведены на английском с коротким ответом — так их удобнее сопоставлять с первоисточниками."
        }
      ],
      subsections: [
        {
          title: "Questions site owners ask",
          blocks: [
            {
              type: "p",
              text: "Does Google penalize all AI-written content? No. Google's guidance says it rewards high-quality content however it is produced. The risk appears when automation is used to publish many pages primarily to manipulate ranking, without adding value."
            },
            {
              type: "p",
              text: "Is programmatic SEO a violation? Not by itself. Template pages built on real, unique data can be helpful. It becomes a violation when the volume of pages is the goal and each page offers little beyond a keyword change."
            },
            {
              type: "p",
              text: "How can I check my own site? Look for patterns: a sudden rise in the number of indexed pages, many pages with the same structure and copy, pages that get no clicks or links, and content that only rewrites what already ranks. Review a sample of pages as a user would and ask whether each one is worth reading."
            },
            {
              type: "p",
              text: "What happens after a manual action? You will see a notice in Search Console. Fix the problem across the whole site, not only on example URLs, then submit a reconsideration request that explains what you changed."
            },
            {
              type: "p",
              text: "Can thin third-party content cause a problem too? Content published at scale by a third party on your host may fall under site reputation abuse rather than scaled content abuse. Both policies target content that exists for rankings rather than for users."
            }
          ]
        },
        {
          title: "What publishers should do next",
          blocks: [
            {
              type: "p",
              text: "This guide gives a clear view of the policy for publishers. The key question is simple: does a page exist to help people, or only to rank? Pages that provide original information, a useful service or real experience are safe. Pages made in bulk, with no review and no new value for readers, are the ones that violate the rules. The documentation of the policy includes several examples, and there is a related overview in the spam policies. Google systems are designed to find such pages, so it is worth reviewing the text, images and other features of each template directly, as part of a custom review for your platform."
            },
            {
              type: "p",
              text: "Teams that manage a large website need a process. Set clear guidelines for authors and editors, define who approves each template, and test a sample of pages before publishing them. Make sure every page has a specific purpose, a clear title, a reference to the source of its data and a date. Avoid creating pages that only repeat other results, and avoid using automated tools to produce full articles without human review."
            },
            {
              type: "p",
              text: "If the site contains thin sections, take action in time: improve the content, merge those pages, or remove them and use a redirect to the most relevant page where it makes sense. Monitoring traffic, clicks and indexing in Search Console helps to see what happens after each change. Trust grows slowly, so stable, honest publishing is a better approach than quick tricks that put the business at risk."
            },
            {
              type: "ul",
              items: [
                "Give each page a clear purpose and a responsible author",
                "Share sources, so visitors and the search crawler can understand where information comes from",
                "Filter out pages with no demand and no value before they go live",
                "Keep safety and privacy rules in mind when content is based on customer data",
                "Use affiliate links openly and add useful information around them"
              ],
              style: "check"
            }
          ]
        }
      ]
    },
    {
      id: "english-cases",
      title: "Типичные ситуации и как их оценивают: разбор на английском",
      tocLabel: "Ситуации",
      blocks: [
        {
          type: "p",
          text: "Англоязычные руководства обычно разбирают правило на конкретных ситуациях. Ниже они собраны на английском вместе с короткими пояснениями, чтобы проще было сопоставлять их с первоисточниками и обсуждениями."
        }
      ],
      subsections: [
        {
          title: "Common cases and how they are judged",
          blocks: [
            {
              type: "p",
              text: "Scaled content abuse applies to any kind of content, not only to articles. A company can break the policy with local pages for every city, product descriptions copied from a supplier, category pages filled with generated text or a glossary where every entry says the same thing with a different name. The method does not matter: the question is whether the pages exist mainly to rank, and whether they add something for the reader."
            },
            {
              type: "table",
              caption: "Типичные ситуации и оценка",
              head: [],
              rows: [
                [
                  "Situation",
                  "Why it can be a problem",
                  "Safer approach"
                ],
                [
                  "Local pages for hundreds of cities with one template",
                  "only the location changes, the rest is identical",
                  "one useful page per real office or service area"
                ],
                [
                  "Product descriptions copied from a supplier",
                  "the same text appears on many websites",
                  "add original details, photos and reviews"
                ],
                [
                  "Articles written by AI from a list of keywords",
                  "volume is the goal, nobody checks the facts",
                  "editor reviews every draft and adds expert input"
                ],
                [
                  "Scraped or republished content",
                  "the site only repeats what other sources say",
                  "cite sources and add analysis or a clear point of view"
                ],
                [
                  "Many sites created to hide the scale",
                  "the same content is spread across several domains",
                  "keep one strong site with a clear purpose"
                ],
                [
                  "Tag and category pages filled with generic text",
                  "pages exist for search engines, not for visitors",
                  "merge, or remove pages with no demand"
                ]
              ],
              textOnly: true
            },
            {
              type: "p",
              text: "Doorway pages and hacked content are covered by other spam policies, but the logic is similar: the policy targets pages that do not serve visitors. This is why many teams audit all low-value areas together instead of fixing one policy at a time."
            }
          ]
        },
        {
          title: "What usually triggers a review",
          blocks: [
            {
              type: "p",
              text: "Google does not publish a full list of signals, and nobody outside the company can say how a particular site was flagged. In practice, public discussions among site owners describe a similar pattern: a rapid increase in the number of pages, a sharp change in publishing speed, near-identical structure across hundreds of URLs, and very little engagement. A manual action is shown in Search Console, while an algorithmic drop has no notice, so owners often compare the date of the traffic decline with the dates of known updates."
            },
            {
              type: "ul",
              items: [
                "Check how many pages were published in the last months and who approved them",
                "Compare pages that get traffic with pages that get no impressions at all",
                "Look for identical paragraphs, repeated headings and copied descriptions",
                "Verify claims, prices and dates before a page goes live",
                "Keep a written workflow for editing, review and removal of weak pages"
              ],
              style: "check"
            }
          ]
        },
        {
          title: "How to fix a site step by step",
          blocks: [
            {
              type: "p",
              text: "Start with an audit of the whole site, not only the pages you suspect. Count the pages by type, mark those with original value and those without, and decide what to do with each group. The detailed plan below follows the logic Google describes: improve what can be useful, consolidate what overlaps, and remove what cannot be saved."
            },
            {
              type: "steps",
              items: [
                {
                  title: "Run an audit",
                  text: "list all pages by template, topic and traffic"
                },
                {
                  title: "Determine the reason",
                  text: "find why each group exists and who it serves"
                },
                {
                  title: "Consolidate duplicates",
                  text: "merge overlapping pages and redirect old addresses to the best version"
                },
                {
                  title: "Improve what remains",
                  text: "add research, expert editing, examples and a clear author or brand profile"
                },
                {
                  title: "Remove the rest",
                  text: "delete or block pages with no value and update the sitemap"
                },
                {
                  title: "Send a request",
                  text: "if there was a manual action, explain the changes and receive a decision in Search Console"
                }
              ]
            },
            {
              type: "p",
              text: "After a manual action is lifted, the site should continue to follow the same rules. Algorithmic recovery may take time, because systems need to re-evaluate the site, and Google does not promise a specific date. Keep a record of what you changed, so the team can learn from the case and avoid repeating the tactics that created the problem."
            }
          ]
        },
        {
          title: "Marketing teams, agencies and editorial rules",
          blocks: [
            {
              type: "p",
              text: "Scaled content is often a marketing decision, not a technical one. A company that wants more visibility may ask an agency to launch hundreds of pages, and the agency may deliver a long list of variation pages with the same text. Think about what the reader gets from each page: which question it answers, which problem it solves and why it is different from the page next to it. If the main answer is only a different word in the title, the strategy invites a penalty."
            },
            {
              type: "p",
              text: "Editorial rules help to keep behavior consistent across the team. Set a written standard for sources, studies and claims, define who verifies facts, and keep a log of changes. Agencies should state in the contract which tools they use, how the content is produced and who reviews it. This means that responsibility stays with the site owner, even when the work is done by someone else."
            },
            {
              type: "ul",
              items: [
                "Ask which pages will be launched, and how each one will serve a real visitor",
                "Tell authors to avoid keyword stuffing and filler words",
                "Ensure that stories, videos, media and analytics support the text instead of replacing it",
                "Separate paid placements and sales pages from editorial content",
                "Do not move the same text between several sites in the hope of reaching more people"
              ],
              style: "check"
            }
          ]
        },
        {
          title: "Does the policy cover email, social media and apps?",
          blocks: [
            {
              type: "p",
              text: "The policy covers content that appears in Google Search, so a newsletter, a social media post or an app is outside it. But web pages built from the same material are covered, whatever channel the material came from. Real contact details, an address, rights information and a clear company profile do not protect a page by themselves, yet they help visitors to judge who is behind the site and why the page exists."
            }
          ]
        },
        {
          title: "Reading the policy signals correctly",
          blocks: [
            {
              type: "p",
              text: "This part of the guide helps to understand how the signals fit together. A pricing page, a blog with posts, a hosting plan or a service offering can all include repeated blocks without any violation. The policy applies when the whole set of pages breaks the rule: drafts published without review, translating other sources, republishing the same version under a new name, or a plan to increase the number of URLs with no clear reason. Learn what your own site contains, know which part of it was written by a person, and send only the pages with real value to the index. If a site receives a notice, submit a reconsideration request only after every location with the problem is fixed, and share the changes in a short report."
            }
          ]
        },
        {
          title: "Alternatives to mass pages: practical tips",
          blocks: [
            {
              type: "p",
              text: "Many teams ask what to do instead of publishing thousands of similar pages. The aim is to give a reader something clearly useful in one place, and there are several ways to do it. Consider a single strong resource page instead of dozens of thin ones, a tool or calculator that answers a real need, or a report with fresh data that other sites want to cite. A guide with a complete explanation, individual examples and a clear structure can serve the same queries better than a large set of near-identical entries."
            },
            {
              type: "table",
              caption: "Что делать вместо массового выпуска страниц",
              head: [],
              rows: [
                [
                  "Idea",
                  "What it gives the reader",
                  "Effort"
                ],
                [
                  "One complete guide instead of many variations",
                  "full answer in one place, easy to update",
                  "high at first, low later"
                ],
                [
                  "Tool, calculator or checklist",
                  "functionality that solves a task",
                  "medium"
                ],
                [
                  "Original research or survey",
                  "fresh data that other sites can cite",
                  "high"
                ],
                [
                  "Hub page with links to useful materials",
                  "a clear path to related resources",
                  "low"
                ],
                [
                  "Comparison with real tests",
                  "verified information, not just a general summary",
                  "medium"
                ],
                [
                  "Short answers to real questions from support",
                  "content built on actual feedback",
                  "low"
                ]
              ],
              textOnly: true
            },
            {
              type: "p",
              text: "Each option requires effort, but the benefit is stable: pages that people read, share and link to do not depend on a loophole in a spam policy. When a page is limited to one idea, display it clearly, add a form of contact or a source, and make sure it can be reached from the main structure of the site without extra steps."
            }
          ]
        },
        {
          title: "Evaluating AI-assisted drafts before publication",
          blocks: [
            {
              type: "p",
              text: "Using a program to prepare a draft is not prohibited, but the result must be reviewed by a person who knows the subject. Check each claim, replace general phrases with specific facts, and remove anything that could mislead the reader. A short list helps an editor to decide whether a draft can be published, needs rewriting or should be dropped."
            },
            {
              type: "ul",
              items: [
                "Does the text answer a real question better than the pages that already exist?",
                "Can every number, name and date be verified in a reliable source?",
                "Is there a person responsible for the final version and its updates?",
                "Does the page include something the reader could not get from a generic summary?",
                "Would the page still be useful if it were found without a search query?"
              ],
              style: "check"
            }
          ]
        }
      ]
    },
    {
      id: "kontrol",
      title: "Как организовать контроль качества при большом объёме материалов",
      tocLabel: "Контроль качества",
      blocks: [
        {
          type: "p",
          text: "Если сайт публикует много материалов, правила нужно закреплять в процессе, а не надеяться на внимательность отдельных авторов. Простая схема из нескольких этапов помогает не пропускать слабые страницы и быстро возвращаться к материалам, которые устарели. Особенно важно разделять роли: тот, кто пишет, не должен быть единственным, кто проверяет результат."
        },
        {
          type: "table",
          caption: "Контрольные этапы перед публикацией и после неё",
          head: [],
          rows: [
            [
              "Этап",
              "Что проверяют",
              "Кто отвечает"
            ],
            [
              "Постановка задачи",
              "какой вопрос читателя закрывает страница",
              "редактор или специалист по контенту"
            ],
            [
              "Подготовка черновика",
              "источники, факты, собственные примеры",
              "автор"
            ],
            [
              "Проверка",
              "точность данных, уникальность вклада, отсутствие повторов",
              "редактор и эксперт"
            ],
            [
              "Публикация",
              "заголовки, структура, ссылки, дата",
              "редактор"
            ],
            [
              "Мониторинг",
              "показы, клики, интерес читателей",
              "аналитик"
            ],
            [
              "Обновление или удаление",
              "актуальность и польза спустя время",
              "владелец раздела"
            ]
          ],
          textOnly: true
        },
        {
          type: "p",
          text: "После запуска раздела полезно периодически выбирать несколько страниц и проверять их заново, как это сделал бы посетитель из поиска. Если страница не помогает ответить на вопрос, её лучше объединить с другой, доработать или убрать, чем оставлять в индексе ради количества."
        }
      ]
    },
    {
      id: "spros",
      title: "Что показывает Wordstat по теме Scaled Content Abuse",
      tocLabel: "Спрос",
      blocks: [
        {
          type: "p",
          text: "Тема узкая, и в русскоязычном поиске спрос на неё почти нулевой. По данным Wordstat за 26.10–26.11.2026 запрос «scaled content abuse» набрал 6 показов, «scaled content abuse google» — 1, а «масштабированный контент google» — 0. Термин используют в основном SEO-специалисты, которые следят за правилами Google."
        }
      ]
    },
    {
      id: "chastye-voprosy",
      title: "Частые вопросы о Scaled Content Abuse",
      tocLabel: "Вопросы"
    }
  ],
  modules: {
    id: "scaled-content-abuse-titlo",
    title: "Чем Титло поможет делать полезные страницы, а не массовый контент",
    intro: "Главный риск масштабирования — однотипные страницы без ценности. Помогает проверка структуры и полноты каждой страницы.",
    items: [
      {
        slug: "klasterizator-klyuchevykh-slov",
        title: "Кластеризация ключей",
        text: "Группирует запросы по интенту, чтобы не создавать отдельные страницы под каждую вариацию запроса."
      },
      {
        slug: "analiz-relevantnosti",
        title: "Анализ релевантности",
        text: "Показывает, насколько полно страница раскрывает тему по сравнению с ТОП."
      }
    ]
  },
  related: [
    "Site Reputation Abuse",
    "Helpful Content Update",
    "Core Update",
    "Manual Action",
    "Дорвей",
    "Генеративный контент",
    "Тонкий контент",
    "Рерайтинг",
    "Уникальность текста",
    "E-E-A-T"
  ],
  takeaways: [
    "Scaled Content Abuse — правило Google о спаме против массового создания неоригинальных страниц ради позиций.",
    "Правило появилось в марте 2024 года вместе с Site Reputation Abuse и правилом о доменах с истекшим сроком регистрации.",
    "Способ создания не важен: ИИ, люди и автоматика оцениваются одинаково.",
    "За нарушение грозит алгоритмическое понижение или ручные меры в Search Console.",
    "Защита — страницы под интенты, собственная ценность, редактура и удаление шаблонных страниц."
  ],
  faq: [
    {
      q: "Что такое Scaled Content Abuse?",
      a: "Это нарушение правил Google о спаме: массовое создание страниц, которые мало полезны пользователям и нужны для манипуляции ранжированием."
    },
    {
      q: "Запрещает ли Google тексты, созданные ИИ?",
      a: "Нет. Google оценивает пользу контента, а не способ создания. Нарушение — массовый выпуск ИИ-страниц без добавленной ценности."
    },
    {
      q: "Как узнать, что сайт попал под санкции?",
      a: "Ручные меры видны в Search Console в разделе «Меры, принятые вручную». Алгоритмическое понижение проявляется падением трафика без уведомления."
    },
    {
      q: "Является ли программатик SEO нарушением?",
      a: "Нет, если каждая страница построена на реальных уникальных данных и отвечает на реальный спрос. Нарушением становится выпуск шаблонных страниц, которые отличаются только ключевым словом."
    }
  ],
  datePublished: "2026-11-27",
  dateModified: "2026-11-27"
};
