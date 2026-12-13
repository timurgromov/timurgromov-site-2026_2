# GitHub + GitHub Pages: как обновлять сайт

Документ для людей и агентов: один каноничный сценарий.

## 0. Главное (автоматика)

После **каждого успешного push в ветку `main`** GitHub Actions запускает workflow **`.github/workflows/deploy-gh-pages.yml`**: `npm ci` → `npm run build` → содержимое **`dist/`** пушится в ветку **`gh-pages`**.

Тебе и агенту **не нужно вручную** вызывать `npx gh-pages` в нормальном режиме — достаточно **закоммитить и запушить `main`**.

Важно: push в `pushable-scaffold`, `codex/...` или любую другую рабочую ветку **не обновляет публичный сайт**. Для задач "поменять сайт" работа не считается законченной, пока `origin/main` не указывает на финальный коммит и live URL не проверен.

Ручной деплой — только запасной вариант (CI упал, Actions отключены, форс-обновить без коммита): см. §6.

### Проверка pull request без публикации

Отдельный workflow **`.github/workflows/code-health.yml`** выполняет только
`npm ci` и production-сборку Astro. Он запускается на pull request и на
runtime-relevant push в `main`, пропускает docs-only изменения, имеет read-only
permissions и не публикует сайт.

Workflow `.github/workflows/deploy.yml` не используется. GitHub Pages настроен
как **Deploy from a branch → `gh-pages` → `/`**, поэтому канонический deploy-path
только один: `.github/workflows/deploy-gh-pages.yml` обновляет ветку `gh-pages`.

## 1. Что где лежит

| Что | Где в GitHub | Зачем |
|-----|----------------|------|
| Исходники Astro (`src/`, `public/`, конфиги) | ветка **`main`** | разработка, история |
| Собранный статический сайт | ветка **`gh-pages`** | отдаёт **GitHub Pages** (источник — ветка, не «GitHub Actions» в настройках Pages) |
| Папка `dist/` локально | **не в git** (`.gitignore`) | появляется после `npm run build` |

GitHub Pages fallback URL:

`https://timurgromov.github.io/timurgromov-site-2026_2/`

Production URL:

`https://timurgromov.ru/`

**Settings → Pages:** источник публикации — **Deploy from a branch** → **Branch: `gh-pages`**, folder **`/` (root)**. Менять на «GitHub Actions» не нужно: workflow сам обновляет ветку `gh-pages`.

## 2. Обычный цикл работы

1. Правки в коде.
2. Локально по желанию: `ASTRO_TELEMETRY_DISABLED=1 npm run build` (проверка перед пушем).
3. `git add` / `git commit` / **`git push` в `main`** (через обычный git по HTTPS — см. §4).
4. На GitHub открыть вкладку **Actions** — дождаться зелёного прогона **Deploy to gh-pages**.
5. Через 1–3 минуты проверить `https://timurgromov.ru/` и при необходимости fallback `github.io` (жёсткое обновление / инкогнито).

Если репозиторий недавно переводили из private в public, сделай ещё один свежий push в `main`, чтобы принудительно запустить новую публикацию Pages после переподключения сайта.

Если работа идёт из другой локальной ветки, но финальный коммит уже готов и должен стать публичным:

```bash
git push origin HEAD:main
```

После этого обязательно проверить, что `gh-pages` собран из этого же SHA и опубликованный HTML содержит новые маркеры:

```bash
npm run verify:pages -- --contains "новый текст" --absent "старый текст"
```

Важно для Codex managed sandbox: `npm run verify:pages`, direct live `curl` к `timurgromov.ru` / `github.io` и network-проверки GitHub запускать сразу с escalated permissions. Эти команды ходят во внешнюю сеть, и обычный sandbox часто даёт `Could not resolve host`; это не полезная проверка сайта и её не нужно делать первым шагом.

Для правок только в документации или служебных скриптах `gh-pages` может остаться на предыдущем deploy-коммите, если итоговый `dist/` не изменился. Это нормально: важна live-проверка production-домена для задач, которые меняют сайт.

## 3. Один раз: положить workflow в репозиторий

Автодеплой работает только если в **`main`** есть **`.github/workflows/deploy-gh-pages.yml`**. Не добавляй параллельный workflow через `actions/deploy-pages`: текущий Pages source — ветка `gh-pages`, а не GitHub Actions artifact.

GitHub **отклоняет** push этого файла с PAT **без** scope **`workflow`** (ошибка: *refusing … workflow … without `workflow` scope*).

**Вариант A — PAT:** выпусти токен с **`workflow`** + **`repo`**, обнови креды, затем закоммить файл и `git push origin main`.

**Вариант B — веб (без смены PAT):** репозиторий → **Add file** → **Create new file** → путь `.github/workflows/deploy-gh-pages.yml` → вставь YAML ниже → **Commit to main**.

После появления файла в `main` обычных пушей кода достаточно с PAT только **`repo`**. Во вкладке **Actions** появится **Deploy to gh-pages**.

### Содержимое `deploy-gh-pages.yml`

```yaml
# Сборка Astro и выкладка в ветку gh-pages при каждом push в main.

name: Deploy to gh-pages

on:
  push:
    branches: [main]

permissions:
  contents: write

concurrency:
  group: deploy-gh-pages
  cancel-in-progress: true

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: "22"
          cache: npm

      - name: Install
        run: npm ci

      - name: Build
        run: ASTRO_TELEMETRY_DISABLED=1 npm run build

      - name: Push dist to gh-pages
        uses: peaceiris/actions-gh-pages@v4
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
          publish_branch: gh-pages
```

## 4. Аутентификация git (только `main`)

- Пуш исходников: **терминал** + `git push`, не «Connector» без прав записи.
- `git remote -v` → `https://github.com/timurgromov/timurgromov-site-2026_2.git` (или актуальный URL).
- **Username** — логин GitHub; **Password** при HTTPS — строка **PAT** (не пароль от сайта).
- Для пуша кода и ветки `main` достаточно **`repo`**. Чтобы пушить **`.github/workflows/*.yml`**, у того же PAT дополнительно нужен scope **`workflow`** (classic) или аналог в fine-grained.
- На macOS токен обычно сохраняют в **Связку ключей** после первого успешного `git push`.

Пуш в **`gh-pages` с локальной машины не обязателен** — этим занимается Actions через `GITHUB_TOKEN`.

### 4.1. Срок действия PAT (90 дней)

Если при создании classic-токена выбран срок **90 days**, дата окончания — **та, что GitHub показывает на экране создания** (это **+90 дней от момента нажатия Generate**, не от «сегодня» в каком-то другом календаре). После истечения нужно выпустить новый токен и снова ввести его при `git push` (или обновить запись в Связке ключей для `github.com`).

### 4.2. Безопасность — никогда не класть токен в репозиторий

- **Не** вставляй PAT в `docs/`, README, комментарии, `.env`, коммиты и **не** присылай в чаты — строка `ghp_…` даёт доступ к репозиторию.
- Храни только в **Связке ключей** / менеджере паролей. Если токен засветился где угодно (чат, скрин, публичный репо) — сразу **Revoke** на https://github.com/settings/tokens и создай **новый**.

## 5. Если Actions не сработал

- **Actions** в репозитории отключены (Settings → Actions → разрешить).
- Ошибка в workflow (лог job в Actions).
- Лимиты / очередь GitHub (редко).

## 5.1. GitHub Pages не доставил уже собранную версию

Если шаг `Push dist to gh-pages` прошёл, а `pages-build-deployment`
завершился с `deployment_failed`, проверь `deploy-version.json` на домене
и в ветке `gh-pages`. Перед повтором сверь подтверждённый source SHA,
настройку публикации из корня `gh-pages`, `CNAME` и отсутствие активного
развёртывания в Actions. Статус `building` в API может сохраняться
после ошибки конкретного запуска Pages.

Когда в `gh-pages` есть проверенная сборка нужного коммита, запроси новое
развёртывание штатным API GitHub Pages. Нужен авторизованный `gh` с правом
обновлять Pages этого репозитория.

```bash
gh api --method POST repos/timurgromov/timurgromov-site-2026_2/pages/builds
gh api repos/timurgromov/timurgromov-site-2026_2/pages/builds/latest --jq '{status,commit,error}'
```

Сверь успешный запуск Pages для текущего коммита `gh-pages`, затем проверь
точный source SHA в паспорте на `timurgromov.ru` и сами изменения в браузере.
13 декабря 2026 года ручной запрос доставил прежний артефакт `70d07d2`
с исходным коммитом `a2d6eff` после ошибок автоматической доставки.
[Успешный запуск Pages](https://github.com/timurgromov/timurgromov-site-2026_2/actions/runs/49160425546).

## 5.2. Custom Domain Checklist

Для `timurgromov.ru` держать такую схему:

- В `public/CNAME` лежит `timurgromov.ru`.
- В `Settings -> Pages -> Custom domain` указан `timurgromov.ru`.
- В DNS у apex-домена стоят `A` записи GitHub Pages: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
- Для `www` стоит `CNAME` на `timurgromov.github.io`.
- После сохранения дождаться HTTPS certificate issuance и включить `Enforce HTTPS`.

Если DNS только что изменён, сначала проверять fallback `github.io`, затем production-домен.

## 6. Ручной запасной деплой (без CI)

Из корня репозитория:

```bash
npm run deploy:pages
```

Это делает `astro build` и `npx gh-pages -d dist -b gh-pages` (нужны локальные git-креды, как для обычного push).

Эквивалент вручную:

```bash
ASTRO_TELEMETRY_DISABLED=1 npm run build
npx --yes gh-pages -d dist -b gh-pages
```

## 7. Частые ошибки

1. **Смотришь на сайт, а изменений нет** — не дождался Actions, DNS/HTTPS ещё не сошлись или кеш браузера; открой вкладку Actions и проверь fallback `github.io`.
2. **Запушил не туда** — push в `pushable-scaffold` или другую рабочую ветку не запускает публикацию; нужен `git push origin HEAD:main`.
3. **Сломанные пути к картинкам на Pages** — в Astro заданы `site` и **`base`**; пути из `public/` собирать с учётом base (в проекте — `asset()` в `index.astro`).
4. **`Could not resolve host: github.com`** — сеть на машине; push/CI не обновили репо.
5. **Workflow не попал в репозиторий** — см. §3 (scope `workflow` или создание файла на GitHub).

## 8. Опциональная ветка `gh-pages-source`

Если она есть в remote — отдельный договорённый процесс. Для **публичного сайта** по-прежнему канонична ветка **`gh-pages`** с билдом (её обновляет workflow).

## 9. Шпаргалка

**Нормально:** правки → commit → **`git push origin main`** → ждать Actions → `npm run verify:pages -- --contains "новый маркер"` → открыть `https://timurgromov.ru/`.

**Если сидишь на рабочей ветке:** правки → commit → **`git push origin HEAD:main`** → ждать Actions → `npm run verify:pages -- --contains "новый маркер"` → открыть `https://timurgromov.ru/`.

**Запас:** `npm run deploy:pages`.

## Deploy standard 1.0.0

The existing Pages workflow adapts `Tamplates/DEPLOY_TEMPLATE.md@1.0.0`. It serializes publication, adds `deploy-version.json` to the built artifact and verifies the exact source SHA at the production domain. Logs record upload, build, checks and total durations. Rollback republishes a previously verified source commit through the same workflow.
