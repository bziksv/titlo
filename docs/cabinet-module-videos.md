# Кабинет — self-host обучающих роликов

**Зачем:** без YouTube (трансграничка / блокировки); блоки «Познакомьтесь с модулем…» в кабинете и галереи на витрине titlo.ru.

**Решение:** MP4 и постер на своём домене (`/media/module-videos/{youtube_id}.mp4`), без git.

**Витрина (titlo.ru):** `public/media/module-videos` → симлинк/rsync с кабинета; `ModuleVideoGallery` играет `<video src="/media/module-videos/….mp4">`, без iframe YouTube.

## Папка (не в git)

```
cabinet.datagon.ru/public/media/module-videos/
  H_wcnUFxHRw.mp4
  H_wcnUFxHRw.jpg
  …
```

На VPS: залить ту же папку (rsync/scp). Каталога в git нет — **сначала создать на сервере**:

```bash
ssh root@155.212.171.103 'mkdir -p /var/www/cabinet_data_usr/data/www/cabinet.datagon.ru/public/media/module-videos && chown -R cabinet_data_usr:cabinet_data_usr /var/www/cabinet_data_usr/data/www/cabinet.datagon.ru/public/media'

rsync -av --progress \
  /Users/stanislav/Documents/projects/cabinet.datagon.ru/public/media/module-videos/ \
  root@155.212.171.103:/var/www/cabinet_data_usr/data/www/cabinet.datagon.ru/public/media/module-videos/
```

Проверка: `https://cabinet.datagon.ru/media/module-videos/H_wcnUFxHRw.mp4` → 200.

## Скачать локально

```bash
brew install yt-dlp jq   # один раз
cd /Users/stanislav/Documents/projects/cabinet.datagon.ru
bash scripts/download-module-videos.sh
```

Список ID: `scripts/module-videos-manifest.json` (26 роликов из БД `descriptions`).

## Код

- `app/Support/ModuleVideos.php` — постер/URL, перепись HTML описания
- `config/cabinet-module-videos.php` — `CABINET_MODULE_VIDEOS_ENABLED` (по умолчанию `true`)
- `resources/views/description/main.blade.php` — вывод через `rewriteDescriptionHtml`
- `layouts/app.blade.php` — клик по превью → `<video>`; повторный клик по плееру не пересоздаёт элемент (пауза/seek — нативные controls)

## Проверка

1. Скачать манифест: `bash scripts/download-module-videos.sh` (нужны yt-dlp ≥ 2026.11 + ffmpeg).
2. http://localhost:3002/monitoring (или `/monitoring-v2`) — клик по превью → `<video>` с `/media/module-videos/…`, без youtube.com.
3. http://localhost:3003/monitoring-pozicii-sayta/ — галерея играет локальный MP4 (симлинк `titlo.ru/public/media/module-videos`).
4. Воспроизведение в кабинете → клик по области видео ставит на паузу (не сбрасывает в начало).
5. Нет mp4 на диске → в кабинете пока fallback на YouTube (layout `iframe_api`); на витрине плеер без файла не стартует.
