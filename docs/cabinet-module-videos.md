# Кабинет — обучающие ролики без YouTube

**Зачем:** без YouTube (трансграничка / блокировки); блоки «Познакомьтесь с модулем…» в кабинете и галереи на витрине titlo.ru.

**Решение:** MP4 и постер **один раз** на витрине (`https://titlo.ru/media/module-videos/{id}.mp4`). Кабинет только подставляет эти URL (`data-local`) — **без второй копии** файлов на `cabinet.titlo.ru`.

## Хранение (не в git)

Каталог на VPS витрины **s5** (~1 ГБ):

```
/var/www/titlo_ru_usr/data/www/titlo.ru/public/media/module-videos/
  Rjx-AZRsps4.mp4
  Rjx-AZRsps4.jpg
  …
```

Локально: `cabinet.titlo.ru/public/media/module-videos/` (или симлинк `titlo.ru/public/media/module-videos` → туда же). На прод кабинета **не** rsync’ить.

Заливка на витрину (SSH `titlo-new` → s5 / Tailscale):

```bash
rsync -av --progress \
  /Users/stanislav/Documents/projects/cabinet.titlo.ru/public/media/module-videos/ \
  titlo-new:/var/www/titlo_ru_usr/data/www/titlo.ru/public/media/module-videos/
```

nginx витрины: `location /media/` → alias на этот каталог (см. [titlo-deploy.md](./titlo-deploy.md)).

Проверка: `https://titlo.ru/media/module-videos/Rjx-AZRsps4.mp4` → 200/206.

## Скачать локально

```bash
brew install yt-dlp jq   # один раз
cd /Users/stanislav/Documents/projects/cabinet.titlo.ru
bash scripts/download-module-videos.sh
```

Список ID: `scripts/module-videos-manifest.json` (26 роликов из БД `descriptions`).

## Код кабинета

- `config/cabinet-module-videos.php` — `enabled`, `base_url` (по умолчанию `https://titlo.ru`)
- env: `CABINET_MODULE_VIDEOS_BASE_URL` (опционально; пусто = искать файлы на своём `public/`)
- `app/Support/ModuleVideos.php` — URL `{base}/media/module-videos/{id}.mp4|.jpg`, перепись HTML описания
- `resources/views/description/main.blade.php` — `rewriteDescriptionHtml`
- `layouts/app.blade.php` — клик по превью → `<video src=data-local>`; без файла / без base_url — fallback YouTube

## Проверка

1. https://cabinet.titlo.ru/analyze-relevance — в HTML превью/карточек `https://titlo.ru/media/module-videos/…`, без `youtube.com/embed` и без `iframe_api` в описании.
2. Клик → играет `<video>` с titlo.ru (Range/seek ок).
3. http://localhost:3002 — то же при дефолтном `base_url` (можно ходить в прод-медиа витрины).
4. http://localhost:3003/monitoring-pozicii-sayta/ — своя галерея с `/media/…` на том же хосте.
