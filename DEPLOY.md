# NEOwatch Bot - Інструкція по деплою

## Вимоги
- Python 3.10+
- VPS сервер з Ubuntu/Debian
- MySQL 8.0+
- SSH доступ
- API ключі (NASA, N2YO, Telegram)

## 1. Підготовка сервера

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install python3 python3-pip python3-venv git -y
```

## 2. Встановлення MySQL

```bash
sudo apt install mysql-server -y
sudo systemctl enable mysql
sudo systemctl start mysql

# Налаштування безпеки (опціонально)
sudo mysql_secure_installation
```

## 3. Налаштування бази даних

```bash
# Увійти в MySQL
sudo mysql -u root -p
```

Виконати SQL:
```sql
CREATE DATABASE neowatch CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'neowatch'@'localhost' IDENTIFIED BY 'your_secure_password';
GRANT ALL PRIVILEGES ON neowatch.* TO 'neowatch'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

Або використати скрипт:
```bash
# Зміни пароль в setup_mysql.sql!
mysql -u root -p < setup_mysql.sql
```

## 4. Копіюємо файли бота

```bash
# На локальній машині
scp -r ~/.openclaw/workspace/projects/NEOwatchBot user@your-server:/opt/neowatch

# На сервері
cd /opt/neowatch
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

## 5. Конфігурація

```bash
nano .env
```

Заповни:
```env
# API Keys
NASA_API_KEY=your_nasa_key
N2YO_API_KEY=your_n2yo_key
BOT_TOKEN=your_telegram_token
# Mars rover photos (Perseverance/Curiosity). Free key — signup at
# https://marsvista.dev/signin. Optional: without it the 🚀 Марсоходи button
# shows a "key not configured" hint instead of photos.
MARS_VISTA_API_KEY=your_marsvista_key

# Database (MySQL)
DB_HOST=localhost
DB_PORT=3306
DB_NAME=neowatch
DB_USER=neowatch
DB_PASSWORD=your_secure_password

# Website account system (web/auth.py, реєстрація/вхід на сайті)
# Підпис сесійних cookie — згенеруй один раз і ніколи більше не міняй
# (зміна розлогінить усіх користувачів сайту):
#   python3 -c "import secrets; print(secrets.token_hex(32))"
SESSION_SECRET=

# Google Sign-In: OAuth client ID з
# https://console.cloud.google.com/apis/credentials (тип "Web application",
# authorized JavaScript origin = домен сайту). Без нього кнопка Google на
# сторінках входу/реєстрації просто не рендериться.
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

# Telegram Login Widget (вхід/реєстрація через Telegram + підключення
# Telegram зі сторінки акаунту). Потрібен @username бота і ОДНОРАЗОВЕ
# /setdomain у @BotFather з доменом сайту — інакше Telegram відмовляється
# рендерити віджет входу на цьому домені.
TELEGRAM_BOT_USERNAME=
```

## 6. Міграція даних (якщо є SQLite)

```bash
# Скопіюй старий neowatch.db в папку бота
cp /path/to/neowatch.db .

# Запусти міграцію
source venv/bin/activate
python3 migrate_to_mysql.py
```

## 7. Тестовий запуск

```bash
source venv/bin/activate
python3 bot.py
```

Перевір що нема помилок, тоді Ctrl+C і налаштовуй systemd.

### 7a. Кеш ефемерид skyfield (одноразово)

Функції «🪐 Планети» та «🌌 Календар тижня» раховують ефемериду через
`skyfield`. Першим запуском бот тягне JPL-ефемериду `de440s.bsp` (~32 МБ)
у `data/` (плюс `finals.all` для високосних секунд). Це відбувається
автоматично при першому зверненні до планет/календаря, але потрібен інтернет
і права на запис у `/opt/neowatch/data`.

Щоб перший користувач не чекав на завантаження — передзавантаж вручну:

```bash
cd /opt/neowatch
source venv/bin/activate
python3 -c "from skyfield.api import Loader; load=Loader('data'); load('de440s.bsp'); load.timescale()"
```

Під systemd з `User=neowatch` переконайся, що папка належить цьому юзеру:

```bash
mkdir -p /opt/neowatch/data
chown -R neowatch:neowatch /opt/neowatch/data
```

`data/` вже в `.gitignore`.

### 7b. Мультимовне SEO: білд React-фронтенду

Сайт — React SPA (`my-app/`), обслуговується FastAPI з мовними префіксами
`/ua/...` та `/en/...` (slug'и перекладено). Перед кожним деплоєм фронтенду
переконайся, що `my-app/.env` існує з `REACT_APP_CARTO_KEY` (див.
`my-app/.env.example`) — без нього карти (МКС/супутники/темне небо) на
CARTO-тайлах покажуть водяний знак "API KEY REQUIRED" замість базової карти;
CRA вшиває `REACT_APP_*` у білд лише на етапі збірки, тож ключ має бути
виставлений до `npm run build`:

```bash
cd /opt/neowatch/my-app
npm ci --legacy-peer-deps
npm run build
```

`--legacy-peer-deps` обходить справжній, але нешкідливий конфлікт: `i18next`
оголошує `typescript` необов'язковим (`peerOptional`) пір-залежністю версій
`^5 || ^6`, а `react-scripts@5.0.1` — версій `^3.2.1 || ^4`; проєкт не
використовує TypeScript узагалі (немає жодного `.ts`/`.tsx` файлу), тож
конфлікт стосується пакета, який реально не встановлюється й не впливає на
білд — без цього флага сучасний npm (7+) відмовляється ставити з
`ERESOLVE could not resolve`. Якщо на сервері вже трапився `ERESOLVE` без
цього флага і після цього `package-lock.json` міг залишитись локально
змінений (наприклад, від попереднього `npm install`), скинь його до
закомміченої версії перед повторною спробою:

```bash
git checkout -- package-lock.json
rm -rf node_modules
npm ci --legacy-peer-deps
```

Білд кладеться у `my-app/build/` — FastAPI читає `index.html` щого запиту й
інжектує per-route meta (див. `web/seo.py`). Без білду сайт не підніметься
(`RuntimeError`).

### 7c. Prerendering для ботів (необовʼязково, за замовч. вимкнено)

SPA рендерить тіло JS-ом; `web/seo.py` вже дає ботам коректний `<head>`
(title/canonical/hreflang/OG/JSON-LD). Щоб Bing/FB/TG-скрапери бачили й тіло
сторінки, увімкни headless-Chrome prerendering:

```bash
source venv/bin/activate
pip install playwright
playwright install chromium
# у .env / systemd Environment= додай:
#   PRERENDER_ENABLED=1
#   PORT=8000
sudo systemctl restart neowatch
```

Кеш рендерів — у `data/prerender/<lang>/<slug>.html` (TTL 24 год, див.
`PRERENDER_TTL`). За відсутності Chromium або таймауту — автоматичний фолбек
на meta-інʼєкційний shell (сайт для звичайних відвідувачів не ламається,
просто боти без JS не бачать тіла сторінки). Альтернатива без локального
Chromium: `PRERENDER_PROVIDER=prerenderio` + `PRERENDER_IO_TOKEN` (проксі
через Prerender.io; не реалізовано повністю — допиши у `web/prerender.py`
за потреби).

Якщо в логах з'являється `error while loading shared libraries: libnspr4.so:
cannot open shared object file` (або подібне для `libnss3.so`/`libatk-1.0.so`
тощо) — `playwright install chromium` завантажив сам браузер, але Ubuntu/Debian
бракує системних `.so`-залежностей для headless-запуску. Постав їх окремо:

```bash
sudo playwright install-deps chromium
# або вручну, якщо install-deps недоступний на цій ОС:
sudo apt install -y libnspr4 libnss3 libatk1.0-0 libatk-bridge2.0-0 \
  libcups2 libdrm2 libxkbcommon0 libxcomposite1 libxdamage1 libxfixes3 \
  libxrandr2 libgbm1 libasound2
sudo systemctl restart neowatch
```

### 7d. Стиснення (Brotli/gzip) + кеш статики через nginx

uvicorn не стискає; реверс-проксі nginx має робити це для `/static` та HTML:

```nginx
gzip on;
gzip_types text/css application/javascript application/json image/svg+xml;
brotli on;  # якщо встановлено ngx_brotli
brotli_types text/css application/javascript application/json image/svg+xml;

# CRA-білд: хешовані імена файлів у /static — кешуй назавжди
location /static/ {
  expires 1y;
  add_header Cache-Control "public, immutable";
}
```

## 8. Автозапуск через systemd

Сайт і бот тепер живуть в одному процесі (FastAPI + uvicorn піднімає і
Telegram-бота, і веб-дашборд через один event-loop). Раніше `ExecStart` був
`python bot.py` — заміни його на uvicorn, як нижче.

```bash
sudo nano /etc/systemd/system/neowatch.service
```

Встав:
```ini
[Unit]
Description=NEOwatch (Telegram bot + website)
After=network.target mysql.service

[Service]
Type=simple
User=root
WorkingDirectory=/opt/neowatch
Environment="PATH=/opt/neowatch/venv/bin"
ExecStart=/opt/neowatch/venv/bin/python -m uvicorn web.app:app --host 0.0.0.0 --port 8000
Restart=always
RestartSec=10
StandardOutput=journal
StandardError=journal

[Install]
WantedBy=multi-user.target
```

Запуск:
```bash
sudo systemctl daemon-reload
sudo systemctl enable neowatch
sudo systemctl start neowatch
```

Сайт буде доступний на `http://<server>:8000/`, API — на `/api/*`.
Щоб пускати лише бота без сайту (як раніше), можна окремо запускати
`python bot.py` — але тоді веб-дашборд працювати не буде (і webhook-режим
нижче стосується лише `web.app`, `bot.py` завжди лишається на polling).

### 8b. Webhook-режим бота (замість polling)

Якщо сайт уже доступний на реальному домені з HTTPS (nginx термінує TLS і
проксує на `127.0.0.1:8000`), увімкни webhook — Telegram сам штовхає апдейти
на `/webhook/telegram` замість того, щоб бот постійно опитував Telegram API.
Без `WEBHOOK_URL` бот, як і раніше, працює на polling — локальна розробка без
домену нічого не змінює.

```env
# у .env / systemd Environment=
WEBHOOK_URL=https://your-domain.example    # без / в кінці
WEBHOOK_SECRET=                             # python3 -c "import secrets; print(secrets.token_urlsafe(32))"
```

nginx має пропускати `POST /webhook/telegram` до застосунку так само, як і
решту шляхів (якщо конфіг вже проксює `/` цілком на uvicorn — окремий
`location` не потрібен). Перезапусти:

```bash
sudo systemctl restart neowatch
sudo journalctl -u neowatch -f   # шукай "Telegram bot webhook set to https://…"
```

Перевірити, що Telegram бачить webhook (замінити `<BOT_TOKEN>`):

```bash
curl "https://api.telegram.org/bot<BOT_TOKEN>/getWebhookInfo"
```

`url` має збігатися з `WEBHOOK_URL/webhook/telegram`, `last_error_message`
має бути порожнім. Щоб повернутись на polling — просто прибери `WEBHOOK_URL`
з `.env`/systemd і перезапусти: `Updater.start_polling()` сам викликає
`deleteWebhook` перед стартом, нічого вручну знімати не треба.

## 9. Перевірка

```bash
# Статус сервісу
sudo systemctl status neowatch

# Логи
sudo journalctl -u neowatch -f

# База даних
mysql -u neowatch -p neowatch -e "SELECT COUNT(*) FROM users;"
```

## Корисні команди

```bash
# Бот
sudo systemctl restart neowatch
sudo systemctl stop neowatch
sudo systemctl status neowatch

# MySQL
sudo systemctl status mysql
mysql -u neowatch -p neowatch

# Логи
sudo journalctl -u neowatch -f --since "1 hour ago"
tail -f /var/log/mysql/error.log
```

## Оновлення

Якщо оновлення торкається `my-app/` (нові сторінки, зображення, 3D-моделі
тощо), **обов'язково перезбери React-білд** (§7b) — інакше сайт продовжує
віддавати старий `my-app/build/`, і нові сторінки/фото не з'являться, навіть
після `git pull`. `npm run build` (webpack) сам по собі важкий по памʼяті —
на невеликих VPS одночасний запуск білду поряд із живим `neowatch.service`
може вибити ядерний OOM-killer і вбити сам сервіс (`systemctl status`
покаже `Failed with result 'oom-kill'`). Тому зупиняй сервіс ДО білду, а не
збирай фронтенд, поки сайт уже перезапущено:

```bash
cd /opt/neowatch
sudo systemctl stop neowatch
git pull  # або scp нові файли
source venv/bin/activate
pip install -r requirements.txt

# Тільки якщо змінювався my-app/ — див. §7b
cd my-app
npm ci --legacy-peer-deps
npm run build
cd ..

sudo systemctl start neowatch
```

## Відновлення фотоархіву NASA APOD

NASA перенесла APOD на `https://science.nasa.gov/wp-json/wp/v2/apod-basic`.
Старий `api.nasa.gov/planetary/apod` повертав HTTP 500 під час перевірки.
Новому APOD API не потрібен `NASA_API_KEY`; ключ залишається потрібним для NEO.

Після оновлення Python-коду та перезапуску `neowatch` архів синхронізується
відразу, потім щогодини, навіть якщо Telegram-бот вимкнений. Розсилка фото
стартує з 09:00 за Києвом і повторює перевірку кожні 15 хвилин. Доставка
підтверджується окремо для кожного користувача; перезапуск після 09:01 не
скасовує розсилку на весь день.

Для ручного дозаповнення останніх 14 днів (включно зі сьогоднішнім):

```bash
cd /opt/neowatch
source venv/bin/activate
python scripts/sync_apod_archive.py --days 14
python scripts/sync_apod_archive.py --days 14 --apply
sudo systemctl restart neowatch
sudo journalctl -u neowatch -n 80 --no-pager
```

Перший запуск лише показує записи NASA; `--apply` завантажує фото й зберігає
їх у БД. Скрипт не викликає Telegram. Пошкоджені/відсутні файли фото
перезавантажуються, навіть якщо старі шляхи вже є в БД. Головна сторінка й
архів перевіряють нові записи кожні 5 хвилин; дата останнього APOD входить
у ключ кешу першої сторінки. Збирати React повторно для цих Python-змін не
потрібно.

Якщо старий архів показує логотип і назву `NASA Science`, повтори синхронізацію
після оновлення Python-коду:

```bash
python scripts/sync_apod_archive.py --days 60 --apply
sudo systemctl restart neowatch
```

Такі записи тепер автоматично відновлюються з NASA разом із назвою, описом,
перекладом і авторством, навіть якщо файл логотипа справний. Відновлені фото
отримують нові URL, тому старий кеш браузера не приховує заміну. Звичайні
справні записи та їхні ручні правки пропускаються. Старіші дати також
відновлюються під час перегляду відповідної сторінки галереї.

## Обробка новин через Gemini

Додай `GEMINI_API_KEY` до серверного `.env`, перебудуй React і перезапусти
`neowatch`. Під час старту застосунок оновить схему MySQL. За потреби задай
`GEMINI_NEWS_MODEL`. Типова модель — `gemini-3.5-flash-lite`.

Нові RSS-новини зберігаються одразу. Фонова задача кожні 15 хвилин бере до
6 новин і публікує українську й англійську версії з підзаголовками та однією
обкладинкою з джерела. Під час збою Gemini доступною залишається версія
парсера, а задача повторює спробу на наступному циклі.

Планування, написання й перевірка фактів мають спільний ліміт у 55 секунд.
Редактор отримує лише чернетки, у яких обидві мовні версії зберегли дати й
числа з плану та пройшли окрему звірку тверджень із джерелом.
Сайт залишає час для написання та переходить на `gemini-3.1-flash-lite` після таймауту
`gemini-3.5-flash-lite` на етапі написання. Після двох відповідей HTTP 503
від основної моделі остання спроба також використовує резервну.

У редакторі новини натисни **Оновити з джерела**, щоб завантажити текст і
медіа до чернетки. **Чернетка з Gemini** готує EN та UA з поточного тексту.
Після перегляду мовних версій натисни **Зберегти зміни** або **Опублікувати**.

Медіатека приймає фото до 8 МБ і відеофайли MP4 або WebM до 24 МБ. Для nginx
задай `client_max_body_size 25m;` у контексті, що обслуговує `/api/admin/news/editor/media`.
Під час перенесення сайту додай до резервної копії `data/news_covers` і
`data/news_videos`, щоб зберегти завантажені файли.

## Оновлення проблемних новин із першоджерел

Після розгортання актуального парсера запусти з кореня проєкту:

```bash
cd /opt/neowatch
source venv/bin/activate
python scripts/refresh_news.py --dry-run
```

Без `--apply` скрипт лише читає БД та показує кандидатів; HTTP-запити до
першоджерел і зміни в БД не виконуються. Кандидати включають новини без
повного тексту, фото чи медіозв’язків, із зайвими медіарядками, некоректними
URL зображень, пошкодженим локальним кешем або біографією автора в тексті.
Ручні статті без HTTP(S)-джерела пропускаються.

```bash
# Пробне оновлення перших п’яти кандидатів
python scripts/refresh_news.py --apply --limit 5

# Оновлення всіх виявлених кандидатів
python scripts/refresh_news.py --apply

# Або конкретної новини; --slug можна повторювати
python scripts/refresh_news.py --apply --slug jwst-reveals-a-lopsided-alien-world-with-blistering-evening-winds

# Продовження після ID, надрукованого попереднім запуском
python scripts/refresh_news.py --apply --after-id 123 --limit 20

# Примусове оновлення всіх статей із першоджерелом
python scripts/refresh_news.py --apply --all
```

Кожна стаття оновлюється окремою транзакцією: текст, обкладинка та медіарядки
змінюються разом. Перед записом скрипт створює JSON-копію попереднього рядка
статті та її медіарядків у `data/news-refresh/<run-id>/<article-id>.json`.
Результат кожної спроби додається до `results.jsonl` у тій самій папці.
Старі файли фото залишаються на диску, нові завантажуються в окрему папку
`data/news/_refresh/`, щоб не підміняти фото до завершення транзакції.

Назва, анонс, slug, категорія та URL джерела зберігаються. Якщо англійський
текст змінився, український текст скидається й перекладатиметься сайтом при
наступному відкритті. Порожня/підозріло коротка відповідь джерела або
паралельне редагування адміністратором залишає статтю без змін. Невдалі
статті не блокують наступні; якщо були помилки, код завершення дорівнює 1.
Повторний запуск може знову показати статті, для яких джерело взагалі не
надає фото; для проходження наступної партії використовуй `--after-id`.

Після завершення, зокрема частково успішного, очисть кеш новин перезапуском:

```bash
sudo systemctl restart neowatch
sudo journalctl -u neowatch -n 50 --no-pager
```

## Резервне копіювання

```bash
# Backup MySQL
mysqldump -u neowatch -p neowatch > neowatch_backup_$(date +%Y%m%d).sql
```

## Відкат на SQLite (якщо треба)

Є бекап `database_sqlite.py` - просто заміни `database.py`.

### News HTML, archive sitemaps and filters

News list and article routes now render stored content into the initial HTML for
all visitors. This works with JavaScript disabled and does not require
`PRERENDER_ENABLED`. React starts from `#news-bootstrap`; only incomplete article bodies or
translations trigger background API enrichment. Route chunk loading preserves
the server content, and an older API cache cannot replace the fresh HTML snapshot. Server rendering only
reads the database: it never fetches an upstream story or requests a translation.
For legacy articles without a stored body, it renders the stored excerpt; the
existing API enrichment path can populate the full body/translation afterwards.

`/sitemap.xml` lists `/sitemap-news-{part}.xml` directly. Each numbered file covers
a stable range of 500 article IDs and contains up to 1,000 UK/EN URLs. The existing
`/sitemap-news.xml` URL is now an independent sitemap index for the entire archive.
There are no nested sitemap indexes or 500-article archive cutoff. No migration
is required. Empty ID ranges are omitted. Unknown shards return 404; database
outages return an uncached 503 with Retry-After rather than an empty sitemap.

News URLs preserve `q`, `category`, and zero-based `page`. Search and category
changes reset pagination; pagination preserves filters. Filtered results use
`noindex,follow` and their own canonical URL. An out-of-range archive page or
missing article returns 404; database outages return 503. The frontend distinguishes
errors from empty results and offers retry/reset actions in both languages.

After deploying the backend and rebuilding `my-app`, check an article with JS
disabled and inspect `/sitemap.xml` and a numbered news sitemap. The existing
Search Console sitemap submission can continue using `/sitemap.xml` or
`/sitemap-news.xml`. Unit checks without a live DB:

```powershell
python -m unittest discover -s tests -p 'test_news_*_unit.py'
npm --prefix my-app test -- --watch=false --runInBand --runTestsByPath src/pages/News.test.js src/hooks/useApi.test.js src/hooks/useSeo.test.js
```
