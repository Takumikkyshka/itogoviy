# Orders Service

Сервис управления заказами.

## Функциональность

- Создание заказа
- Получение списка заказов пользователя
- Получение заказа по ID
- Обновление статуса заказа (только для администраторов)

## Установка и запуск

```bash
npm install
npm run init-db  # Создание БД
npm start
```

Для разработки с автоперезагрузкой:
```bash
npm run dev
```

## API Endpoints

### POST /api/orders
Создание нового заказа (требуется авторизация).

**Headers:**
```
Authorization: Bearer <accessToken>
```

**Request:**
```json
{
  "userId": 1,
  "items": [
    {
      "productId": 2,
      "quantity": 1,
      "price": 1000
    }
  ],
  "total": 1000,
  "address": "г. Москва, ул. Примерная, д. 1"
}
```

**Response (201):**
```json
{
  "orderId": 12,
  "status": "created"
}
```

### GET /api/orders
Получение списка заказов пользователя.

**Headers:**
```
Authorization: Bearer <accessToken>
```

**Query параметры:**
- `userId` - ID пользователя (опционально, по умолчанию текущий пользователь)

**Response (200):**
```json
[
  {
    "id": 1,
    "user_id": 1,
    "total": 1000,
    "address": "г. Москва, ул. Примерная, д. 1",
    "status": "created",
    "created_at": "2024-01-01 12:00:00",
    "items": [
      {
        "productId": 2,
        "quantity": 1,
        "price": 1000
      }
    ]
  }
]
```

### GET /api/orders/:id
Получение заказа по ID.

**Headers:**
```
Authorization: Bearer <accessToken>
```

**Response (200):**
```json
{
  "id": 1,
  "user_id": 1,
  "total": 1000,
  "address": "г. Москва, ул. Примерная, д. 1",
  "status": "created",
  "created_at": "2024-01-01 12:00:00",
  "items": [
    {
      "productId": 2,
      "quantity": 1,
      "price": 1000
    }
  ]
}
```

### PUT /api/orders/:id/status
Обновление статуса заказа (требуется авторизация администратора).

**Headers:**
```
Authorization: Bearer <accessToken>
```

**Request:**
```json
{
  "status": "processing"
}
```

**Доступные статусы:**
- `created` - создан
- `processing` - в обработке
- `shipped` - отправлен
- `delivered` - доставлен
- `cancelled` - отменен

**Response (200):**
```json
{
  "id": 1,
  "status": "processing",
  ...
}
```

## Переменные окружения

Создайте файл `.env`:

```env
PORT=4003
DB_PATH=./orders.db
JWT_SECRET=your-secret-key-change-in-production
```

**Важно:** `JWT_SECRET` должен совпадать с секретом в Auth Service!

