# Backend Services

Микросервисная архитектура для интернет-магазина Blueberries.

## Структура сервисов

1. **auth-service** (порт 4001) - Аутентификация и управление пользователями
2. **products-service** (порт 4002) - Управление товарами
3. **orders-service** (порт 4003) - Управление заказами

## Быстрый старт

### 1. Установка зависимостей

В каждом сервисе:
```bash
cd services/auth-service && npm install
cd ../products-service && npm install
cd ../orders-service && npm install
```

### 2. Настройка переменных окружения

Скопируйте `.env.example` в `.env` в каждом сервисе и настройте:

**auth-service/.env:**
```env
PORT=4001
JWT_SECRET=your-secret-key-change-in-production
JWT_REFRESH_SECRET=your-refresh-secret-key-change-in-production
JWT_EXPIRES_IN=1h
JWT_REFRESH_EXPIRES_IN=7d
DB_PATH=./auth.db
```

**products-service/.env:**
```env
PORT=4002
DB_PATH=./products.db
JWT_SECRET=your-secret-key-change-in-production
```

**orders-service/.env:**
```env
PORT=4003
DB_PATH=./orders.db
JWT_SECRET=your-secret-key-change-in-production
```

**Важно:** `JWT_SECRET` должен быть одинаковым во всех сервисах!

### 3. Инициализация баз данных

```bash
cd services/auth-service && npm run init-db
cd ../products-service && npm run init-db
cd ../orders-service && npm run init-db
```

### 4. Запуск сервисов

В отдельных терминалах:

```bash
# Терминал 1
cd services/auth-service && npm start

# Терминал 2
cd services/products-service && npm start

# Терминал 3
cd services/orders-service && npm start
```

Или используйте `npm run dev` для автоперезагрузки при разработке.

## API Документация

Подробная документация по каждому сервису:
- [Auth Service README](./auth-service/README.md)
- [Products Service README](./products-service/README.md)
- [Orders Service README](./orders-service/README.md)

## Тестовые данные

После инициализации:

**Администратор:**
- Email: `admin@example.com`
- Пароль: `admin123`

**Товары:**
- 6 товаров автоматически добавлены в products-service

## Миграция на PostgreSQL

См. [план миграции в основном README](../README.md#план-миграции-на-postgresql)

