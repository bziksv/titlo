# Архитектура

## Домены

| Домен | Назначение | Стек / где |
|-------|------------|------------|
| **titlo.ru** (маркетинг, целевой) | Визитка, новости, демо | Next.js, PM2 `:3003` на **s5** (`185.23.82.233`) — [titlo-deploy.md](./titlo-deploy.md) |
| **cabinet.titlo.ru** (кабинет, целевой) | Модули, API, аккаунты | Laravel на **s3** (`155.212.171.103`) — [cabinet-titlo-deploy.md](./cabinet-titlo-deploy.md) |
| **datagon.ru** (маркетинг, переходный) | Будет снят после cutover | Next.js `:3001` |
| **lk.redbox.su** | Кабинет legacy (**прод**, БД) | Laravel на `178.250.157.140` |
| **cabinet.datagon.ru** | Кабинет переходный, `:3002` | Laravel на **s3** — [cabinet-servers.md](./cabinet-servers.md) |

## Потоки

```text
Пользователь → titlo.ru (Next)
                 ├─ статические/SSR страницы
                 └─ демо → app/api/* → cabinet.titlo.ru (Laravel)

Вход / полный продукт → cabinet.titlo.ru
```

**Переходный деплой кабинета (май 2026):** код скопирован на новый VPS, MySQL остаётся на `178.250.157.140`. Подробно: [cabinet-servers.md](./cabinet-servers.md).

## Принципы

- **Laravel** — источник правды для данных, лимитов демо, регистрации.
- **Next** — маркетинг, SEO, интерактив демо, BFF-прокси (без секретов в браузере).
- **Битрикс / Kraken** — не используется в этом репозитории (миграция контента отдельно).
- **Без зарубежных CDN на живых страницах** — скрипты/стили/шрифты только со своего хоста (`public/vendor/*` на titlo, `public/plugins/*` в кабинете). Не подключать unpkg, cdnjs, jsDelivr, Google Fonts, cdn.datatables.net, YouTube. Список в `/legal/doc/recommendation-rules/` должен совпадать с фактом.
- **Без трансграничной передачи ПДн** — в `/legal/doc/privacy-policy/` (п. 2.5.5) прямо указано, что трансграничная передача не осуществляется; термин убран из п. 1.2. Живой текст — `lib/content/privacy-policy.ts` (не ODT-generated).
- **Обучающие ролики** — MP4/постеры один раз на витрине `titlo.ru/media/module-videos/` (вне git). Кабинет ссылается на эти URL (`CABINET_MODULE_VIDEOS_BASE_URL`), без второй копии. UI: `ModuleVideoGallery` → `<video>`, кабинет — `ModuleVideos::rewriteDescriptionHtml`. См. [cabinet-module-videos.md](./cabinet-module-videos.md).

## Репозиторий

- `app/` — App Router, API routes
- `components/` — UI (по эталонам из `docs/examples/`)
- `lib/` — клиент lk, конфиг
- `public/vendor/` — self-host библиотек для демо (CKEditor, Font Awesome)
- `docs/` — описание «что и как»
