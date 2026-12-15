# Деплой titlo.ru (маркетинг)

**Целевой VPS (s5):** публичный `185.23.82.233`, LAN `192.168.3.99`, Tailscale `100.83.114.26`.  
SSH с Mac: `ssh titlo-new` (ключ `~/.ssh/id_ed25519_titlo_185`; порт 22 на публичный IP закрыт — только LAN/Tailscale).  
**Прежний VPS (s3):** `155.212.171.103` — до cutover DNS ещё может отдавать старую витрину.

Репозиторий: [bziksv/titlo](https://github.com/bziksv/titlo).  
Рабочий checkout и общие ресурсы: `/var/www/titlo_ru_usr/data/www/titlo.ru`.  
Прод-процесс: **titlo-site, :3003, только root PM2, PM2_HOME=/root/.pm2**.  
Существующий процесс root сохраняет роль владельца: миграции на другого пользователя нет.  
Datagon (:3001) и кабинеты не затрагиваются.

### Bootstrap на s5 (2026-12-15)

Первый выкат: Node 20 + PM2, clone `d188ccd`, `.env.local` + `public/media/module-videos` (~923 MB),  
release в `/var/www/titlo-releases/`, nginx FastPanel → `127.0.0.1:3003` и `location /media/`.  
SSL в FastPanel пока не выпущен (`/var/www/httpd-cert/` пуст) — после DNS cutover выпустить LE в панели.  
Дальше обновления — штатным `scripts/deploy-titlo.sh <sha>` (preflight уже проходит).

## Почему изменён запуск

После инцидента с двумя одноимёнными PM2-процессами (root и `titlo_ru_usr`, около 59 тыс.
рестартов `EADDRINUSE`) пользовательский дубликат остановлен и сохранён как stopped.
Не запускайте `pm2 start/restart/resurrect` от `titlo_ru_usr`; не создавайте второй daemon.
`pm2 list` от другого пользователя показывает другой список и может создать daemon.
Для диагностики используйте только существующий root daemon:

```bash
sudo -i
export PM2_HOME=/root/.pm2
pm2 describe titlo-site
ss -H -lntp 'sport = :3003'
```

`ecosystem.config.cjs` запускает Node напрямую: `.next/standalone/server.js`, cwd —
`.next/standalone`, `PORT=3003`, `HOSTNAME=0.0.0.0`, один fork. Нет npm/child-обёртки:
SIGTERM/SIGINT попадают в сервер. Runtime не копирует и не изменяет ресурсы.

## Безопасное обновление

Скрипт **серверный**, запускать вручную после проверки изменений и публикации нужного
коммита. Он ничего не пушит. Для запуска используется проверенная версия скрипта и
соседний `titlo-deploy-check.py` (не скачивайте скрипт через pipe в shell).
Перед первым использованием доставьте эти два проверенных файла на сервер либо
обновите их обычной процедурой доставки кода, не заменяя работающую `.next`.
Существующий online root-процесс и каталог `public/media` обязательны: это не bootstrap.

На Mac определите и проверьте **полный SHA опубликованного коммита**:

```bash
git rev-parse HEAD
# Просмотрите diff/тесты; убедитесь, что этот commit опубликован в bziksv/titlo.
```

На VPS (подставьте этот SHA):

```bash
sudo -i
cd /var/www/titlo_ru_usr/data/www/titlo.ru
bash scripts/deploy-titlo.sh <40-character-commit-sha>
```

Можно вызвать тот же серверный скрипт с Mac:

```bash
ssh titlo-new 'bash /var/www/titlo_ru_usr/data/www/titlo.ru/scripts/deploy-titlo.sh <40-character-commit-sha>'
# (до cutover на старом VPS ещё можно: ssh root@155.212.171.103 '…')
```

Скрипт:
- Проверяет root, существующий root daemon/socket, одного online `titlo-site` и владельца
  listener :3003 (допускает дерево старого npm-wrapper). Чужой listener, активный процесс
  другого PM2 или не-stopped запись чужого `dump.pm2` прерывают деплой **до сборки**.
  Остановленный/сохранённый пользовательский дубликат допускается; его не resurrect-ить.
- Берёт `flock /run/lock/titlo-deploy.lock`. Fetch строго указанного SHA идёт из фиксированного
  `https://github.com/bziksv/titlo.git`, `FETCH_HEAD` проверяется; checkout/reset не выполняются.
- Делает `git archive` в уникальный `/var/www/titlo-releases/<sha>.<suffix>`, копирует
  `.env.local` с mode 0600, выполняет полный `npm ci --include=dev` и build там.
  Живые checkout, node_modules и `.next` не пересобираются.
- Связывает release `public/media` с существующим `$PROJECT/public/media` (nginx продолжает
  отдавать исходный каталог). Остальные public-файлы версионированы внутри release.
  `prepare-standalone.mjs` отдельно создаёт ссылки standalone/public → release/public и
  standalone/.next/static → release/.next/static; видео не копируются. Существующий
  каталог вместо ссылки — ошибка, его скрипт не удаляет.
- Поднимает отдельный Node на временном loopback-порту; проверяет `/`, `/api/health/` и
  **полный** `/sitemap.xml`: HTTP 200, XML без обрыва, непустой urlset и домен titlo.ru.
  Повторно проверяет владельцев перед переключением.
- Сохраняет прежние script/cwd/args/interpreter/env в release `rollback.config.json` (0600),
  меняет только root `titlo-site` на explicit release cwd и проверяет :3003 теми же проверками.
  При неуспехе/сигнале после переключения восстанавливает старую конфигурацию и проверяет её.
  Только затем сохраняет PM2. Другие PM2-приложения не удаляются и не перезапускаются.

Переключение fork-процесса предполагает короткий перерыв; zero-downtime не обещается.
Успешные и неуспешные releases сохраняются для диагностики и отката; автоматического GC нет.
Не удаляйте активный release, предыдущий release и общий media-каталог.
Сбой rollback выводится явно: проверьте root PM2, логи и сохранённый snapshot вручную.
Деплой не защищает от ручного запуска второго PM2 в обход lock; не запускайте параллельно
ручные start/resurrect. Проверки относятся к локальному VPS (Linux /proc, ss (iproute2), flock, Python 3).

Временные probe/health-логи: внутри release. Путь успешного release печатается скриптом.
Секреты и snapshot остаются root-only; не коммитьте и не раздавайте эти файлы.
Переопределения путей для нестандартного VPS: `TITLO_PROJECT`, `TITLO_RELEASES`.

## Настройки и ресурсы

Пример `.env.local` (исходный файл сохраняется в checkout, в git не добавлять):

```env
NEXT_PUBLIC_SITE_URL=https://titlo.ru
NEXT_PUBLIC_LK_URL=https://cabinet.titlo.ru
LK_API_BASE_URL=https://cabinet.titlo.ru
NEXT_PUBLIC_YM_ID=89500732
SMTP_HOST=...
SMTP_PORT=587
SMTP_USER=...
SMTP_PASS=...
SMTP_FROM=noreply@titlo.ru
CONTACT_TO=info@titlo.ru,sv6@list.ru
```

PORT/HOSTNAME задаёт PM2, не имя VPS из shell и не `.env.local`.
Публичные env-величины фиксируются при build; меняйте исходный `.env.local` перед новым release.
Видео вне git: `/var/www/titlo_ru_usr/data/www/titlo.ru/public/media/module-videos/`.
Не заменяйте checkout целиком и не удаляйте public/media: он общий для nginx и releases.
Nginx: [nginx-titlo.example.conf](./nginx-titlo.example.conf), upstream **3003**.
Кабинет: [cabinet-titlo-deploy.md](./cabinet-titlo-deploy.md), отдельный процесс :3004.

## Проверки и локальный standalone

```bash
npm run test:deploy
bash -n scripts/deploy-titlo.sh
npm run build
npm run prepare:standalone
npm run start:titlo
# Либо для разработки: npm run dev:titlo
```

`prepare:standalone` обязателен после локального build; `npm start` — read-only launcher
в том же процессе, не подготовка ресурсов. Docker уже доставляет ресурсы при build образа.
Регрессионные тесты используют временные файлы/Node fixture и Python mocks, не PM2 сервера.
Они проверяют прямой запуск/сигналы, ссылки и сохранность media, отказ чужим владельцам,
полный XML и порядок isolated-build → probe → promotion. Реальный прод-rollback и реальная
Next-сборка проверяются при ручном запуске деплоя, не имитируются как успешные тестами.

После реального деплоя:

```bash
curl --fail http://127.0.0.1:3003/api/health/
BASE_URL=https://titlo.ru npm run smoke
```

### Обнаружение listener и локальные HTTP-проверки

Preflight и probe используют общий `python3 scripts/titlo-deploy-check.py listener-pids 3003`:
`ss -H -lntp sport = :3003`, все `pid=` каждой строки. Пустой вывод, socket без PID
или ошибка ss прерывают проверку; lsof не требуется (на VPS он давал ложный пустой результат).
Health использует только loopback без HTTP_PROXY/HTTPS_PROXY/ALL_PROXY и запрещает
редиректы: ответ другого хоста/порта не может подтвердить здоровье release.
