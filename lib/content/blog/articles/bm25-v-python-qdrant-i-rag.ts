import type { BlogArticle } from "../types";

export const BM25_V_PYTHON_QDRANT_I_RAG: BlogArticle = {
  "slug": "bm25-v-python-qdrant-i-rag",
  "cabinetId": 785,
  "title": "Как использовать BM25 в Python, Qdrant и RAG",
  "h1": "Как использовать BM25 в Python, Qdrant и RAG",
  "seoTitle": "BM25 в Python, Qdrant и RAG: как настроить поиск",
  "seoDescription": "Как подготовить русский текст для BM25, запустить поиск в Python и Qdrant, объединить его с векторным поиском и передать найденные фрагменты в RAG.",
  "category": "Тексты и релевантность",
  "publishedAt": "2026-12-31",
  "updatedAt": "2026-12-31",
  "readingTimeMin": 12,
  "coverImage": "/images/blog/bm25-v-python-qdrant-i-rag/cover.webp",
  "coverAlt": "Стеклянный куб со светящейся сетью на старых книгах рядом с растением, заголовок «BM25 в Python, Qdrant и RAG: как использовать»",
  "mainQuery": "qdrant bm25",
  "lead": "BM25 в Python можно запустить библиотекой rank-bm25, а в Qdrant — полнотекстовым индексом или разреженными векторами. Такой поиск хорошо находит точные слова, названия и артикулы, а для вопросов другими словами его объединяют с векторным поиском. Ниже все примеры запущены на условной справке питомника растений, и рядом показан фактический вывод.",
  "sections": [
    {
      "id": "kogda",
      "title": "Когда BM25 полезен в собственном поиске и RAG",
      "tocLabel": "Когда нужен BM25",
      "blocks": [
        {
          "type": "p",
          "text": "[BM25](/slovar/bm25/) оценивает, насколько документ подходит запросу по совпадению слов. Редкие слова получают больший вес, а длина документа учитывается отдельно. Формула, история алгоритма и отличие от [TF-IDF](/slovar/tf-idf/) разобраны в словаре; здесь речь о том, как запустить такой поиск в Python и Qdrant и передать найденные фрагменты в RAG."
        },
        {
          "type": "p",
          "text": "BM25 полезен, когда пользователь ищет точное название, артикул, сорт или формулировку из документа. Векторный поиск сравнивает смысл текстов и может найти ответ, сформулированный другими словами, но точный код товара для него не всегда важнее похожего описания. Поэтому BM25 часто оставляют базовым поиском и сравнивают с ним более сложные варианты."
        },
        {
          "type": "p",
          "text": "RAG, или retrieval-augmented generation, сначала находит фрагменты в своей коллекции, а затем передаёт их языковой модели вместе с вопросом. Качество ответа зависит от того, какие фрагменты нашлись. Если поиск не вернул нужный текст, модель его не увидит."
        },
        {
          "type": "p",
          "text": "В документации Qdrant поиск по словам называют lexical search или keyword search, а поиск по смыслу — semantic search. BM25 относится к первому варианту. Hybrid search объединяет оба списка результатов. Это разделение полезно, когда нужно решить, какой поиск запускать первым: для артикула достаточно lexical search, для вопроса другими словами стоит сравнить его с vector search."
        },
        {
          "type": "p",
          "text": "Лексический поиск опирается на совпадение слов. Если нужная формулировка новая для коллекции, но смысл тот же, lexical search может не найти ответ. Тогда сравнивают его с поиском по эмбеддингам. BM25 остаётся понятной базой: видно, какие слова совпали и почему документ попал в результаты."
        }
      ]
    },
    {
      "id": "podgotovka",
      "title": "Как подготовить русские тексты к поиску",
      "tocLabel": "Подготовка текстов",
      "blocks": [
        {
          "type": "p",
          "text": "BM25 сравнивает токены, поэтому документы и запрос нужно обрабатывать одинаково. Если в документе слово приведено к начальной форме, а в запросе оставлена другая форма, совпадения не будет."
        },
        {
          "type": "ol",
          "items": ["Приведите текст к нижнему регистру. Для русского текста решите, что делать с буквой «ё»: в примере ниже она заменяется на «е».", "Разбейте текст на слова. Обычное разбиение по непробельным символам отделяет дефис, поэтому артикул «У-120» превращается в «у» и «120». Если дефис — часть артикула, сохраните его в токене.", "Удалите [стоп-слова](/slovar/stop-slova/), если они мешают. Для коротких запросов проверьте, что служебное слово не является частью названия или артикула.", "При необходимости примените [стемминг](/slovar/stemming/) или [лемматизацию](/slovar/lemmatizatsiya/). Стемминг отбрасывает окончание, лемматизация приводит слово к словарной форме."]
        },
        {
          "type": "p",
          "text": "Большие страницы лучше делить на фрагменты, чтобы найденный кусок можно было передать модели целиком. У каждого фрагмента сохраните идентификатор исходной страницы и адрес источника. Тогда в ответе можно указать, откуда взят текст, а при обновлении страницы заменить все её фрагменты."
        },
        {
          "type": "p",
          "text": "Библиотека rank-bm25 сама текст не обрабатывает: она принимает уже готовые списки токенов. FastEmbed для модели Qdrant/bm25 обрабатывает текст сам. По умолчанию language равен english, поэтому для русских документов его нужно задать явно. В исходном коде FastEmbed 0.10.1 русский есть среди поддерживаемых языков: для него используется стеммер Snowball и список русских стоп-слов. Тот же режим применяется к запросу."
        },
        {
          "type": "p",
          "text": "Токенизатор Qdrant по умолчанию, word tokenizer, делит текст по символам, которые не являются буквами или цифрами, и приводит слова к нижнему регистру. Поэтому «У-120» в полнотекстовом индексе становится токенами «у» и «120». В локальном режиме qdrant-client 1.21.0 это видно по функции разбиения: она повторяет серверный word tokenizer. Артикул при этом всё равно находится, если обе части есть в документе, но число 120 само по себе перестаёт быть уникальным признаком."
        },
        {
          "type": "p",
          "text": "У модели Qdrant/bm25 в FastEmbed дефис тоже разделяет части. При language=\"russian\" токен «у» входит в список русских stopwords и отбрасывается, поэтому в разреженном векторе запроса «У-120» остаётся только «120». Это не мешает найти фрагмент про удобрение в нашей коллекции, но показывает, почему артикулы нужно проверять отдельно."
        },
        {
          "type": "p",
          "text": "Русский стеммер Snowball в FastEmbed 0.10.1 сводит «тую» и «туи» к основе «ту», поэтому запрос «полив туи» находит описание туи. При этом «полив» становится «пол», а «поливайте» — «полива»: эти формы не совпадают. «Подкормить» становится «подкорм», а «подкормка» — «подкормк», поэтому вопрос и текст справки не совпадают и после стемминга. Английский стеммер, который включён по умолчанию, русские слова не меняет: «полив», «поливайте», «тую» и «туи» остаются как есть."
        },
        {
          "type": "p",
          "text": "Если большие документы делят на части, этот шаг называют chunking. Для поиска важно, чтобы фрагмент оставался самостоятельным: в нём есть ответ, а не обрывок соседнего раздела. Идентификатор исходной страницы позволяет потом заменить все фрагменты одной страницы."
        },
        {
          "type": "p",
          "text": "Стоп-слова стоит проверять на своих данных. В русском списке FastEmbed есть «у», поэтому часть артикула пропадает. Если артикулы короткие и содержат служебные слова, отключите stopwords или задайте свой список. Документы и query при этом должны использовать один и тот же список."
        },
        {
          "type": "p",
          "text": "Новый документ обрабатывайте тем же токенизатором, что и старые. Если позже включить stemming, пересчитайте все документы и запросы. Иначе в одном индексе окажутся разные формы одного слова."
        },
        {
          "type": "p",
          "text": "Для русского текста локальный режим qdrant-client подходит для проверки токенизатора по умолчанию. Если нужен стеммер Snowball на полнотекстовом индексе, используйте server Qdrant: в локальном режиме другие параметры текстового индекса не поддерживаются."
        },
        {
          "type": "p",
          "text": "Одинаковая обработка нужна и для нового document, и для query. Если stemming включён только при записи, другая словоформа в query не совпадёт со stem в индексе."
        }
      ]
    },
    {
      "id": "python",
      "title": "Как сделать поиск BM25 на Python",
      "tocLabel": "BM25 на Python",
      "blocks": [
        {
          "type": "p",
          "text": "Ниже пример на условной справке питомника растений. Установлены rank-bm25 0.2.2 и pymorphy3 2.0.6, Python 3.13.5. Метод для нескольких лучших документов называется get_top_n: он возвращает сами документы. Метод get_scores возвращает оценку каждого документа в порядке корпуса."
        },
        {
          "type": "code",
          "caption": "Python: BM25 в rank-bm25 с двумя вариантами обработки русского текста",
          "language": "python",
          "code": "\nimport re\nimport pymorphy3\nfrom rank_bm25 import BM25Okapi\n\ndocs = [\n    \"Тую западную Смарагд поливайте два раза в неделю в сухую погоду.\",\n    \"Удобрение У-120 вносите весной под хвойные растения.\",\n    \"Если листья гортензии желтеют, проверьте кислотность почвы.\",\n    \"Саженцы плодовых деревьев высаживайте весной до распускания почек.\",\n    \"Розы укрывайте на зиму после первых заморозков.\",\n    \"Доставка саженцев по области занимает от двух до пяти дней.\",\n    \"Лаванду обрезайте после цветения, чтобы куст оставался компактным.\",\n    \"Подкормка хвойных растений нужна весной, когда начинается рост побегов.\",\n]\nmorph = pymorphy3.MorphAnalyzer()\n\ndef tokenize(text, lemma=False):\n    words = re.findall(r\"[0-9a-zа-яё]+(?:-[0-9a-zа-яё]+)*\", text.lower().replace(\"ё\", \"е\"))\n    if lemma:\n        words = [morph.parse(word)[0].normal_form for word in words]\n    return words\n\nprint(\"Артикул целиком:\", tokenize(\"У-120\"))\nprint(\"Разбиение по \\\\w+:\", re.findall(r\"\\w+\", \"У-120\"))\n\nfor lemma in (False, True):\n    bm25 = BM25Okapi([tokenize(doc, lemma) for doc in docs])\n    print(\"Обработка:\", \"леммы pymorphy3\" if lemma else \"слова без лемматизации\")\n    for query in [\"У-120\", \"полив туи\", \"чем подкормить хвойные весной\", \"Смарагд\"]:\n        scores = bm25.get_scores(tokenize(query, lemma))\n        best = sorted(\n            ((i, float(score)) for i, score in enumerate(scores) if score > 0),\n            key=lambda item: (-item[1], item[0]),\n        )[:3]\n        print(\" \", query, \"->\", [(i + 1, round(score, 3)) for i, score in best])"
        },
        {
          "type": "code",
          "caption": "Результат запуска",
          "language": "text",
          "code": "Артикул целиком: ['у-120']\nРазбиение по \\w+: ['У', '120']\nОбработка: слова без лемматизации\n  У-120 -> [(2, 1.738)]\n  полив туи -> []\n  чем подкормить хвойные весной -> [(2, 2.226), (4, 0.461), (8, 0.437)]\n  Смарагд -> [(1, 1.41)]\nОбработка: леммы pymorphy3\n  У-120 -> [(2, 1.738)]\n  полив туи -> []\n  чем подкормить хвойные весной -> [(2, 1.52), (8, 1.362), (4, 0.461)]\n  Смарагд -> [(1, 1.41)]"
        },
        {
          "type": "p",
          "text": "Запрос «У-120» находит фрагмент про удобрение, потому что регулярное выражение сохраняет дефис. Запрос «Смарагд» находит описание туи. Запрос «полив туи» не находит ничего ни в исходных словах, ни после лемматизации: в тексте стоят формы «поливайте» и «тую», а леммы «полить» и «поливать», «туя» и «туй» не совпали. Лемматизация не гарантирует, что все формы одного слова станут одинаковыми."
        },
        {
          "type": "p",
          "text": "На запросе «чем подкормить хвойные весной» первым оказался фрагмент про удобрение У-120, а нужный текст про подкормку хвойных — третьим без лемматизации и вторым с ней. Совпали слова «весной» и формы слова «хвойные», а «подкормить» и «подкормка» остались разными токенами."
        },
        {
          "type": "p",
          "text": "Оценка BM25 — не вероятность и не процент. Её можно сравнивать только внутри одного запроса и одной коллекции. Документы без совпавших слов получают ноль; в примере они не выводятся. Не задавайте общий порог оценки для разных запросов."
        },
        {
          "type": "p",
          "text": "rank-bm25 — небольшая библиотека: она хранит корпус в памяти и не обращается к серверу. После изменения корпуса создайте BM25Okapi заново. Метод get_top_n возвращает документы, а get_scores — оценку каждого документа в порядке корпуса. Если нужен номер фрагмента, сохраните его рядом с текстом."
        },
        {
          "type": "p",
          "text": "Оценка зависит от частоты слова в документе и от того, насколько это слово редкое в корпусе. Длинный документ не получает преимущество только из-за длины: параметр b уменьшает вклад длины. Это важно для справки, где одно описание короткое, а другое длинное."
        }
      ]
    },
    {
      "id": "qdrant",
      "title": "Как настроить BM25 в Qdrant",
      "tocLabel": "BM25 в Qdrant",
      "blocks": [
        {
          "type": "p",
          "text": "Документация Qdrant сейчас рекомендует BM25 на полнотекстовом индексе, а не на разреженных векторах модели qdrant/bm25. Индекс строится по тексту, который уже лежит в payload, и сам считает среднюю длину документа. В примере гибридного поиска Qdrant указывает, что такой индекс с оценкой BM25 доступен начиная с версии 1.20."
        },
        {
          "type": "p",
          "text": "Второй способ — разреженный вектор, в котором каждое измерение соответствует слову. Вектор можно получить моделью qdrant/bm25 на сервере или библиотекой FastEmbed на стороне клиента. Для разреженного вектора BM25 в коллекции задают modifier=\"idf\": IDF считается на стороне Qdrant. У модели разреженных векторов по умолчанию английский стемминг и английские стоп-слова, поэтому для русского языка параметр language нужно указать и при записи, и при запросе."
        },
        {
          "type": "p",
          "text": "Примеры запускались в локальном режиме qdrant-client 1.21.0, без отдельного сервера Qdrant. В этом режиме полнотекстовый запрос работает только с настройками токенизации по умолчанию: без стемминга и без удаления стоп-слов. Русский стемминг полнотекстового индекса на сервере здесь не проверялся. Разреженные векторы считались FastEmbed 0.10.1 с language=\"russian\". Плотные векторы считались моделью sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2."
        },
        {
          "type": "code",
          "caption": "Python: BM25 и гибридный поиск в локальном Qdrant",
          "language": "python",
          "code": "\nfrom qdrant_client import QdrantClient, models\nfrom fastembed import SparseTextEmbedding, TextEmbedding\n\ndocs = [\n    (1, \"spravka/tuya\", \"Тую западную Смарагд поливайте два раза в неделю в сухую погоду.\"),\n    (2, \"spravka/udobreniya\", \"Удобрение У-120 вносите весной под хвойные растения.\"),\n    (3, \"spravka/gortenziya\", \"Если листья гортензии желтеют, проверьте кислотность почвы.\"),\n    (4, \"spravka/posadka\", \"Саженцы плодовых деревьев высаживайте весной до распускания почек.\"),\n    (5, \"spravka/rozy\", \"Розы укрывайте на зиму после первых заморозков.\"),\n    (6, \"spravka/dostavka\", \"Доставка саженцев по области занимает от двух до пяти дней.\"),\n    (7, \"spravka/lavanda\", \"Лаванду обрезайте после цветения, чтобы куст оставался компактным.\"),\n    (8, \"spravka/uhod\", \"Подкормка хвойных растений нужна весной, когда начинается рост побегов.\"),\n]\ntexts = [text for _, _, text in docs]\n\nclient = QdrantClient(\":memory:\")\nclient.create_collection(\n    collection_name=\"pitomnik\",\n    vectors_config={\"dense\": models.VectorParams(size=384, distance=models.Distance.COSINE)},\n    sparse_vectors_config={\"bm25\": models.SparseVectorParams(modifier=models.Modifier.IDF)},\n)\nclient.create_payload_index(\n    collection_name=\"pitomnik\",\n    field_name=\"text\",\n    field_schema=models.TextIndexParams(type=models.TextIndexType.TEXT, scoring=True),\n)\n\nbm25 = SparseTextEmbedding(model_name=\"Qdrant/bm25\", language=\"russian\")\ndense = TextEmbedding(model_name=\"sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2\")\nsparse_vectors = list(bm25.embed(texts))\ndense_vectors = list(dense.embed(texts))\n\nclient.upsert(\n    collection_name=\"pitomnik\",\n    points=[\n        models.PointStruct(\n            id=pid,\n            vector={\n                \"dense\": dense_vectors[i].tolist(),\n                \"bm25\": models.SparseVector(\n                    indices=sparse_vectors[i].indices.tolist(),\n                    values=sparse_vectors[i].values.tolist(),\n                ),\n            },\n            payload={\"text\": text, \"source\": source},\n        )\n        for i, (pid, source, text) in enumerate(docs)\n    ],\n)\n\ndef show(label, result):\n    rows = [(p.id, round(float(p.score), 3)) for p in result.points]\n    print(label, rows)\n\nfor query in [\"У-120\", \"полив туи\", \"чем подкормить хвойные весной\"]:\n    show(\"полнотекстовый BM25 | \" + query, client.query_points(\n        \"pitomnik\", query=models.TextQuery(text=query), using=\"text\", limit=3\n    ))\n    sparse_query = list(bm25.query_embed(query))[0]\n    show(\"разреженный BM25 | \" + query, client.query_points(\n        \"pitomnik\",\n        query=models.SparseVector(\n            indices=sparse_query.indices.tolist(),\n            values=sparse_query.values.tolist(),\n        ),\n        using=\"bm25\",\n        limit=3,\n    ))\n    dense_query = list(dense.query_embed(query))[0].tolist()\n    show(\"плотный вектор | \" + query, client.query_points(\n        \"pitomnik\", query=dense_query, using=\"dense\", limit=3\n    ))\n    show(\"гибрид RRF | \" + query, client.query_points(\n        \"pitomnik\",\n        prefetch=[\n            models.Prefetch(query=models.TextQuery(text=query), using=\"text\", limit=5),\n            models.Prefetch(query=dense_query, using=\"dense\", limit=5),\n        ],\n        query=models.RrfQuery(rrf=models.Rrf()),\n        limit=3,\n    ))"
        },
        {
          "type": "code",
          "caption": "Результат запуска",
          "language": "text",
          "code": "полнотекстовый BM25 | У-120 [(2, 3.672)]\nразреженный BM25 | У-120 [(2, 2.984)]\nплотный вектор | У-120 [(2, 0.386), (1, 0.192), (3, 0.097)]\nгибрид RRF | У-120 [(2, 1.0), (1, 0.333), (3, 0.25)]\nполнотекстовый BM25 | полив туи []\nразреженный BM25 | полив туи [(1, 2.968)]\nплотный вектор | полив туи [(4, 0.284), (7, 0.283), (1, 0.278)]\nгибрид RRF | полив туи [(4, 0.5), (7, 0.333), (1, 0.25)]\nполнотекстовый BM25 | чем подкормить хвойные весной [(2, 2.804), (4, 0.968), (8, 0.922)]\nразреженный BM25 | чем подкормить хвойные весной [(2, 3.706), (8, 3.686), (4, 1.569)]\nплотный вектор | чем подкормить хвойные весной [(8, 0.693), (4, 0.636), (2, 0.592)]\nгибрид RRF | чем подкормить хвойные весной [(2, 0.75), (8, 0.75), (4, 0.667)]"
        },
        {
          "type": "p",
          "text": "Полнотекстовый индекс и rank-bm25 на запросе «полив туи» ничего не вернули. Разреженный вектор с русским стеммингом поставил первым фрагмент про тую: формы «тую» и «туи» свелись к одной основе «ту». На запросе про подкормку полнотекстовый поиск снова поставил первым фрагмент про У-120, а фрагмент про подкормку хвойных оказался третьим. Разреженный BM25 поставил эти два фрагмента на первое и второе место с близкими оценками 3,706 и 3,686."
        },
        {
          "type": "p",
          "text": "Разреженный вектор можно получить и без отдельного вызова FastEmbed: передать текст в models.Document с model=\"Qdrant/bm25\". В локальном режиме qdrant-client 1.21.0 такой Document посчитался на этой машине. Параметр language передаётся в options. Без него действует английская обработка по умолчанию."
        },
        {
          "type": "code",
          "caption": "Python: BM25 через models.Document в локальном Qdrant",
          "language": "python",
          "code": "\nfrom qdrant_client import QdrantClient, models\n\ndocs = [\n    (1, \"Тую западную Смарагд поливайте два раза в неделю в сухую погоду.\"),\n    (2, \"Удобрение У-120 вносите весной под хвойные растения.\"),\n    (3, \"Если листья гортензии желтеют, проверьте кислотность почвы.\"),\n    (4, \"Саженцы плодовых деревьев высаживайте весной до распускания почек.\"),\n    (5, \"Розы укрывайте на зиму после первых заморозков.\"),\n    (6, \"Доставка саженцев по области занимает от двух до пяти дней.\"),\n    (7, \"Лаванду обрезайте после цветения, чтобы куст оставался компактным.\"),\n    (8, \"Подкормка хвойных растений нужна весной, когда начинается рост побегов.\"),\n]\n\ndef run(label, options):\n    client = QdrantClient(\":memory:\")\n    client.create_collection(\n        \"pitomnik\",\n        vectors_config={},\n        sparse_vectors_config={\"bm25\": models.SparseVectorParams(modifier=models.Modifier.IDF)},\n    )\n    client.upsert(\"pitomnik\", [\n        models.PointStruct(\n            id=pid,\n            vector={\"bm25\": models.Document(text=text, model=\"Qdrant/bm25\", options=options)},\n        )\n        for pid, text in docs\n    ])\n    print(label)\n    for query in [\"У-120\", \"полив туи\", \"чем подкормить хвойные весной\"]:\n        res = client.query_points(\n            \"pitomnik\",\n            query=models.Document(text=query, model=\"Qdrant/bm25\", options=options),\n            using=\"bm25\",\n            limit=3,\n        )\n        print(\" \", query, \"->\", [(p.id, round(p.score, 3)) for p in res.points])\n\nrun(\"Document qdrant/bm25, options по умолчанию\", None)\nrun(\"Document qdrant/bm25, language=russian\", {\"language\": \"russian\"})"
        },
        {
          "type": "code",
          "caption": "Результат запуска",
          "language": "text",
          "code": "Document qdrant/bm25, options по умолчанию\n  У-120 -> [(2, 5.936)]\n  полив туи -> []\n  чем подкормить хвойные весной -> [(2, 4.532), (4, 1.564), (8, 1.56)]\nDocument qdrant/bm25, language=russian\n  У-120 -> [(2, 2.984)]\n  полив туи -> [(1, 2.968)]\n  чем подкормить хвойные весной -> [(2, 3.706), (8, 3.686), (4, 1.569)]"
        },
        {
          "type": "p",
          "text": "С настройками по умолчанию Document нашёл фрагмент 2 по запросу «У-120», но запрос «полив туи» вернул пустой список. С language=\"russian\" тот же запрос поставил первым фрагмент 1, а оценки совпали с разреженными векторами FastEmbed: 2,984 для «У-120» и 2,968 для «полив туи». Значит, language нужно задавать одинаково при записи документа и при запросе."
        },
        {
          "type": "p",
          "text": "Перед настройкой решите, где хранится текст. Если текст уже лежит в payload, полнотекстовый индекс со scoring строит BM25 по этому полю. Если нужен разреженный вектор, его считает модель Qdrant/bm25 или FastEmbed. В запросе нужно указать, какой вектор или индекс используется."
        },
        {
          "type": "p",
          "text": "В примерах документации Qdrant BM25 часто считают по полю title, а dense search — по description. В справке питомника отдельного title нет, поэтому full-text index построен по полю text. Если у карточки товара есть и title, и description, их можно индексировать отдельно и объединить два лексических запроса через prefetch."
        },
        {
          "type": "p",
          "text": "Плотная модель эмбеддингов в примере — sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2. Он нужен только для сравнения с vector search. BM25 сам эмбеддинг не строит: он опирается на токены и статистику корпуса."
        },
        {
          "type": "p",
          "text": "В документации Qdrant эти способы названы по-разному. Полнотекстовый индекс, full-text index, хранит токены поля payload. Разреженный вектор, sparse vector, хранит веса слов. Плотный вектор, dense vector, хранит эмбеддинг текста. Гибридный поиск, hybrid search, объединяет результаты этих способов. Параметры k и b подбирают после проверки качества, а не до неё."
        },
        {
          "type": "p",
          "text": "Документы записывают через upsert. Текст в payload меняют через set_payload. Для разреженного вектора после изменения текста нужно заново посчитать сам вектор. Найденные фрагменты затем передают в RAG вместе с источником."
        }
      ],
      "subsections": [
        {
          "title": "Как обновлять документы",
          "blocks": [
            {
              "type": "p",
              "text": "Если текст хранится в payload и по нему построен полнотекстовый индекс, после изменения текста индекс обновляется вместе с ним. У разреженного вектора нужно заново посчитать вектор и записать точку. Удалённая точка перестаёт попадать в выдачу. Qdrant предупреждает, что статистика BM25 после удаления или обновления может некоторое время учитывать старые данные, пока оптимизатор не перестроит сегменты, поэтому оценки могут немного сдвинуться."
            },
            {
              "type": "code",
              "caption": "Python: изменение и удаление фрагмента",
              "language": "python",
              "code": "\nfrom qdrant_client import QdrantClient, models\n\ndocs = {\n    1: \"Тую западную Смарагд поливайте два раза в неделю в сухую погоду.\",\n    2: \"Удобрение У-120 вносите весной под хвойные растения.\",\n    6: \"Доставка саженцев по области занимает от двух до пяти дней.\",\n}\nclient = QdrantClient(\":memory:\")\nclient.create_collection(\"pitomnik\", vectors_config={})\nclient.create_payload_index(\n    \"pitomnik\", \"text\",\n    field_schema=models.TextIndexParams(type=models.TextIndexType.TEXT, scoring=True),\n)\nclient.upsert(\"pitomnik\", [models.PointStruct(id=i, vector={}, payload={\"text\": t}) for i, t in docs.items()])\n\ndef found(q):\n    res = client.query_points(\"pitomnik\", query=models.TextQuery(text=q), using=\"text\", limit=3)\n    return [(p.id, round(p.score, 3)) for p in res.points]\n\nprint(\"до изменения, «летом»:\", found(\"летом\"))\nclient.set_payload(\"pitomnik\", payload={\"text\": \"Удобрение У-120 вносите весной и летом под хвойные растения.\"}, points=[2])\nprint(\"после изменения фрагмента 2, «летом»:\", found(\"летом\"))\nprint(\"до удаления, «доставка»:\", found(\"доставка\"))\nclient.delete(\"pitomnik\", points_selector=models.PointIdsList(points=[6]))\nprint(\"после удаления фрагмента 6, «доставка»:\", found(\"доставка\"))"
            },
            {
              "type": "code",
              "caption": "Результат запуска",
              "language": "text",
              "code": "до изменения, «летом»: []\nпосле изменения фрагмента 2, «летом»: [(2, 0.994)]\nдо удаления, «доставка»: [(6, 0.994)]\nпосле удаления фрагмента 6, «доставка»: []"
            }
          ]
        },
        {
          "title": "Какие параметры задают обработку текста и оценку",
          "blocks": [
            {
              "type": "p",
              "text": "Ниже перечислены параметры, которые есть в FastEmbed 0.10.1 и в моделях qdrant-client 1.21.0. Список получен из сигнатуры класса и полей моделей."
            },
            {
              "type": "code",
              "caption": "Python: параметры BM25 в FastEmbed и Qdrant",
              "language": "python",
              "code": "\nimport inspect\nfrom fastembed import SparseTextEmbedding\nfrom qdrant_client import models\n\nbm25 = SparseTextEmbedding(model_name=\"Qdrant/bm25\", language=\"russian\")\nprint(\"FastEmbed Bm25 parameters:\")\nprint(inspect.signature(type(bm25.model).__init__))\nprint(\"language:\", bm25.model.language)\nprint(\"avg_len:\", bm25.model.avg_len)\nprint(\"k:\", getattr(bm25.model, \"k\", None), \"b:\", getattr(bm25.model, \"b\", None))\nprint(\"disable_stemmer:\", bm25.model.disable_stemmer)\nprint(\"stopwords count:\", len(bm25.model.stopwords))\n\nprint(\"TextIndexParams fields:\", list(models.TextIndexParams.model_fields))\nprint(\"Bm25Params fields:\", list(models.Bm25Params.model_fields))\nprint(\"SparseVectorParams fields:\", list(models.SparseVectorParams.model_fields))\nprint(\"Document fields:\", list(models.Document.model_fields))\nprint(\"Rrf fields:\", list(models.Rrf.model_fields))"
            },
            {
              "type": "code",
              "caption": "Результат запуска",
              "language": "text",
              "code": "FastEmbed Bm25 parameters:\n(self, model_name: str, cache_dir: str | None = None, k: float = 1.2, b: float = 0.75, avg_len: float = 256.0, language: str = 'english', token_max_length: int = 40, disable_stemmer: bool = False, specific_model_path: str | None = None, stemmer: fastembed.sparse.bm25.Stemmer | None = None, stopwords: set[str] | None = None, **kwargs: Any)\nlanguage: russian\navg_len: 256.0\nk: 1.2 b: 0.75\ndisable_stemmer: False\nstopwords count: 151\nTextIndexParams fields: ['type', 'tokenizer', 'min_token_len', 'max_token_len', 'lowercase', 'ascii_folding', 'phrase_matching', 'stopwords', 'on_disk', 'memory', 'stemmer', 'enable_hnsw', 'scoring', 'nested']\nBm25Params fields: ['k', 'b']\nSparseVectorParams fields: ['index', 'modifier']\nDocument fields: ['text', 'model', 'options']\nRrf fields: ['k', 'weights']"
            },
            {
              "type": "table",
              "caption": "Параметры, которые влияют на BM25",
              "textOnly": true,
              "head": ["Параметр", "Где задаётся", "Что делает"],
              "rows": [
                ["language", "FastEmbed, Qdrant/bm25", "Выбирает Snowball stemmer и список stopwords. По умолчанию english."],
                ["disable_stemmer", "FastEmbed", "Отключает stemming и встроенные stopwords."],
                ["stemmer", "FastEmbed и full-text index", "Свой stemmer вместо Snowball. В индексе Qdrant stemmer задаёт язык stemming."],
                ["stopwords", "FastEmbed и full-text index", "Список слов, которые не участвуют в поиске."],
                ["k", "FastEmbed и запрос Qdrant", "Насыщение частоты слова. По умолчанию 1.2. В rank-bm25 этот параметр называется k1 и по умолчанию равен 1.5."],
                ["b", "FastEmbed и запрос Qdrant", "Учёт длины document. По умолчанию 0.75."],
                ["avg_len", "FastEmbed", "Средняя длина document. По умолчанию 256. Full-text index считает среднюю длину по своим данным."],
                ["modifier", "sparse vector в Qdrant", "Для BM25 задают IDF."],
                ["scoring", "full-text index", "Включает оценку BM25. Без scoring индекс не ранжирует по BM25."],
                ["tokenizer", "full-text index", "По умолчанию word tokenizer."],
                ["weights", "RRF", "Веса списков results. По умолчанию каждый список учитывается одинаково."]
              ]
            },
            {
              "type": "p",
              "text": "Параметры tokenizer, stemmer и stopwords полнотекстового индекса в локальном режиме qdrant-client недоступны: запрос с такими настройками завершается ошибкой и предлагает использовать сервер Qdrant. Поэтому русский stemming полнотекстового индекса здесь не запускался."
            },
            {
              "type": "p",
              "text": "Кроме BM25, документация Qdrant описывает sparse vectors других моделей: SPLADE и miniCOIL. Они не считают BM25. Для объединения выдач кроме RRF есть DBSF. Эти варианты в примерах не запускались."
            },
            {
              "type": "p",
              "text": "Server-side inference модели qdrant/bm25 описан для Qdrant Cloud и для сервера. В локальном режиме models.Document с model=\"Qdrant/bm25\" всё же посчитал sparse vector, как показано выше. Отдельный сервер Qdrant и Docker на этой машине не использовались."
            },
            {
              "type": "p",
              "text": "У FastEmbed в сигнатуре Bm25 также есть model_name, cache_dir, token_max_length, specific_model_path и kwargs. token_max_length ограничивает длину токена. cache_dir задаёт каталог, куда скачивается модель. Эти параметры не меняют русский stemming, если language уже задан."
            },
            {
              "type": "p",
              "text": "У TextIndexParams есть поля tokenizer, min_token_len, max_token_len, lowercase, ascii_folding, phrase_matching, stopwords, stemmer, scoring и nested. min_token_len и max_token_len задают минимальное и максимальное число символов токена. ascii_folding приводит символы с диакритикой к ASCII. phrase_matching включает поиск фразы. nested индексирует каждый объект массива отдельно."
            },
            {
              "type": "p",
              "text": "Поле on_disk устарело, вместо него используется memory: оно задаёт, где хранится индекс. enable_hnsw включает дополнительные связи HNSW для поля payload. Для обычного BM25 по тексту эти поля не нужно менять. У Document есть text, model и options. У SparseVectorParams есть index и modifier. У Rrf есть k и weights."
            }
          ]
        },
        {
          "title": "Какие объекты участвуют в запросе",
          "blocks": [
            {
              "type": "p",
              "text": "Запрос в Qdrant собирается из нескольких объектов. Ниже их поля в qdrant-client 1.21.0. Это справочник для чтения кода, а не список обязательных настроек."
            },
            {
              "type": "code",
              "caption": "Python: поля объектов запроса",
              "language": "python",
              "code": "\nfrom qdrant_client import models\n\nnames = [\n    \"TextIndexParams\", \"Bm25Params\", \"SparseVectorParams\", \"Document\", \"Rrf\",\n    \"Prefetch\", \"Filter\", \"FieldCondition\", \"MatchText\", \"PayloadSchemaType\",\n    \"TokenizerType\", \"SnowballParams\", \"SparseIndexParams\", \"SearchParams\",\n    \"QueryRequest\", \"ScoredPoint\", \"UpdateResult\", \"PointStruct\",\n    \"FusionQuery\", \"RrfQuery\", \"TextQuery\", \"NearestQuery\",\n]\nfor name in names:\n    cls = getattr(models, name, None)\n    if cls is None:\n        print(name, \"нет\")\n        continue\n    fields = getattr(cls, \"model_fields\", None)\n    if fields is None:\n        print(name, \"без полей\", cls)\n        continue\n    print(name + \":\", \", \".join(fields))"
            },
            {
              "type": "code",
              "caption": "Результат запуска",
              "language": "text",
              "code": "TextIndexParams: type, tokenizer, min_token_len, max_token_len, lowercase, ascii_folding, phrase_matching, stopwords, on_disk, memory, stemmer, enable_hnsw, scoring, nested\nBm25Params: k, b\nSparseVectorParams: index, modifier\nDocument: text, model, options\nRrf: k, weights\nPrefetch: prefetch, query, using, filter, params, score_threshold, limit, lookup_from\nFilter: should, min_should, must, must_not\nFieldCondition: key, match, range, geo_bounding_box, geo_radius, geo_polygon, values_count, is_empty, is_null\nMatchText: text\nPayloadSchemaType без полей <enum 'PayloadSchemaType'>\nTokenizerType без полей <enum 'TokenizerType'>\nSnowballParams: type, language\nSparseIndexParams: full_scan_threshold, on_disk, memory, datatype\nSearchParams: hnsw_ef, exact, quantization, indexed_only, acorn, idf, max_sparse_dims\nQueryRequest: shard_key, prefetch, query, using, filter, params, score_threshold, limit, offset, with_vector, with_payload, lookup_from, with_prefetch_scores\nScoredPoint: id, version, score, payload, vector, shard_key, order_value, prefetch\nUpdateResult: operation_id, status\nPointStruct: id, vector, payload\nFusionQuery: fusion\nRrfQuery: rrf\nTextQuery: text\nNearestQuery: nearest, mmr"
            },
            {
              "type": "p",
              "text": "Prefetch задаёт предварительный поиск: query, using, filter, limit и score_threshold. Filter состоит из условий should, must и must_not. TextQuery передаёт text для BM25 по full-text index. У SearchParams есть exact и idf: exact отключает приближённый поиск, а idf задаёт корпус для IDF."
            },
            {
              "type": "p",
              "text": "ScoredPoint возвращает id, score, payload и vector. По этим полям retriever собирает fragments для RAG. UpdateResult возвращает status операции записи или удаления."
            },
            {
              "type": "p",
              "text": "TokenizerType принимает значения prefix, whitespace, word, multilingual и code. Для обычного текста по умолчанию используется word. Fusion принимает rrf или dbsf. Modifier для BM25 должен быть idf."
            }
          ]
        },
        {
          "title": "Какие методы нужны для записи и поиска",
          "blocks": [
            {
              "type": "p",
              "text": "Для примеров достаточно нескольких методов. create_collection создаёт collection, create_payload_index создаёт full-text index, upsert записывает points, query_points выполняет search. set_payload меняет text, delete удаляет point. Остальные методы из списка ниже в примерах не вызывались, но они есть в qdrant-client 1.21.0."
            },
            {
              "type": "code",
              "caption": "Python: методы клиента и FastEmbed",
              "language": "python",
              "code": "\nfrom qdrant_client import QdrantClient\nfrom fastembed import SparseTextEmbedding\n\nused = [\n    \"create_collection\",\n    \"create_payload_index\",\n    \"upsert\",\n    \"query_points\",\n    \"set_payload\",\n    \"delete\",\n    \"query_batch_points\",\n    \"scroll\",\n    \"count\",\n    \"retrieve\",\n    \"collection_exists\",\n    \"update_vectors\",\n    \"delete_vectors\",\n]\nprint(\"Методы QdrantClient, которые относятся к записи и поиску:\")\nfor name in used:\n    print(name, \"есть\" if hasattr(QdrantClient, name) else \"нет\")\n\nbm25 = SparseTextEmbedding(model_name=\"Qdrant/bm25\", language=\"russian\")\nprint(\"Методы SparseTextEmbedding:\")\nprint(\", \".join(name for name in dir(bm25) if not name.startswith(\"_\")))"
            },
            {
              "type": "code",
              "caption": "Результат запуска",
              "language": "text",
              "code": "Методы QdrantClient, которые относятся к записи и поиску:\ncreate_collection есть\ncreate_payload_index есть\nupsert есть\nquery_points есть\nset_payload есть\ndelete есть\nquery_batch_points есть\nscroll есть\ncount есть\nretrieve есть\ncollection_exists есть\nupdate_vectors есть\ndelete_vectors есть\nМетоды SparseTextEmbedding:\nEMBEDDINGS_REGISTRY, METADATA_FILE, add_custom_model, cache_dir, decompress_to_cache, download_file_from_gcs, download_files_from_huggingface, download_model, embed, list_supported_models, model, model_name, passage_embed, query_embed, retrieve_model_gcs, threads, token_count, warmup"
            },
            {
              "type": "p",
              "text": "У SparseTextEmbedding documents кодирует embed, а query кодирует query_embed. В примере использованы оба метода. passage_embed тоже есть у модели, но отдельно не запускался."
            },
            {
              "type": "p",
              "text": "query_batch_points выполняет несколько queries одним запросом. Это удобно для evaluation на наборе вопросов. scroll читает points без поиска, retrieve возвращает points по id, count считает points. Эти методы помогают проверить, что update и delete действительно изменили data."
            }
          ]
        }
      ]
    },
    {
      "id": "gibrid",
      "title": "Как объединить BM25 и векторный поиск",
      "tocLabel": "Гибридный поиск",
      "blocks": [
        {
          "type": "p",
          "text": "Оценки BM25 и косинусного сходства плотных векторов имеют разный масштаб, поэтому складывать их напрямую нельзя. Qdrant объединяет несколько выдач через prefetch и Reciprocal Rank Fusion. RRF учитывает места документов в каждой выдаче, а не исходные оценки. По умолчанию константа k равна 2, а нумерация мест начинается с нуля."
        },
        {
          "type": "p",
          "text": "В запуске выше плотный поиск по запросу «чем подкормить хвойные весной» поставил нужный фрагмент про подкормку первым. Гибрид с полнотекстовым BM25 дал фрагментам 2 и 8 одинаковую оценку 0,750, и фрагмент про удобрение остался выше. На запросе «полив туи» плотный поиск поставил нужный фрагмент третьим, и гибрид тоже оставил его третьим. Объединение не исправляет слабую выдачу автоматически: его нужно проверять на своих запросах."
        },
        {
          "type": "p",
          "text": "Плотные векторы — это [эмбеддинги](/slovar/embedding/), которые хранят в [векторной базе данных](/slovar/vektornaya-baza-dannykh/). Чем такой поиск отличается от поиска по словам, описано в статье о [семантическом поиске](/slovar/semanticheskiy-poisk/)."
        },
        {
          "type": "p",
          "text": "В документации Qdrant этот вариант называется hybrid search: dense vector отвечает за semantic search, а BM25 на full-text index — за lexical search, то есть keyword search по словам. Результаты двух prefetch объединяет fusion. Отдельно документация описывает reranking: после prefetch кандидатов можно переупорядочить другой моделью, например late interaction. Такой reranking, или реранкер, в наших запусках не использовался."
        },
        {
          "type": "p",
          "text": "Не складывайте оценку BM25 и cosine similarity напрямую. У них разный масштаб, и сумма не означает общую relevance. RRF смотрит на места в каждом списке results, поэтому документы, которые стоят высоко в обоих списках, поднимаются выше."
        },
        {
          "type": "p",
          "text": "В query API объединение задают через prefetch и query=models.RrfQuery. Каждый prefetch возвращает свой список кандидатов. Fusion не читает исходную оценку, а берёт место документа в этом списке. Если один поиск не вернул нужный фрагмент, fusion может оставить его ниже, как в примере с вопросом про подкормку."
        },
        {
          "type": "p",
          "text": "Фильтр, filtering, можно поставить внутри prefetch, чтобы оба списка results строились по одному условию, например по разделу справки. В примерах питомника filter не использовался: коллекция маленькая и без разделов."
        },
        {
          "type": "p",
          "text": "Dense vector и sparse vector можно хранить в одной collection под разными именами. В примере плотный vector называется dense, а разреженный — bm25. Query указывает using, чтобы поиск шёл по нужному vector. Для hybrid search prefetch берёт несколько таких списков, а fusion собирает общий порядок."
        },
        {
          "type": "p",
          "text": "Если dense model плохо понимает русский текст, hybrid не исправит это сам. Сначала проверьте dense search отдельно, затем BM25, и только потом объединение. Иначе непонятно, какой этап ухудшил results."
        },
        {
          "type": "p",
          "text": "RRF подходит, когда нужно объединить results без подбора шкалы оценок. Если один список важнее, у RRF есть weights. В примере weights не задавались, поэтому оба prefetch учитывались одинаково."
        }
      ]
    },
    {
      "id": "rag",
      "title": "Как передать найденные фрагменты в RAG",
      "tocLabel": "Фрагменты для RAG",
      "blocks": [
        {
          "type": "p",
          "text": "После поиска возьмите несколько лучших фрагментов, и соберите из них контекст. К каждому фрагменту добавьте источник. В инструкции попросите модель отвечать только по переданным фрагментам и прямо сказать, если ответа в них нет."
        },
        {
          "type": "code",
          "caption": "Python: сборка контекста для модели",
          "language": "python",
          "code": "\nfrom qdrant_client import QdrantClient, models\n\ndocs = [\n    (1, \"spravka/tuya\", \"Тую западную Смарагд поливайте два раза в неделю в сухую погоду.\"),\n    (2, \"spravka/udobreniya\", \"Удобрение У-120 вносите весной под хвойные растения.\"),\n    (8, \"spravka/uhod\", \"Подкормка хвойных растений нужна весной, когда начинается рост побегов.\"),\n]\nclient = QdrantClient(\":memory:\")\nclient.create_collection(\"pitomnik\", vectors_config={})\nclient.create_payload_index(\n    \"pitomnik\", \"text\",\n    field_schema=models.TextIndexParams(type=models.TextIndexType.TEXT, scoring=True),\n)\nclient.upsert(\"pitomnik\", [\n    models.PointStruct(id=pid, vector={}, payload={\"text\": text, \"source\": source})\n    for pid, source, text in docs\n])\n\nquery = \"У-120\"\nhits = client.query_points(\n    \"pitomnik\", query=models.TextQuery(text=query), using=\"text\", limit=2, with_payload=True\n).points\n\ncontext = \"\\n\".join(\n    f\"[{hit.payload['source']}] {hit.payload['text']}\" for hit in hits\n)\nprompt = (\n    \"Ответь на вопрос только по фрагментам ниже. \"\n    \"Если ответа во фрагментах нет, так и скажи. \"\n    \"Укажи источник.\\n\\n\"\n    f\"Вопрос: {query}\\n\\nФрагменты:\\n{context}\"\n)\nprint(prompt)"
        },
        {
          "type": "code",
          "caption": "Результат запуска",
          "language": "text",
          "code": "Ответь на вопрос только по фрагментам ниже. Если ответа во фрагментах нет, так и скажи. Укажи источник.\n\nВопрос: У-120\n\nФрагменты:\n[spravka/udobreniya] Удобрение У-120 вносите весной под хвойные растения."
        },
        {
          "type": "p",
          "text": "Этот код только собирает текст запроса к модели. Сама языковая модель не вызывалась, поэтому ответа модели здесь нет. В этом запуске поиск вернул один фрагмент: остальные документы коллекции не содержат слово запроса. Если поиск вернул фрагменты без нужного факта, модель не должна дополнять ответ догадкой: для этого в инструкции есть фраза о том, что ответа может не быть."
        },
        {
          "type": "p",
          "text": "В RAG поиск выполняет роль retriever: он выбирает фрагменты, а языковая модель, LLM, пишет ответ по ним. Если retriever вернул пустой список, в context нечего передавать, и модель не должна отвечать по памяти. Сохраняйте source каждого фрагмента, чтобы ответ можно было проверить по исходной странице."
        },
        {
          "type": "p",
          "text": "Retriever возвращает candidates, а не готовый ответ. Перед передачей в LLM уберите повторы одного и того же текста и fragments, которые не относятся к вопросу. Если в context попал только похожий текст без нужного факта, инструкция должна разрешать модели сказать, что ответа нет."
        },
        {
          "type": "p",
          "text": "Для базы знаний питомника source может быть адресом справки. Тогда пользователь видит, из какого раздела взят ответ. Не утверждайте, что найденный fragment подтверждает факт, если в нём этого факта нет."
        },
        {
          "type": "p",
          "text": "Число fragments ограничивают заранее. Слишком длинный context добавляет соседние тексты, которые не отвечают на вопрос. Лучше передать несколько лучших fragments с source, чем всю страницу."
        },
        {
          "type": "p",
          "text": "Если retrieval не нашёл нужный fragment, генерация ответа не восстановит его из коллекции. Поэтому качество RAG проверяют сначала на этапе поиска, а уже потом смотрят ответ модели."
        },
        {
          "type": "p",
          "text": "Сохраните url или другой адрес source рядом с fragment. Тогда в ответе можно указать, откуда взят текст, и проверить его вручную."
        }
      ]
    },
    {
      "id": "kachestvo",
      "title": "Как проверить качество поиска",
      "tocLabel": "Проверка качества",
      "blocks": [
        {
          "type": "p",
          "text": "Соберите небольшой набор запросов, для которых известен нужный фрагмент. Включите точные названия, артикулы, синонимы и другие словоформы. Для каждого запроса запишите место нужного фрагмента. Если его нет в выдаче, считайте, что поиск его не нашёл."
        },
        {
          "type": "p",
          "text": "Одна из простых метрик — MRR: для каждого запроса берётся 1, делённое на место правильного ответа, затем значения усредняются. Если правильный ответ первый, вклад равен 1; если второй — 0,5; если ответа нет — 0. Сравнивайте варианты обработки текста и способы поиска на одном и том же наборе."
        },
        {
          "type": "table",
          "caption": "Место нужного фрагмента в проверочном запуске",
          "textOnly": true,
          "head": ["Запрос", "Нужный фрагмент", "Слова", "Леммы", "Плотный вектор", "Гибрид"],
          "rows": [
            ["У-120", "2", "1", "1", "1", "1"],
            ["Смарагд", "1", "1", "1", "1", "1"],
            ["полив туи", "1", "нет", "нет", "3", "3"],
            ["чем подкормить хвойные весной", "8", "3", "2", "1", "2"],
            ["почему желтеют листья гортензии", "3", "1", "1", "2", "1"],
            ["сколько идет доставка", "6", "1", "1", "1", "1"]
          ]
        },
        {
          "type": "p",
          "text": "MRR в этом запуске: 0,722 для слов без лемматизации, 0,750 для лемм, 0,806 для плотного вектора и 0,806 для гибрида. Набор маленький и условный, поэтому эти числа показывают только порядок проверки, а не качество поиска питомника."
        },
        {
          "type": "p",
          "text": "Параметры k1 и b меняйте только после такой проверки. В Qdrant параметр насыщения частоты называется k, а не k1; значения по умолчанию — k = 1,2 и b = 0,75. Их можно задать в запросе, не перестраивая индекс. В rank-bm25 у BM25Okapi значение k1 по умолчанию равно 1,5."
        },
        {
          "type": "p",
          "text": "Для evaluation нужен небольшой размеченный набор: query и номер нужного фрагмента. Смотрите не только MRR, но и попадание нужного фрагмента в первые результаты, recall на этом наборе. Если один вариант выигрывает на точных названиях и проигрывает на других словоформах, это видно по отдельным строкам таблицы, а не только по среднему."
        },
        {
          "type": "p",
          "text": "Параметры ranking k и b меняйте после такой проверки. В rank-bm25 параметр насыщения частоты называется k1. Большее k1 сильнее учитывает повторы слова, а b задаёт, насколько длина document уменьшает его оценку."
        },
        {
          "type": "p",
          "text": "Эталон для такой проверки — заранее выбранный нужный фрагмент. Набор лучше разделить: на одной части подбирать обработку текста, на отложенной части проверять, что выбор не подогнан под знакомые queries. Если после правки качество на отложенной выборке падает, правку не оставляют."
        },
        {
          "type": "p",
          "text": "Сравнивайте системы по одним и тем же queries: слова без обработки, lemmas, sparse BM25, dense vector и hybrid. Записывайте не только среднее, но и случаи, где нужный fragment не попал в выдачу. Пустые results тоже результат проверки."
        },
        {
          "type": "p",
          "text": "Метрики вроде MRR и recall не заменяют чтение выдачи. Откройте queries, где BM25 проиграл, и посмотрите tokens: часто причина в другой словоформе, потерянном дефисе или stopword, которое оказалось частью артикула."
        },
        {
          "type": "p",
          "text": "В набор включите разные типы queries: точный артикул, название сорта, другую словоформу и вопрос, где ответ написан другим словом. Отметьте выигрыши и проигрыши каждого варианта. Если BM25 выигрывает на артикулах и проигрывает на перефразированных вопросах, это ожидаемая разница, а не случайная ошибка."
        },
        {
          "type": "p",
          "text": "Не используйте один и тот же маленький набор и для настройки, и для итоговой проверки. Иначе легко выбрать параметры, которые верны только на знакомых queries. Отложенная выборка показывает, сохраняется ли результат на новых вопросах."
        },
        {
          "type": "p",
          "text": "Замер имеет смысл повторить после update данных. Новые documents меняют статистику редких слов, и порядок results может сдвинуться. Для маленькой справки это особенно заметно."
        },
        {
          "type": "p",
          "text": "Качество, quality, здесь означает, на каком месте оказался нужный fragment. Не оценивайте его по одному красивому примеру. Сравните methods на одном dataset: rank-bm25 без обработки, rank-bm25 с леммами, full-text BM25, sparse BM25, dense search и hybrid search."
        },
        {
          "type": "p",
          "text": "Если система должна отвечать быстро, отдельно измерьте время query. В этой статье время не измерялось: коллекция из восьми fragments слишком мала для такого сравнения."
        },
        {
          "type": "p",
          "text": "Для каждого query запишите место нужного fragment и первые results. Если results пустые, отметьте это отдельно. Так видно, где поиск отказал полностью, а где нужный ответ просто оказался ниже."
        },
        {
          "type": "p",
          "text": "Сравните варианты против одного эталона. Если новый вариант выиграл на одном query и проиграл на трёх, среднее может скрыть проигрыш. Поэтому смотрите строки таблицы, а не только MRR."
        },
        {
          "type": "p",
          "text": "Ранжирование проверяют по месту нужного fragment. Эталон — заранее известный ответ. Если новый вариант не лучше на отложенных queries, его не оставляют. Смотрите и выигрыши, и проигрыши, а не только среднее."
        }
      ]
    },
    {
      "id": "primer",
      "title": "Пример: поиск по справке питомника растений",
      "tocLabel": "Пример питомника",
      "blocks": [
        {
          "type": "p",
          "text": "Условный питомник растений делает поиск по справке для покупателей. Тексты, запросы и результаты ниже относятся к запускам на этой маленькой коллекции."
        },
        {
          "type": "table",
          "caption": "Условные фрагменты справки питомника",
          "textOnly": true,
          "head": ["Фрагмент", "Текст справки", "Зачем он в проверке"],
          "rows": [
            ["1", "Тую западную Смарагд поливайте два раза в неделю в сухую погоду.", "Поиск по названию сорта и другой словоформе"],
            ["2", "Удобрение У-120 вносите весной под хвойные растения.", "Поиск по точному артикулу"],
            ["8", "Подкормка хвойных растений нужна весной, когда начинается рост побегов.", "Поиск по вопросу другими словами"]
          ]
        },
        {
          "type": "p",
          "text": "Покупатель вводит «У-120». Все проверенные варианты BM25 ставят фрагмент 2 первым. Если дефис потерять при разбиении, артикул распадётся на части, и поиск станет зависеть от случайных совпадений числа 120."
        },
        {
          "type": "p",
          "text": "На запросе «полив туи» поиск по исходным словам ничего не находит. Русский стемминг FastEmbed находит фрагмент 1, потому что «тую» и «туи» получают общую основу. Плотный вектор в этом запуске ставит тот же фрагмент только третьим."
        },
        {
          "type": "p",
          "text": "На запросе «чем подкормить хвойные весной» BM25 поднимает фрагмент 2 из-за слов «весной» и «хвойные». Фрагмент 8, где прямо сказано о подкормке, оказывается ниже. Плотный поиск ставит фрагмент 8 первым. Гибрид в этом запуске не вывел его выше фрагмента 2. Для справки питомника стоит отдельно проверить вопросы, где нужный ответ написан другим словом."
        },
        {
          "type": "p",
          "text": "В каталоге питомника артикул и название сорта — точные ключи. Для них lexical search удобнее: «У-120» и «Смарагд» во всех запусках BM25 оказались первыми. Для вопроса «полив туи» важнее обработка словоформ. Для вопроса про подкормку полезнее dense vector, но hybrid в этом запуске не поставил нужный fragment выше результата BM25."
        },
        {
          "type": "p",
          "text": "Поэтому рабочий порядок такой: сначала проверить точные queries, затем queries с другими словоформами, затем queries, где ответ написан другим словом. Один удачный query не показывает качество поиска."
        }
      ]
    },
    {
      "id": "oshibki",
      "title": "Частые ошибки при настройке BM25",
      "tocLabel": "Частые ошибки",
      "blocks": [
        {
          "type": "ul",
          "items": ["**Разная обработка документа и запроса.** Если документы лемматизированы, запрос нужно обработать так же.", "**Потеря дефиса в артикуле.** Проверьте токены до построения индекса.", "**Язык по умолчанию.** У модели Qdrant/bm25 по умолчанию английская обработка. Для русского текста задайте language=\"russian\" и используйте те же настройки при поиске.", "**Сравнение оценок разных запросов.** Оценка BM25 не является вероятностью.", "**Сложение оценок BM25 и векторов.** Для объединения используйте ранги, например RRF.", "**Ожидание, что гибрид всегда лучше.** В примере он не поднял нужный фрагмент выше результата BM25.", "**Настройка k1 и b до проверки.** Сначала соберите запросы с известными ответами."]
        },
        {
          "type": "p",
          "text": "Настройка BM25 в собственном поиске не означает, что изменятся позиции сайта в Яндексе или Google. Это поиск по своей коллекции документов."
        },
        {
          "type": "p",
          "text": "Отдельно проверьте обновление. Если document изменился, а sparse vector остался прежним, поиск продолжит опираться на старый текст. Для full-text index достаточно обновить payload. Для rank-bm25 объект строится из переданного корпуса, поэтому после изменения корпуса его создают заново."
        },
        {
          "type": "p",
          "text": "Не путайте оценку BM25 с вероятностью и не сравнивайте score разных queries. Не применяйте английский default к русскому тексту, если нужен stemming. Не считайте, что update payload сам обновит sparse vector: для sparse vector его нужно посчитать заново."
        },
        {
          "type": "p",
          "text": "Ещё одна ошибка — сравнивать BM25 и vector search по разным наборам queries. Тогда нельзя понять, какой вариант лучше. Используйте один список вопросов и один эталон."
        },
        {
          "type": "p",
          "text": "Не оставляйте пустые fragments в индексе: они увеличивают collection и не помогают поиску. Не копируйте английские настройки language на русский текст без проверки tokens."
        }
      ]
    }
  ],
  "faq": [
    {
      "q": "Нужно ли самому разбивать текст на слова для rank-bm25?",
      "a": "Да. Библиотека не выполняет предобработку: ей передают список списков токенов. Запрос нужно обработать так же, как документы."
    },
    {
      "q": "Почему запрос «полив туи» ничего не нашёл?",
      "a": "В тексте справки стоят формы «поливайте» и «тую». Без стемминга или лемматизации это другие токены. В запуске русский стемминг FastEmbed нашёл нужный фрагмент, а лемматизация pymorphy3 — нет."
    },
    {
      "q": "Какой способ BM25 выбрать в Qdrant?",
      "a": "Документация Qdrant рекомендует полнотекстовый индекс с включённой оценкой BM25, если текст уже хранится в payload. Разреженные векторы qdrant/bm25 остаются отдельным способом, в том числе если векторы считает FastEmbed."
    },
    {
      "q": "Почему для русского текста важен параметр language?",
      "a": "Модель разреженных векторов BM25 по умолчанию использует английский стемминг и английские стоп-слова. Для русского языка задайте language=\"russian\" при записи документов и при запросе."
    },
    {
      "q": "Можно ли сложить оценку BM25 и оценку векторного поиска?",
      "a": "Нет, у них разный масштаб. Qdrant объединяет выдачи по местам документов, например через Reciprocal Rank Fusion."
    },
    {
      "q": "Что означает оценка BM25?",
      "a": "Это оценка соответствия запросу внутри одной коллекции. Она не является вероятностью. Сравнивайте оценки документов одного запроса и отбрасывайте документы без совпадений."
    },
    {
      "q": "Сколько фрагментов передавать в RAG?",
      "a": "Ограничьте число лучших фрагментов, чтобы в контекст не попадал лишний текст. Передайте текст вместе с источником и попросите модель отвечать только по этим фрагментам."
    },
    {
      "q": "Когда менять k1 и b?",
      "a": "После проверки на запросах с известными правильными ответами. В Qdrant эти параметры задаются в запросе, и индекс перестраивать не нужно."
    },
    {
      "q": "Что делать при изменении текста документа?",
      "a": "Обновите текст в хранилище. Если BM25 считается по полнотекстовому индексу payload, отдельно генерировать вектор не нужно. Для разреженного вектора пересчитайте вектор документа. В индексе rank-bm25 пересоберите индекс по обновлённому корпусу."
    },
    {
      "q": "Работает ли русский стемминг в локальном режиме qdrant-client?",
      "a": "В qdrant-client 1.21.0 локальный полнотекстовый запрос поддерживает только токенизацию по умолчанию, без стемминга и стоп-слов. Русскую обработку для разреженных векторов можно выполнить в FastEmbed до записи в Qdrant."
    },
    {
      "q": "Чем models.Document отличается от FastEmbed?",
      "a": "models.Document передаёт текст и имя модели qdrant/bm25, а разреженный вектор считается при записи. В локальном режиме qdrant-client 1.21.0 это сработало. FastEmbed считает тот же разреженный вектор на стороне клиента. В обоих случаях для русского текста нужен language=\"russian\"."
    },
    {
      "q": "Почему стемминг не соединяет «подкормить» и «подкормка»?",
      "a": "Русский Snowball в FastEmbed 0.10.1 даёт для них разные основы: «подкорм» и «подкормк». Стемминг помогает не всегда, поэтому такие пары нужно проверять на своих запросах."
    }
  ],
  "relatedTerms": ["bm25", "tf-idf", "vektornaya-baza-dannykh", "semanticheskiy-poisk", "lemmatizatsiya"],
  "relatedModules": ["analiz-teksta", "analiz-relevantnosti"],
  "relatedArticles": ["analiz-relevantnosti-stranitsy-sravnenie-s-topom"]
};
