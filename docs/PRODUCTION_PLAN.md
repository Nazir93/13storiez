# План исправлений для продакшена — 13storiez / arshaevy

Статус: **фаза 1 в работе** (критичные баги и безопасность).  
Ветка: `cursor/production-hardening-fdea`.

## Цель

Довести репозиторий до состояния, при котором его можно безопасно деплоить как staging/production MVP: корректный auth, защищённые мутации, единый API URL, без `node_modules` в git, документированный env.

---

## Фаза 1 — Блокеры продакшена (сейчас)

| # | Задача | Риск если не сделать |
|---|--------|----------------------|
| 1.1 | Login вызывает `/login`, не `/register`; отдельный flow регистрации | Пользователи не входят; дублируются аккаунты |
| 1.2 | Dashboard редирект на `/user/login` | Сломанный auth-gate |
| 1.3 | Единый API base URL (`/api` + env для SSR) | Ломается вне localhost |
| 1.4 | JWT на `POST/PUT/DELETE` products и `POST` stylist-ideas | Любой может менять каталог |
| 1.5 | Rules of Hooks в `ProductDetail` | Runtime crash React |
| 1.6 | `categoryId` → `category` в catalog query | Фильтры каталога не работают |
| 1.7 | Убрать `backend/node_modules` из git + `.gitignore` | Раздутый репо, конфликты deps |
| 1.8 | `next.config` ESM + `API_INTERNAL_URL` | Хрупкий конфиг Next 15 |
| 1.9 | Удалить мёртвый/сломанный backend-код | Путаница, ложные импорты |
| 1.10 | `.env.example`, README, CORS по allowlist, проверка `JWT_SECRET` | Невозможно воспроизвести/задеплоить |

---

## Фаза 2 — Стабильность API и данные

| # | Задача | Детали |
|---|--------|--------|
| 2.1 | SQL-миграции (`shop.users`, `products`, `filters`, …) | Сейчас схема только в голове |
| 2.2 | Единый naming schema (`shop.` vs search_path) | Уже частично: search_path = shop |
| 2.3 | Не возвращать `password` из SQL `RETURNING *` | Частично в фазе 1 |
| 2.4 | Валидация входа (Joi/zod): email, password strength | |
| 2.5 | Rate limit на `/api/auth/*` | brute-force |
| 2.6 | Healthcheck `GET /api/health` | оркестраторы / LB |
| 2.7 | Structured error responses + request id | |

---

## Фаза 3 — Frontend product readiness

| # | Задача |
|---|--------|
| 3.1 | Метаданные бренда (title/description), `lang="ru"` |
| 3.2 | Страницы футера-заглушки или убрать битые ссылки |
| 3.3 | Корзина / wishlist (localStorage → API) |
| 3.4 | Поиск через API вместо хардкода |
| 3.5 | Телефонный вход или скрыть stub UX |
| 3.6 | HttpOnly cookie для JWT вместо `localStorage` |
| 3.7 | Next 15 async `params` на всех dynamic routes |
| 3.8 | Placeholder image, image domains в `next.config` |

---

## Фаза 4 — Инфра и ops

| # | Задача |
|---|--------|
| 4.1 | Docker Compose: Next + Express + Postgres |
| 4.2 | CI: lint, typecheck, build |
| 4.3 | Secrets только через env / secret store |
| 4.4 | Логи без PII/токенов |
| 4.5 | Backup Postgres, SSL в prod |

---

## Критерии готовности фазы 1

- [x] Вход существующего пользователя работает; регистрация — отдельная кнопка
- [x] Неавторизованный `POST/PUT/DELETE /api/products` → 401
- [x] Клиентские запросы идут на `/api/...`; SSR — через env
- [x] `backend/node_modules` не в git
- [x] README описывает запуск frontend + backend + env
- [ ] Приложение собирается (`next build`) без критичных ошибок hooks
