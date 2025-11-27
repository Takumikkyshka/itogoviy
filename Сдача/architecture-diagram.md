# Диаграмма архитектуры

## Компонентная диаграмма

```
┌─────────────────────────────────────────────────────────────┐
│                        FRONTEND                              │
│                    (React + Redux)                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │  Home    │  │  Cart    │  │  Login   │  │  Admin   │  │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘  │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              API Layer (Axios)                      │  │
│  │  - authAPI    - productsAPI    - ordersAPI          │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
        ▼                   ▼                   ▼
┌──────────────┐   ┌──────────────┐   ┌──────────────┐
│ Auth Service │   │Products Service│   │Orders Service│
│  (Port 4001) │   │  (Port 4002)  │   │  (Port 4003) │
└──────────────┘   └──────────────┘   └──────────────┘
        │                   │                   │
        ▼                   ▼                   ▼
┌──────────────┐   ┌──────────────┐   ┌──────────────┐
│   auth.db    │   │ products.db  │   │  orders.db   │
│   (SQLite)   │   │   (SQLite)   │   │   (SQLite)   │
└──────────────┘   └──────────────┘   └──────────────┘
```

## Сетевая диаграмма взаимодействий

```
                    ┌─────────────┐
                    │   Browser   │
                    │  (Port 3000)│
                    └──────┬──────┘
                           │ HTTP/HTTPS
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
        ▼                  ▼                  ▼
┌──────────────┐   ┌──────────────┐   ┌──────────────┐
│ Auth Service │   │Products Service│   │Orders Service│
│  :4001/api   │   │  :4002/api   │   │  :4003/api   │
└──────┬───────┘   └──────┬───────┘   └──────┬───────┘
       │                  │                  │
       │ SQL              │ SQL              │ SQL
       ▼                  ▼                  ▼
┌──────────────┐   ┌──────────────┐   ┌──────────────┐
│   auth.db    │   │ products.db  │   │  orders.db   │
└──────────────┘   └──────────────┘   └──────────────┘

Поток данных:
1. Пользователь → Frontend → Auth Service → auth.db
2. Пользователь → Frontend → Products Service → products.db
3. Пользователь → Frontend → Orders Service → orders.db
```

## Описание компонентов

### Frontend
- **Технологии**: React 18, Redux Toolkit, React Router, Axios
- **Порт**: 3000
- **Функции**: UI, управление состоянием, маршрутизация

### Auth Service
- **Технологии**: Node.js, Express, SQLite, JWT
- **Порт**: 4001
- **Функции**: Регистрация, аутентификация, управление пользователями

### Products Service
- **Технологии**: Node.js, Express, SQLite
- **Порт**: 4002
- **Функции**: CRUD товаров, каталог

### Orders Service
- **Технологии**: Node.js, Express, SQLite
- **Порт**: 4003
- **Функции**: Создание заказов, управление статусами

## Протоколы взаимодействия

- **Frontend ↔ Services**: REST API (HTTP/JSON)
- **Services ↔ Databases**: SQL (через sqlite3 драйвер)
- **Аутентификация**: JWT токены в заголовке Authorization

## Потоки данных

1. **Аутентификация**:
   - Frontend → POST /api/auth/login → Auth Service
   - Auth Service → Проверка в auth.db → Возврат JWT

2. **Получение товаров**:
   - Frontend → GET /api/products → Products Service
   - Products Service → SELECT из products.db → Возврат списка

3. **Создание заказа**:
   - Frontend → POST /api/orders (с JWT) → Orders Service
   - Orders Service → INSERT в orders.db и order_items → Возврат orderId

