# ARSHAEVY / 13storiez

Интернет-магазин на **Next.js 15** (витрина) + **Express / PostgreSQL** (API).

Подробный план продакшен-фиксов: [`docs/PRODUCTION_PLAN.md`](docs/PRODUCTION_PLAN.md).

## Структура

```
/
├── src/                 # Next.js frontend
├── backend/             # Express API
│   ├── src/
│   └── sql/001_init.sql # схема БД
├── docs/PRODUCTION_PLAN.md
└── .env.example
```

## Требования

- Node.js 20+
- PostgreSQL 14+

## Быстрый старт

### 1. База данных

```bash
createdb arshaevy
psql -d arshaevy -f backend/sql/001_init.sql
```

### 2. Backend

```bash
cd backend
cp .env.example .env   # задайте JWT_SECRET и PG_*
npm install
npm run dev            # http://localhost:5000
```

Проверка: `GET http://localhost:5000/api/health`

### 3. Frontend

```bash
cp .env.example .env.local
npm install
npm run dev            # http://localhost:3000
```

Запросы `/api/*` проксируются на Express через `next.config.ts` (`API_INTERNAL_URL`).

## Auth

| Метод | Путь | Описание |
|-------|------|----------|
| POST | `/api/auth/register` | Регистрация → JWT |
| POST | `/api/auth/login` | Вход → JWT |
| GET | `/api/auth/protected` | Проверка JWT |

Мутации каталога (`POST/PUT/DELETE /api/products`, `POST /api/stylist-ideas`) требуют заголовок `Authorization: Bearer <token>`.

## Переменные окружения

См. `.env.example` и `backend/.env.example`.
