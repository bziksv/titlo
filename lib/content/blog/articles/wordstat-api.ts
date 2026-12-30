import type { BlogArticle } from "../types";

export const WORDSTAT_API: BlogArticle = {
  "slug": "wordstat-api",
  "cabinetId": 740,
  "title": "Wordstat API: как получить доступ и выгрузить данные о запросах",
  "h1": "Wordstat API: как получить доступ и выгрузить данные о запросах",
  "seoTitle": "Wordstat API: как получить доступ и выгрузить данные",
  "seoDescription": "Wordstat API: какой способ подключения использовать сейчас, как получить доступ в Yandex Search API, какие методы отдают топ, динамику и регионы и как сохранить выгрузку в CSV.",
  "category": "Запросы и семантика",
  "publishedAt": "2026-12-30",
  "updatedAt": "2026-12-30",
  "readingTimeMin": 14,
  "coverImage": "/images/blog/wordstat-api/cover.webp",
  "coverAlt": "Медная машина пневмопочты с прозрачными трубками выдаёт стопку чистых карточек на деревянном столе, тёмно-синий фон, слева заголовок статьи",
  "mainQuery": "wordstat api",
  "lead": "Новому пользователю сегодня нужен Wordstat в Yandex Search API: справка Вордстата 30.12.2026 пишет, что все возможности прежнего API Вордстата теперь доступны там. Ниже — доступ, методы, запрос через curl и Python и сохранение списка фраз в CSV.",
  "relatedTerms": ["wordstat", "operatory-wordstat", "chastotnost-zaprosa", "sezonnost-zaprosov"],
  "relatedModules": ["podbor-slov-wordstat", "klasterizator-klyuchevykh-slov"],
  "relatedArticles": ["kak-sobrat-semanticheskoe-yadro"],
  "sections": [
    {
      "id": "which-api",
      "title": "Какой Wordstat API использовать сейчас",
      "tocLabel": "Какой API",
      "blocks": [
        {
          "type": "p",
          "text": "[Wordstat](/slovar/wordstat/) показывает статистику поисковых запросов к Яндексу. Программный доступ к этой статистике сейчас описан в документации Yandex Search API, в разделе Wordstat. [Справка Вордстата об API](https://yandex.ru/support2/wordstat/ru/content/api-wordstat), открытая 30.12.2026, состоит из одной фразы: все возможности API Вордстата теперь доступны в Wordstat API сервиса Yandex Search API. Поэтому новый читатель подключается через Search API, а не через прежний адрес api.wordstat.yandex.net."
        },
        {
          "type": "table",
          "caption": "Прежний API Вордстата и Wordstat в Yandex Search API",
          "head": ["", "Прежний API Вордстата", "Wordstat в Yandex Search API"],
          "rows": [
            ["Что указано 30.12.2026", "Справка Вордстата отправляет к Wordstat API в Yandex Search API", "Документация описывает методы, доступ и примеры запросов"],
            ["Адрес", "В английской странице «Structure of the API» ещё встречается api.wordstat.yandex.net", "https://searchapi.api.cloud.yandex.net"],
            ["Авторизация", "В той же английской странице пример с заголовком Authorization: Bearer и OAuth-токеном", "API-ключ сервисного аккаунта: Authorization: Api-Key. Вместо ключа можно передать IAM-токен: Authorization: Bearer"],
            ["Что нужно кроме ключа", "В текущей русской справке порядок подключения больше не описан", "Идентификатор каталога folderId и роль search-api.webSearch.user у сервисного аккаунта"],
            ["Методы", "В английской странице: /v1/topRequests, /v1/dynamics, /v1/regions, /v1/getRegionsTree", "POST /v2/wordstat/topRequests, /v2/wordstat/dynamics, /v2/wordstat/regions, /v2/wordstat/getRegionsTree"]
          ],
          "textOnly": true,
          "note": "Английская страница структуры прежнего API сохранена отдельно от русской справки. Для нового подключения ориентируйтесь на русскую справку и документацию Search API."
        },
        {
          "type": "p",
          "text": "API нужен, когда частотность, динамику или регионы надо получить для списка фраз и сохранить в таблицу. Для разовой проверки одной фразы достаточно интерфейса Вордстата. Браузерное расширение для ручного сбора, например Вордстат Ассистент, тоже остаётся ручным способом и не заменяет программный доступ."
        }
      ]
    },
    {
      "id": "access",
      "title": "Как получить доступ к Wordstat в Yandex Search API",
      "tocLabel": "Доступ",
      "blocks": [
        {
          "type": "p",
          "text": "Для запросов нужны сервисный аккаунт с ролью search-api.webSearch.user, API-ключ с областью действия yc.search-api.execute и идентификатор каталога folderId. Ключ, созданный в интерфейсе AI Studio, имеет эту область действия. Заголовок запроса: Authorization: Api-Key <ключ>. Вместо ключа можно передать IAM-токен: Authorization: Bearer <IAM-токен>."
        },
        {
          "type": "ol",
          "items": ["Войдите в AI Studio и откройте каталог, в котором будете выполнять запросы. Для запроса нужен идентификатор этого каталога, folderId.", "Создайте API-ключ. Ключ принадлежит сервисному аккаунту. Ключ, созданный в AI Studio, имеет область действия yc.search-api.execute.", "Сохраните секретную часть ключа сразу: она понадобится в заголовке Authorization: Api-Key.", "Проверьте, что у сервисного аккаунта есть роль search-api.webSearch.user."]
        },
        {
          "type": "p",
          "text": "Секретный ключ не вставляйте в код и не кладите в репозиторий. В примерах ниже он читается из переменной окружения YANDEX_SEARCH_API_KEY, а идентификатор каталога — из YANDEX_FOLDER_ID. Если ключ попал в открытый доступ, его нужно отозвать и выпустить новый."
        },
        {
          "type": "callout",
          "variant": "important",
          "text": "Запросы к Wordstat в Search API платные, кроме списка регионов. На [странице тарифов](https://aistudio.yandex.ru/ru/docs/search-api/pricing), проверенной 30.12.2026, цена за 1000 запросов с НДС: GetTop — 20 ₽, GetDynamics — 20 ₽, GetRegionsDistribution — 50 ₽, GetRegionsTree не тарифицируется. Единица тарификации — один запрос. Запросы, которые завершились внутренней ошибкой сервера или ошибкой авторизации, не тарифицируются."
        }
      ]
    },
    {
      "id": "methods",
      "title": "Какие данные отдают методы Wordstat API",
      "tocLabel": "Методы",
      "blocks": [
        {
          "type": "p",
          "text": "В [обзоре Wordstat](https://aistudio.yandex.ru/ru/docs/search-api/concepts/wordstat) перечислены четыре метода. Все запросы отправляются методом POST, параметры передаются в JSON. Общие поля: phrase — ключевая фраза, regions — идентификаторы регионов, devices — типы устройств, folderId — каталог."
        },
        {
          "type": "table",
          "caption": "Методы Wordstat в Yandex Search API",
          "head": ["Метод", "Адрес REST", "Какие данные возвращает", "Основные параметры"],
          "rows": [
            ["GetTop", "/v2/wordstat/topRequests", "Популярные запросы за последние 30 дней, которые содержат заданную фразу, и похожие запросы", "phrase, numPhrases, regions, devices, folderId"],
            ["GetDynamics", "/v2/wordstat/dynamics", "Частота запросов с фразой за период, по месяцам, неделям или дням", "phrase, period, fromDate, toDate, regions, devices, folderId"],
            ["GetRegionsDistribution", "/v2/wordstat/regions", "Распределение числа запросов с фразой по регионам за последние 30 дней", "phrase, region, devices, folderId"],
            ["GetRegionsTree", "/v2/wordstat/getRegionsTree", "Дерево регионов и их кодов", "folderId"]
          ],
          "textOnly": true
        },
        {
          "type": "p",
          "text": "У GetTop поле numPhrases задаёт число фраз в ответе: по умолчанию 50, максимум 2000. В ответе есть totalCount — число запросов, которые содержат все слова фразы независимо от порядка, массив results с популярными запросами и массив associations с похожими запросами. У каждой фразы есть phrase и count."
        },
        {
          "type": "p",
          "text": "У GetDynamics поле period принимает PERIOD_MONTHLY, PERIOD_WEEKLY или PERIOD_DAILY. Период задают полями fromDate и toDate. В ответе у каждой точки есть date, count и share — доля таких запросов от общего числа запросов к Яндексу."
        },
        {
          "type": "p",
          "text": "У GetRegionsDistribution поле region задаёт уровень: REGION_ALL — везде и по умолчанию, REGION_CITIES — только города, REGION_REGIONS — только регионы. В ответе есть region, count, share и affinityIndex — отношение доли запросов в регионе к их доле по стране. Коды регионов берите из GetRegionsTree: там у узла есть id, label и children. Например, в примере документации 213 — Москва."
        },
        {
          "type": "p",
          "text": "Устройства передаются значениями DEVICE_ALL, DEVICE_DESKTOP, DEVICE_PHONE и DEVICE_TABLET. В официальном описании API фраза ограничена 400 символами, список regions — 100 элементами, список devices — тремя."
        },
        {
          "type": "p",
          "text": "Регион и устройство выбирают до выгрузки и записывают рядом с результатом. Если в одном файле смешать Москву и все регионы или телефоны и все устройства, частотности нельзя сравнивать между собой. Для одного города передайте его код в regions, например 213 для Москвы. Если регион не указан, учитываются запросы из любого региона."
        },
        {
          "type": "p",
          "text": "GetRegionsDistribution не фильтрует один регион списком regions: он показывает, как запросы с фразой распределены по городам или регионам. Его имеет смысл вызывать, когда нужно понять, где фразу ищут чаще относительно страны, а не когда нужна частотность в одном городе."
        },
        {
          "type": "code",
          "caption": "Тело запроса GetRegionsDistribution",
          "code": "{\n  \"phrase\": \"мойка окон\",\n  \"region\": \"REGION_CITIES\",\n  \"devices\": [\"DEVICE_ALL\"],\n  \"folderId\": \"<идентификатор_каталога>\"\n}"
        },
        {
          "type": "p",
          "text": "Адрес: https://searchapi.api.cloud.yandex.net/v2/wordstat/regions. GetRegionsTree вызывают один раз и сохраняют дерево: коды потом подставляют в regions других методов. В теле достаточно folderId."
        },
        {
          "type": "p",
          "text": "Доля share в динамике помогает сравнить периоды, когда общий спрос в Яндексе меняется. Само число count показывает количество запросов с фразой за интервал. Для сезонности смотрите ряд целиком, а не одну точку."
        }
      ]
    },
    {
      "id": "first-request",
      "title": "Первый запрос и разбор ответа",
      "tocLabel": "Первый запрос",
      "blocks": [
        {
          "type": "p",
          "text": "Пример ниже запрашивает популярные запросы по фразе «уборка квартиры» для Москвы. Ключ и каталог подставляются из переменных окружения, поэтому сам ключ в команде не записан."
        },
        {
          "type": "code",
          "caption": "curl: популярные запросы GetTop",
          "code": "curl \\\n  --request POST \\\n  --header \"Authorization: Api-Key $YANDEX_SEARCH_API_KEY\" \\\n  --header \"Content-Type: application/json\" \\\n  --data \"{\\\"phrase\\\":\\\"уборка квартиры\\\",\\\"numPhrases\\\":100,\\\"regions\\\":[\\\"213\\\"],\\\"devices\\\":[\\\"DEVICE_ALL\\\"],\\\"folderId\\\":\\\"$YANDEX_FOLDER_ID\\\"}\" \\\n  \"https://searchapi.api.cloud.yandex.net/v2/wordstat/topRequests\""
        },
        {
          "type": "p",
          "text": "Ответ содержит totalCount, results и associations. Числа в образце ниже условные и нужны только для разбора полей. Имена полей совпадают с документацией."
        },
        {
          "type": "code",
          "caption": "Иллюстративный ответ GetTop, числа условные",
          "code": "{\n  \"totalCount\": \"1200\",\n  \"results\": [\n    {\"phrase\": \"уборка квартиры\", \"count\": \"1200\"},\n    {\"phrase\": \"уборка квартиры цена\", \"count\": \"210\"}\n  ],\n  \"associations\": [\n    {\"phrase\": \"уборка квартиры вакансии\", \"count\": \"90\"}\n  ]\n}"
        },
        {
          "type": "p",
          "text": "totalCount относится к исходной фразе. results — запросы, содержащие её слова. associations — похожие запросы, их нельзя без проверки считать целевыми: в образце «уборка квартиры вакансии» относится к поиску работы, а не к заказу уборки."
        },
        {
          "type": "p",
          "text": "Для динамики тело запроса другое. В примере период задан с 1 октября 2025 года по 30 сентября 2026 года, с помесячной детализацией."
        },
        {
          "type": "code",
          "caption": "Тело запроса GetDynamics",
          "code": "{\n  \"phrase\": \"мойка окон\",\n  \"period\": \"PERIOD_MONTHLY\",\n  \"fromDate\": \"2025-10-01T00:00:00Z\",\n  \"toDate\": \"2026-09-30T00:00:00Z\",\n  \"regions\": [\"213\"],\n  \"devices\": [\"DEVICE_ALL\"],\n  \"folderId\": \"<идентификатор_каталога>\"\n}"
        },
        {
          "type": "p",
          "text": "Адрес этого запроса: https://searchapi.api.cloud.yandex.net/v2/wordstat/dynamics. Заголовок авторизации тот же: Authorization: Api-Key."
        },
        {
          "type": "p",
          "text": "Формат ответа — JSON. Поля ответа GetTop: totalCount, results и associations."
        }
      ]
    },
    {
      "id": "list",
      "title": "Как выгрузить список фраз в CSV",
      "tocLabel": "Список фраз",
      "blocks": [
        {
          "type": "p",
          "text": "Для списка фраз скрипт читает файл phrases.txt, убирает пустые строки и повторы без учёта регистра, вызывает GetTop по каждой фразе и пишет результат в wordstat.csv. В файл попадают исходная фраза, тип строки, фраза из ответа, count, регион, устройство и дата выгрузки."
        },
        {
          "type": "p",
          "text": "Пауза между фразами — одна секунда. Если сервер отвечает HTTP 429, скрипт ждёт и повторяет запрос, увеличивая паузу. Документация квот не называет код ответа при превышении, поэтому 429 здесь — распространённый код «слишком много запросов», а не цитата из справки Wordstat. Другие ошибки скрипт печатает и останавливается."
        },
        {
          "type": "code",
          "caption": "Python: список фраз, GetTop и CSV",
          "code": "#!/usr/bin/env python3\n\"\"\"Выгрузка популярных запросов Wordstat через Yandex Search API в CSV.\n\nКлюч читается из переменной окружения YANDEX_SEARCH_API_KEY,\nидентификатор каталога — из YANDEX_FOLDER_ID.\n\"\"\"\nimport csv\nimport json\nimport os\nimport sys\nimport time\nimport urllib.error\nimport urllib.request\n\nURL = \"https://searchapi.api.cloud.yandex.net/v2/wordstat/topRequests\"\nAPI_KEY = os.environ.get(\"YANDEX_SEARCH_API_KEY\", \"\")\nFOLDER_ID = os.environ.get(\"YANDEX_FOLDER_ID\", \"\")\nREGION = \"213\"  # Москва\nPAUSE_SECONDS = 1.0\nMAX_RETRIES = 4\n\n\ndef get_top(phrase):\n    body = json.dumps({\n        \"phrase\": phrase,\n        \"numPhrases\": 100,\n        \"regions\": [REGION],\n        \"devices\": [\"DEVICE_ALL\"],\n        \"folderId\": FOLDER_ID,\n    }).encode(\"utf-8\")\n    request = urllib.request.Request(\n        URL,\n        data=body,\n        method=\"POST\",\n        headers={\n            \"Authorization\": \"Api-Key \" + API_KEY,\n            \"Content-Type\": \"application/json\",\n        },\n    )\n    delay = 2.0\n    for attempt in range(MAX_RETRIES):\n        try:\n            with urllib.request.urlopen(request, timeout=30) as response:\n                return json.loads(response.read().decode(\"utf-8\"))\n        except urllib.error.HTTPError as error:\n            if error.code == 429 and attempt < MAX_RETRIES - 1:\n                time.sleep(delay)\n                delay *= 2\n                continue\n            detail = error.read().decode(\"utf-8\", \"replace\")\n            raise SystemExit(\"HTTP %s для «%s»: %s\" % (error.code, phrase, detail[:300]))\n    return None\n\n\ndef read_phrases(path):\n    seen = set()\n    phrases = []\n    with open(path, encoding=\"utf-8\") as source:\n        for line in source:\n            phrase = \" \".join(line.split())\n            key = phrase.lower()\n            if phrase and key not in seen:\n                seen.add(key)\n                phrases.append(phrase)\n    return phrases\n\n\ndef main():\n    if not API_KEY or not FOLDER_ID:\n        sys.exit(\"Задайте YANDEX_SEARCH_API_KEY и YANDEX_FOLDER_ID\")\n    phrases = read_phrases(sys.argv[1] if len(sys.argv) > 1 else \"phrases.txt\")\n    collected_at = time.strftime(\"%Y-%m-%d\")\n    with open(\"wordstat.csv\", \"w\", encoding=\"utf-8-sig\", newline=\"\") as out:\n        writer = csv.writer(out)\n        writer.writerow([\n            \"исходная фраза\", \"тип\", \"фраза из ответа\", \"count\",\n            \"регион\", \"устройство\", \"дата выгрузки\",\n        ])\n        for phrase in phrases:\n            data = get_top(phrase) or {}\n            writer.writerow([\n                phrase, \"totalCount\", phrase, data.get(\"totalCount\", \"\"),\n                REGION, \"DEVICE_ALL\", collected_at,\n            ])\n            for kind, field in ((\"results\", \"results\"), (\"associations\", \"associations\")):\n                for item in data.get(field, []):\n                    writer.writerow([\n                        phrase, kind, item.get(\"phrase\", \"\"), item.get(\"count\", \"\"),\n                        REGION, \"DEVICE_ALL\", collected_at,\n                    ])\n            time.sleep(PAUSE_SECONDS)\n    print(\"Готово: wordstat.csv, фраз:\", len(phrases))\n\n\nif __name__ == \"__main__\":\n    main()"
        },
        {
          "type": "p",
          "text": "Синтаксис скрипта проверен командой python3 -m py_compile. К реальному API скрипт не запускался: ключа для проверки нет. Перед рабочей выгрузкой проверьте одну фразу и посмотрите, что в CSV попали totalCount, results и associations."
        },
        {
          "type": "p",
          "text": "На [странице квот и лимитов](https://aistudio.yandex.ru/ru/docs/search-api/concepts/limits), проверенной 30.12.2026, для Wordstat указано 10 запросов в секунду и 1 000 000 запросов в час. Там же указано, что возвращается не больше 20 ассоциаций. Квоту можно увеличить через поддержку. Пауза в скрипте нужна, чтобы не превышать 10 запросов в секунду."
        },
        {
          "type": "table",
          "caption": "Столбцы файла wordstat.csv",
          "head": ["Столбец", "Что записано"],
          "rows": [
            ["исходная фраза", "фраза из списка, по которой отправлен запрос"],
            ["тип", "totalCount, results или associations"],
            ["фраза из ответа", "фраза, которую вернул метод"],
            ["count", "число запросов из ответа"],
            ["регион", "код региона, переданный в запросе"],
            ["устройство", "значение devices, например DEVICE_ALL"],
            ["дата выгрузки", "день, когда получен ответ"]
          ],
          "textOnly": true
        },
        {
          "type": "p",
          "text": "Строка totalCount нужна, чтобы видеть частотность исходной фразы отдельно от хвостов. Строки results и associations лучше не смешивать при отборе: похожий запрос может не содержать исходные слова и относиться к другой задаче."
        },
        {
          "type": "p",
          "text": "Если выгрузка прервалась, отметьте уже полученные фразы и продолжите с той, на которой остановились, иначе повторные запросы снова потратят квоту и будут тарифицироваться."
        },
        {
          "type": "p",
          "text": "Запуск выглядит так: сохраните скрипт как wordstat_export.py, положите фразы в phrases.txt по одной на строку, задайте переменные окружения и выполните python3 wordstat_export.py phrases.txt. Количество строк в CSV обычно больше количества исходных фраз, потому что к каждой фразе добавляются её популярные и похожие запросы."
        },
        {
          "type": "p",
          "text": "Для динамики список фраз обрабатывают так же: одна фраза — один запрос GetDynamics. В CSV для динамики сохраняют исходную фразу, date, count, share, период агрегации, регион, устройство и дату выгрузки. Не смешивайте в одном столбце count из GetTop и count из GetDynamics: первое относится к последним 30 дням, второе — к выбранному интервалу."
        }
      ]
    },
    {
      "id": "operators",
      "title": "Операторы в запросах API",
      "tocLabel": "Операторы",
      "blocks": [
        {
          "type": "p",
          "text": "Поле phrase поддерживает поисковые операторы. Полный список и смысл операторов разобраны в термине [операторы Wordstat](/slovar/operatory-wordstat/). Для API важно, где операторы действуют."
        },
        {
          "type": "p",
          "text": "Для GetDynamics при детализации по дням работают все операторы, а при детализации по неделям и месяцам — только оператор +. Проверено 30.12.2026."
        },
        {
          "type": "p",
          "text": "Если нужна динамика точной фразы по месяцам, сначала проверьте, какой оператор допустим для выбранного period. Иначе сравнение месяцев будет относиться не к той форме запроса, которую вы имели в виду."
        },
        {
          "type": "p",
          "text": "Минус-слова и оператор + меняют состав учитываемых запросов. Поэтому в CSV стоит хранить фразу в том виде, в каком она ушла в API, вместе с операторами. Иначе позже нельзя понять, почему количество запросов отличается от интерфейса Вордстата."
        }
      ]
    },
    {
      "id": "errors",
      "title": "Типичные ошибки доступа и лимитов",
      "tocLabel": "Ошибки",
      "blocks": [
        {
          "type": "p",
          "text": "При ошибке доступа сначала проверьте заголовок: для ключа нужен префикс Api-Key, для IAM-токена — Bearer. Затем проверьте роль search-api.webSearch.user, область ключа yc.search-api.execute и folderId."
        },
        {
          "type": "ul",
          "items": ["Ошибка авторизации: неверный или просроченный ключ, перепутан префикс Api-Key и Bearer, вместо секрета передан идентификатор ключа.", "Нет доступа к операции: у сервисного аккаунта нет роли search-api.webSearch.user или у ключа нет области yc.search-api.execute.", "Неверный каталог: folderId не совпадает с каталогом, в котором создан ключ.", "Превышена квота: больше 10 запросов в секунду. Уменьшите частоту и повторите позже.", "Ошибка в параметрах: фраза длиннее 400 символов, больше 100 регионов, больше трёх устройств или numPhrases вне диапазона от 1 до 2000."],
          "style": "mistakes"
        },
        {
          "type": "p",
          "text": "Не пытайтесь обойти ограничение частоты повторными параллельными запросами. Если лимита не хватает, документация квот предлагает обратиться в поддержку для изменения квоты."
        },
        {
          "type": "p",
          "text": "Если ответ пришёл, но данных меньше, чем ожидалось, проверьте параметры. Маленькое значение numPhrases обрезает список. Неверный код региона меняет географию."
        }
      ]
    },
    {
      "id": "semantic",
      "title": "Как использовать выгрузку для семантического ядра",
      "tocLabel": "Для ядра",
      "blocks": [
        {
          "type": "p",
          "text": "Выгрузка даёт исходные фразы, частотность и динамику. Дальше список чистят, группируют и распределяют по страницам. Полный порядок описан в статье [как собрать семантическое ядро](/blog/kak-sobrat-semanticheskoe-yadro/)."
        },
        {
          "type": "p",
          "text": "Широкую частотность связанных фраз нельзя складывать как число уникальных пользователей: один человек может входить в несколько строк. Виды частотности разобраны в термине [частотность запроса](/slovar/chastotnost-zaprosa/). Сезонный рост смотрят по динамике, а не по одному месяцу; как читать такой ряд, описано в термине [сезонность запросов](/slovar/sezonnost-zaprosov/)."
        },
        {
          "type": "p",
          "text": "Похожие запросы из associations полезны как идеи, но среди них бывают вакансии, своими руками и другие нецелевые формулировки. Их исключают до группировки."
        }
      ]
    },
    {
      "id": "without-api",
      "title": "Когда API не нужен",
      "tocLabel": "Без API",
      "blocks": [
        {
          "type": "p",
          "text": "Если фраз немного, их можно посмотреть в интерфейсе Вордстата. Если нужен сбор по списку без программирования, подойдёт модуль Титло [«Подбор слов Wordstat»](/podbor-slov-wordstat/)."
        },
        {
          "type": "p",
          "text": "На странице модуля указано, что он собирает запросы и частоту по списку фраз, поддерживает группы, несколько регионов, устройства, исключения и выгрузку в Excel. Сбор идёт в фоне. Модуль не выдаёт доступ к Wordstat API Яндекса и не является отдельным публичным API."
        }
      ]
    },
    {
      "id": "cleaning",
      "title": "Пример: выгрузка для клининговой компании",
      "tocLabel": "Пример",
      "blocks": [
        {
          "type": "p",
          "text": "Условная клининговая компания в Москве. Исходные фразы: «уборка квартиры», «генеральная уборка», «уборка после ремонта» и «мойка окон». Аналитик запрашивает по каждой фразе популярные запросы и динамику за 12 месяцев: 4 + 4 = 8 запросов к API. Все числа ниже условные."
        },
        {
          "type": "table",
          "caption": "Условная частотность широких запросов за месяц",
          "head": ["Фраза", "Частотность за месяц", "Что делает компания"],
          "rows": [
            ["уборка квартиры", "1 200", "оставляет для главной страницы"],
            ["генеральная уборка", "700", "оставляет для отдельной страницы услуги"],
            ["уборка после ремонта", "450", "оставляет для отдельной страницы услуги"],
            ["мойка окон", "600", "смотрит динамику и готовит страницу к сезонному росту"]
          ],
          "textOnly": false,
          "note": "Числа условные. Широкие частотности связанных фраз не складываются в число уникальных пользователей."
        },
        {
          "type": "p",
          "text": "Среди связанных запросов встречается «уборка квартиры вакансии». Аналитик исключает его как нецелевой."
        },
        {
          "type": "table",
          "caption": "Условная динамика «мойка окон» по месяцам",
          "head": ["Месяц", "Запросы"],
          "rows": [
            ["январь", "420"],
            ["февраль", "390"],
            ["март", "510"],
            ["апрель", "680"],
            ["май", "820"],
            ["июнь", "740"],
            ["июль", "610"],
            ["август", "560"],
            ["сентябрь", "530"],
            ["октябрь", "490"],
            ["ноябрь", "450"],
            ["декабрь", "600"]
          ],
          "textOnly": false,
          "note": "Сумма за 12 месяцев: 6 800. Среднее: 6 800 / 12 ≈ 567. Максимум в мае (820) выше минимума в феврале (390) примерно в 2,1 раза. Числа условные."
        },
        {
          "type": "p",
          "text": "По этому ряду компания видит весенний рост и готовит страницу мойки окон к этому периоду."
        },
        {
          "type": "p",
          "text": "Восемь запросов укладываются в квоту 10 запросов в секунду и 1 000 000 запросов в час, если за это время нет других обращений. Для большого списка тот же расчёт делают заранее: число фраз умножают на число методов."
        },
        {
          "type": "p",
          "text": "Стоимость восьми запросов по тарифу от 30.12.2026: четыре вызова GetTop и четыре вызова GetDynamics по 20 ₽ за 1000 запросов дают 8 × 20 / 1000 = 0,16 ₽. Это расчёт по тарифу, а не счёт."
        }
      ]
    },
    {
      "id": "checklist",
      "title": "Короткий чек-лист выгрузки",
      "tocLabel": "Чек-лист",
      "blocks": [
        {
          "type": "ol",
          "items": ["Подключиться через Wordstat в Yandex Search API, а не через прежний адрес.", "Создать API-ключ и сохранить его в переменной окружения.", "Записать folderId, регион и устройство.", "Проверить одну фразу методом GetTop и сверить поля ответа.", "Выгрузить список с паузой и сохранить CSV с датой.", "Убрать нецелевые похожие запросы до сборки ядра."]
        }
      ]
    }
  ],
  "faq": [
    {
      "q": "Можно ли новому пользователю подключаться к api.wordstat.yandex.net?",
      "a": "Справка Вордстата 30.12.2026 пишет, что все возможности прежнего API теперь доступны в Wordstat API сервиса Yandex Search API. Для нового подключения используйте Search API."
    },
    {
      "q": "Какие данные отдаёт GetTop?",
      "a": "Популярные запросы за последние 30 дней, которые содержат заданную фразу, и похожие запросы. В ответе есть totalCount, results и associations."
    },
    {
      "q": "Нужно ли передавать ключ в коде?",
      "a": "Нет. Ключ храните в переменной окружения и подставляйте в заголовок Authorization: Api-Key."
    },
    {
      "q": "Чем results отличается от associations?",
      "a": "results — популярные запросы, содержащие заданную фразу. associations — похожие запросы. Похожие запросы нужно проверять по смыслу."
    }
  ],
  "takeaways": ["Новому пользователю нужен Wordstat в Yandex Search API: туда отправляет справка Вордстата.", "Для запроса нужны API-ключ сервисного аккаунта, роль search-api.webSearch.user и folderId.", "GetTop отдаёт популярные и похожие запросы, GetDynamics — динамику, GetRegionsDistribution — регионы, GetRegionsTree — коды регионов.", "GetTop и GetRegionsDistribution отдают данные за последние 30 дней."]
};
