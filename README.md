# ARSHAEVY / 13storiez

Интернет-магазин: **Next.js 15** (витрина) + **Express / PostgreSQL** (API).

План продакшен-фиксов: [`docs/PRODUCTION_PLAN.md`](docs/PRODUCTION_PLAN.md).

## Быстрый старт (локально)

### 1. База

```bash
createdb arshaevy
cd backend && cp .env.example .env
npm install
npm run migrate
```

### 2. API

```bash
cd backend
npm run dev   # http://localhost:5000  — GET /api/health
```

### 3. Frontend

```bash
cp .env.example .env.local
npm install
npm run dev   # http://localhost:3000
```

`/api/*` проксируется на Express (`API_INTERNAL_URL`).

## Docker Compose

```bash
export JWT_SECRET="$(openssl rand -hex 32)"
docker compose up --build
```

Сервисы: `web:3000`, `api:5000`, `db:5432`. Миграции применяются при старте API.

## Auth

| Метод | Путь | Описание |
|-------|------|----------|
| POST | `/api/auth/register` | Регистрация, HttpOnly cookie |
| POST | `/api/auth/login` | Вход, HttpOnly cookie |
| POST | `/api/auth/logout` | Сброс cookie |
| GET | `/api/auth/me` | Текущий пользователь |

Мутации каталога требуют cookie или `Authorization: Bearer`.

## Заказы

| Метод | Путь | Описание |
|-------|------|----------|
| POST | `/api/orders` | Создать заказ (цены пересчитываются на сервере) |
| GET | `/api/orders/me` | Мои заказы (auth) |
| GET | `/api/orders/:publicId?email=` | Просмотр заказа по UUID + email |

UI: `/cart` → `/checkout` → `/order/[publicId]`.

## Полезное

- Корзина / избранное: `/cart`, `/wishlist` (localStorage)
- Поиск: `GET /api/products?q=...`
- Seed: `cd backend && npm run seed`
- Smoke: `cd backend && npm run smoke`
- Бэкап БД: `backend/scripts/backup-db.sh`
- CI: `.github/workflows/ci.yml`
