# Auth Service

Сервис аутентификации и управления пользователями.

## Функциональность

- Регистрация пользователей
- Вход в систему (JWT)
- Обновление токена доступа
- Получение информации о текущем пользователе
- Защита маршрутов с помощью JWT

## Установка и запуск

```bash
npm install
npm run init-db  # Создание БД и тестового администратора
npm start
```

Для разработки с автоперезагрузкой:
```bash
npm run dev
```

## API Endpoints

### POST /api/auth/register
Регистрация нового пользователя.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "Иван"
}
```

**Response (201):**
```json
{
  "id": 1,
  "email": "user@example.com",
  "name": "Иван"
}
```

### POST /api/auth/login
Вход в систему.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "name": "Иван",
    "role": "user"
  }
}
```

### POST /api/auth/refresh
Обновление токена доступа.

**Request:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response (200):**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### GET /api/auth/me
Получение информации о текущем пользователе.

**Headers:**
```
Authorization: Bearer <accessToken>
```

**Response (200):**
```json
{
  "id": 1,
  "email": "user@example.com",
  "name": "Иван",
  "role": "user"
}
```

## Переменные окружения

Создайте файл `.env`:

```env
PORT=4001
JWT_SECRET=your-secret-key-change-in-production
JWT_REFRESH_SECRET=your-refresh-secret-key-change-in-production
JWT_EXPIRES_IN=1h
JWT_REFRESH_EXPIRES_IN=7d
DB_PATH=./auth.db
```

## Тестовый администратор

После запуска `npm run init-db` создается администратор:
- Email: `admin@example.com`
- Пароль: `admin123`
- Роль: `admin`

