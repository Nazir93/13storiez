# План исправлений для продакшена — 13storiez / arshaevy

Статус: **фазы 1–5 реализованы в ветке** `cursor/production-hardening-fdea`.

## Цель

Безопасный staging/production MVP: auth, защищённые мутации, единый API URL, миграции, rate limits, cookies, корзина/поиск, Docker + CI.

---

## Фаза 1 — Блокеры — ✅

Auth login/register, dashboard redirect, API URL, JWT на write API, hooks, category filter, без `node_modules` в git, env/README, `next build`.

## Фаза 2 — Стабильность API — ✅

| # | Задача | Статус |
|---|--------|--------|
| 2.1 | SQL-миграции + `npm run migrate` | ✅ |
| 2.2 | Единый `search_path = shop` | ✅ |
| 2.3 | Пароли не в ответах API | ✅ |
| 2.4 | Joi-валидация auth/products | ✅ |
| 2.5 | Rate limit auth + API | ✅ |
| 2.6 | Расширенный `/api/health` | ✅ |
| 2.7 | Structured errors + `X-Request-Id` | ✅ |

## Фаза 3 — Frontend product readiness — ✅

| # | Задача | Статус |
|---|--------|--------|
| 3.1 | Метаданные бренда, `lang=ru` | ✅ |
| 3.2 | Страницы футера | ✅ |
| 3.3 | Корзина / wishlist | ✅ |
| 3.4 | Поиск через API (`q`) | ✅ |
| 3.5 | Телефонный вход скрыт (email-first) | ✅ |
| 3.6 | HttpOnly cookie JWT | ✅ |
| 3.7 | Async `params` | ✅ |
| 3.8 | Placeholder + image config | ✅ |

## Фаза 4 — Инфра — ✅

| # | Задача | Статус |
|---|--------|--------|
| 4.1 | Docker Compose | ✅ |
| 4.2 | GitHub Actions CI | ✅ |
| 4.3 | Secrets через env | ✅ |
| 4.4 | Логи без PII/токенов | ✅ |
| 4.5 | Скрипт бэкапа Postgres | ✅ |

## Аудит после фаз 1–4 (исправлено)

- Cookie `Secure` уважает `COOKIE_SECURE=false` (Docker HTTP)
- `search_path=shop` через connection `options` (без race)
- Миграция `002` soft-fail без pg_trgm
- Меню категорий из БД / slug-ключи; фильтры → `size|color|price`
- Empty filters/complete-look/stylist → 200 + `[]`/`{}`
- Header `variant=solid` вместо битого `Headerr`
- Chrome layout для cart/wishlist/dashboard/product
- Нормализация media URL; убран axios
- Health вне rate limit; DB connect до listen
- Docker entrypoint с migrate

---

## Фаза 5 — Checkout / заказы — ✅

| # | Задача | Статус |
|---|--------|--------|
| 5.1 | SQL `orders` + `order_items`, UUID `public_id` | ✅ |
| 5.2 | `POST /api/orders` с серверным пересчётом цен | ✅ |
| 5.3 | `GET /api/orders/:publicId?email=` + `GET /api/orders/me` | ✅ |
| 5.4 | Checkout UI + страница подтверждения | ✅ |
| 5.5 | Seed каталога + smoke script | ✅ |

## Дальше

- Онлайн-оплата (провайдер)
- Серверная корзина для авторизованных
- Refresh-токены / session rotation
- E2E (Playwright)
- Observability (OpenTelemetry)
- CDN / image pipeline
