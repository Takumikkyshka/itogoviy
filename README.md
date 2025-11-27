# Blueberries - Интернет-магазин (MVP)

Веб-приложение интернет-магазина с микросервисной архитектурой, реализованное согласно требованиям MVP.

## 📚 Документация для сдачи

- **[Сдача/](./Сдача/)** - Полная документация проекта (диаграммы, API, отчёт)
- **[Что сдавать/](./Что сдавать/)** - Материалы для проверки (баги, презентация)
- **[API Документация](./Сдача/API.md)** - Полная спецификация API
- **[Краткий отчёт](./Сдача/report.md)** - Обоснование архитектуры и компромиссы

## Функциональность MVP

✅ **Реализовано:**

1. **Аутентификация и регистрация**
   - Регистрация пользователей
   - Вход в систему (JWT)
   - Защищенные маршруты
   - Хранение токена в localStorage

2. **Каталог товаров**
   - Просмотр списка товаров (главная страница)
   - Страница детальной информации о товаре
   - Добавление товаров в корзину

3. **Корзина и заказы**
   - Управление корзиной (добавление, удаление, изменение количества)
   - Оформление заказа через API

4. **Административная панель**
   - Создание товаров (только для администраторов)
   - Редактирование товаров
   - Удаление товаров

## Технологический стек

- **Frontend:**
  - React 18
  - React Router DOM 6
  - Redux Toolkit
  - Axios
  - Vite

- **Backend (микросервисы):**
  - Node.js + Express
  - SQLite (для разработки)
  - JWT для аутентификации
  - bcryptjs для хеширования паролей

## Структура проекта

```
itogoviy/
├── src/                  # Frontend (React)
│   ├── api/              # API слой для работы с бэкендом
│   ├── components/       # React компоненты
│   ├── pages/            # Страницы приложения
│   ├── store/            # Redux store
│   └── styles/           # Стили
├── services/             # Backend микросервисы
│   ├── auth-service/     # Сервис аутентификации
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── database.js
│   │   ├── server.js
│   │   └── init-db.js
│   ├── products-service/ # Сервис товаров
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── database.js
│   │   ├── server.js
│   │   └── init-db.js
│   └── orders-service/   # Сервис заказов
│       ├── routes/
│       ├── middleware/
│       ├── database.js
│       ├── server.js
│       └── init-db.js
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Установка и запуск

### Требования

- Node.js 16+ 
- npm или yarn

### Быстрый старт (все автоматически)

```bash
# 1. Установка всех зависимостей (frontend + все сервисы)
npm run install:all

# 2. Инициализация всех баз данных
npm run init:all

# 3. Запуск всего проекта (frontend + все сервисы)
npm run dev
```

Готово! Все сервисы и фронтенд запустятся автоматически.

### Детальная установка

#### 1. Установка всех зависимостей

```bash
# Установка зависимостей фронтенда и всех сервисов
npm run install:all
```

Или вручную (для PowerShell используйте `;` вместо `&&`):
```bash
# Frontend
npm install

# Все сервисы (PowerShell)
cd services/auth-service; npm install; cd ../..
cd services/products-service; npm install; cd ../..
cd services/orders-service; npm install; cd ../..
```

#### 2. Инициализация баз данных

```bash
# Автоматическая инициализация всех БД (рекомендуется)
npm run init:all
```

Или вручную для каждого сервиса (PowerShell):
```powershell
cd services/auth-service; npm run init-db; cd ../..
cd services/products-service; npm run init-db; cd ../..
cd services/orders-service; npm run init-db; cd ../..
```

**Примечание для PowerShell:** В PowerShell используйте `;` для разделения команд вместо `&&`.

#### 3. Запуск проекта

```bash
# Запуск всего проекта (frontend + все сервисы одновременно)
npm run dev
```

Это запустит:
- Frontend на `http://localhost:3000`
- Auth Service на `http://localhost:4001`
- Products Service на `http://localhost:4002`
- Orders Service на `http://localhost:4003`

**Важно:** Убедитесь, что `JWT_SECRET` одинаковый во всех сервисах (в файлах `.env`)!

### Доступные команды

- `npm run install:all` - установка всех зависимостей (frontend + сервисы)
- `npm run init:all` - инициализация всех баз данных
- `npm run dev` - запуск всего проекта (frontend + все сервисы)
- `npm run dev:frontend` - запуск только фронтенда
- `npm run dev:services` - запуск только сервисов
- `npm run build` - сборка фронтенда для продакшена

### Тестовый администратор

После запуска `npm run init-db` в auth-service создается администратор:
- Email: `admin@example.com`
- Пароль: `admin123`

### Сборка для продакшена

```bash
npm run build
```

### Предпросмотр продакшен сборки

```bash
npm run preview
```

## API Endpoints

Приложение настроено на работу с микросервисами:

- **Auth Service:** `http://localhost:4001/api`
- **Products Service:** `http://localhost:4002/api`
- **Orders Service:** `http://localhost:4003/api`

### Переменные окружения

Создайте файл `.env` в корне проекта:

```env
VITE_API_URL=http://localhost:4001/api
VITE_PRODUCTS_API_URL=http://localhost:4002/api
VITE_ORDERS_API_URL=http://localhost:4003/api
```

## Маршруты приложения

- `/` - Главная страница (каталог товаров)
- `/product/:id` - Страница товара
- `/cart` - Корзина
- `/login` - Вход
- `/register` - Регистрация
- `/admin` - Административная панель (только для администраторов)

## Особенности реализации

1. **API слой:** Все запросы к бэкенду вынесены в отдельные модули (`src/api/`)
2. **Управление состоянием:** Redux Toolkit для аутентификации и корзины
3. **Защита маршрутов:** Компонент `ProtectedRoute` для ограничения доступа
4. **Хранение данных:** 
   - JWT токен в `localStorage`
   - Корзина в `localStorage` (синхронизируется с Redux)

## База данных

### Текущая реализация: SQLite

Все сервисы используют SQLite для упрощения разработки и развертывания:
- `auth-service/auth.db` - база данных пользователей
- `products-service/products.db` - база данных товаров
- `orders-service/orders.db` - база данных заказов

### Улучшения структуры БД

Базы данных оптимизированы с:
- ✅ Индексами для ускорения запросов
- ✅ Проверками целостности данных (CHECK constraints)
- ✅ Внешними ключами (FOREIGN KEY)
- ✅ Правильными типами данных
- ✅ Ограничениями на значения (price >= 0, stock >= 0, и т.д.)

### План миграции на PostgreSQL

Для продакшена рекомендуется миграция на PostgreSQL. План миграции:

#### 1. Установка PostgreSQL

```bash
# Ubuntu/Debian
sudo apt-get install postgresql postgresql-contrib

# macOS
brew install postgresql

# Windows
# Скачать с https://www.postgresql.org/download/windows/
```

#### 2. Создание баз данных

```sql
-- Подключитесь к PostgreSQL
psql -U postgres

-- Создайте базы данных для каждого сервиса
CREATE DATABASE auth_db;
CREATE DATABASE products_db;
CREATE DATABASE orders_db;

-- Создайте пользователей (опционально)
CREATE USER auth_user WITH PASSWORD 'auth_password';
CREATE USER products_user WITH PASSWORD 'products_password';
CREATE USER orders_user WITH PASSWORD 'orders_password';

-- Назначьте права
GRANT ALL PRIVILEGES ON DATABASE auth_db TO auth_user;
GRANT ALL PRIVILEGES ON DATABASE products_db TO products_user;
GRANT ALL PRIVILEGES ON DATABASE orders_db TO orders_user;
```

#### 3. Установка драйвера PostgreSQL

В каждом сервисе замените `sqlite3` на `pg`:

```bash
# В каждом сервисе
npm uninstall sqlite3
npm install pg
```

#### 4. Обновление database.js

Замените код подключения в `database.js` каждого сервиса:

**Пример для auth-service:**
```javascript
const { Pool } = require('pg')

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'auth_db',
  user: process.env.DB_USER || 'auth_user',
  password: process.env.DB_PASSWORD || 'auth_password',
})

// Инициализация таблиц
const initDatabase = async () => {
  const client = await pool.connect()
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        name VARCHAR(255) NOT NULL,
        role VARCHAR(50) DEFAULT 'user',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)
    console.log('Таблица users создана/проверена')
  } finally {
    client.release()
  }
}

module.exports = { pool, initDatabase }
```

#### 5. Обновление SQL запросов

Замените SQLite-специфичные запросы:
- `AUTOINCREMENT` → `SERIAL`
- `INTEGER PRIMARY KEY` → `SERIAL PRIMARY KEY`
- `REAL` → `DECIMAL` или `NUMERIC`
- `TEXT` → `VARCHAR` или `TEXT`
- `DATETIME` → `TIMESTAMP`

#### 6. Миграция данных (опционально)

Для переноса данных из SQLite в PostgreSQL:

```bash
# Установите утилиту для миграции
npm install -g sqlite3-to-postgres

# Экспорт из SQLite и импорт в PostgreSQL
sqlite3-to-postgres --sqlite auth.db --postgres postgresql://user:pass@localhost/auth_db
```

#### 7. Обновление переменных окружения

Добавьте в `.env` каждого сервиса:

```env
DB_TYPE=postgresql
DB_HOST=localhost
DB_PORT=5432
DB_NAME=auth_db
DB_USER=auth_user
DB_PASSWORD=auth_password
```

#### 8. Тестирование

После миграции протестируйте все endpoints и убедитесь, что данные корректно сохраняются и извлекаются.

#### Преимущества PostgreSQL

- Лучшая производительность на больших объемах данных
- Расширенные возможности (JSON, полнотекстовый поиск, индексы)
- Транзакции и ACID-совместимость
- Масштабируемость
- Поддержка репликации и шардинга

## Примечания

- SQLite используется для упрощения разработки и демонстрации
- Для продакшена рекомендуется миграция на PostgreSQL (см. план выше)
- Все сервисы должны использовать одинаковый `JWT_SECRET` для корректной работы аутентификации

## Дальнейшие улучшения

- [ ] Добавление тестов (Jest + React Testing Library)
- [ ] Улучшение обработки ошибок
- [ ] Добавление пагинации для списка товаров
- [ ] Реализация поиска и фильтрации товаров
- [ ] Добавление истории заказов
- [ ] Улучшение UI/UX

