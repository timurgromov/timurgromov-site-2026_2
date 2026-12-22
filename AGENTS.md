# Agent Rules For This Site

Этот проект - Tilda export внутри Astro. Перед любыми визуальными правками работай по реальным файлам, не по памяти.

## Required project router

Перед любой UI, content-page, CTA, responsive, deploy или release задачей прочитай релевантные разделы `docs/AGENT_SITE_WORKFLOW.md` и указанные там source-of-truth docs. Production: `https://timurgromov.ru/`; GitHub Pages — fallback. Главная — Tilda export внутри Astro, новые статьи — native Astro. Для изменений сайта обязательны project checks, commit/push и fresh production verification из site workflow.

## Model Routing

Version: 1.0.0

`Model note: <model>/<effort> — <причина>` перед существенной задачей.
GPT-6 Luna/Низкий — простые задачи; GPT-6.1 Terra/Средний — визуальный анализ
и computer use; GPT-6.2 Sol/Средний — обычный код, Sol/Высокий — сложный код,
production и deploy; GPT-6.2 Astra/Высокий — особо сложные задачи и анализ.
Только модели из UI; при экономии — дешевле.
Это рекомендация, не stop-gate; `Роутинг сначала:` — только оценка без tools.
`Очень высокий` — критический риск, необратимый data/finance cutover или live
incident; после разделения понижай до `Высокого`. Production не основание.

<!-- ruslan-project-workflows:start -->
## Reusable workflow router

Version: 0.1.4

<!-- ponytail:start -->
Ponytail 1.2.0 route. Code: `ponytail`; hard bug: `diagnosing-bugs`;
review/audit: `ponytail-review`/`ponytail-audit`; domain/design: `domain-modeling`/`codebase-design`.
Large/unclear: `task-architect`; context waste: `context-audit`; retro: `retro`; explicit `$autopilot`.
`ruslan-project-workflows:<skill>` or `~/.codex/skills/<skill>/SKILL.md`. Project checks, `TASKS.md`, release rules.
<!-- ponytail:end -->

Root `AGENTS.md` хранит policy/router; scoped `AGENTS.md` — только domain rules.
Используй релевантные `ruslan-project-workflows:<skill-name>`; без plugin —
`skills/<skill-name>/SKILL.md`. Optional skills не копируй в каждый root.

Task ledger v1.0: root `TASKS.md` — единственный canonical active backlog.
Запрос добавить/обновить задачи означает reconcile всего файла, не append:
сверь repo, current state и worklog; подтверждённо выполненное убери из active,
значимый результат запиши в один worklog; obsolete удали, дубли объедини,
unknown оставь как `needs verification`; новые пункты вставь по priority/
dependency с acceptance criteria. Не создавай `TASKS-*`, `TASKS_*`, `TODO`,
`BACKLOG`, `ROADMAP` или phase-plan без явного запроса owner; одобренный
отдельный план свяжи из `TASKS.md`.

UI route v1.7: интервью до макетов, модель. product-design-ux/marketing-launch → контент/карта страниц, SEO → design-atlas.
MotionSites: find & send 3–5 links + uses in chat before mockups/code even if delegated.
15–25→6–8, log, 6+ отрисованных направлений, ссылки. Жди выбора/явной делегации.
Motion→frontend-design, admin/CRM/dashboard→ui-ux-pro-max.
21st aiGenerationEnabled→21st-ai, generated HTML draft.
web-interface-guidelines frontend-responsive-layout-audit responsive-qa-gate web-ui-verify ui-change-proof.
Lead/event→live.

Browser lifecycle v1.1: research делай через filesystem/task tools/web-search.
Для UI QA сначала используй открытый встроенный browser Codex; отдельный browser — один
bounded-сеанс без user profile. Сразу закрой созданные agent browser/dev-server/
QA-container, включая путь ошибки; обычный Chrome пользователя не закрывай.

Telegram access v1.0: до blocker проверь открытые авторизованные Telegram Desktop
и Telegram Web;
сбой одной поверхности не доказывает отсутствие доступа. Не проси screenshots,
не открывай посторонние чаты и не сохраняй session/personal data.

Для нового/заменённого site photo/video используй `media-asset-optimization`.
Original не web-ready до delivery-derivative и audit. Warn: image >500 KiB
(hero >800 KiB), video >5 MiB desktop/>2.5 MiB mobile; >=10 MiB —
stop-and-review. До integration/commit/release дай verdict `ready`, `needs
compression or derivative` или `owner decision needed`; в handoff назови
warnings/stop-and-review либо чистый audit.

В release/status разделяй feature/local/origin и live commit каждой поверхности;
docs/tests могут быть `non_runtime_ahead`. Не трогай чужие untracked файлы;
secrets, конфликты и unknown runtime-files блокируют release. Runtime asset
обязан быть tracked в том же commit. До «готово/опубликовано» нужны local checks,
exact pushed commit, successful deploy и fresh live-check изменённого flow/assets.
<!-- ruslan-project-workflows:end -->

## Telegram/MAX Live Verification

Для любой задачи, которая создаёт, изменяет, тестирует или ревьюит Telegram/MAX bot, channel, group, deep link, Mini App, WebApp, messenger CTA или support/admin flow, обязательно используй global skill `ruslan-project-workflows:telegram-surface-verify`; если personal plugin недоступен, используй локальный fallback `skills/telegram-surface-verify/SKILL.md`.

Не считай messenger UX/flow проверенным без живой авторизованной сессии и реального прохождения пользовательских шагов. Если доступа к Telegram/MAX нет, назови это конкретным blocker и не заявляй, что flow проверен.

Release retention v1.1: GitHub exact SHA/tag; Mac/VPS — live + 1 verified rollback. После live-check и GitHub-проверки автоматически чисти старые release artifacts. БД — 1 local backup; encrypted off-host 7 daily/4 weekly для БД/uploads/secrets вне GitHub; restore-check.
