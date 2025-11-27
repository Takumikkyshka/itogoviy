# API Документация

## Общая информация

Проект использует микросервисную архитектуру с тремя основными сервисами:

- **Auth Service** - `http://localhost:4001/api`
- **Products Service** - `http://localhost:4002/api`
- **Orders Service** - `http://localhost:4003/api`

Все запросы используют JSON формат. Для защищенных endpoints требуется JWT токен в заголовке `Authorization: Bearer <token>`.

---

## Auth Service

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

**Response 201:**
```json
{
  "id": 1,
  "email": "user@example.com",
  "name": "Иван"
}
```

**Ошибки:**
- `400` - Все поля обязательны
- `400` - Пользователь с таким email уже существует

---

### POST /api/auth/login

Вход в систему.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response 200:**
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

**Ошибки:**
- `400` - Email и пароль обязательны
- `401` - Неверный email или пароль

---

### POST /api/auth/refresh

Обновление токена доступа.

**Request:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response 200:**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### GET /api/auth/me

Получение информации о текущем пользователе.

**Headers:**
```
Authorization: Bearer <accessToken>
```

**Response 200:**
```json
{
  "id": 1,
  "email": "user@example.com",
  "name": "Иван",
  "role": "user"
}
```

**Ошибки:**
- `401` - Токен доступа отсутствует
- `403` - Недействительный токен

---

## Products Service

### GET /api/products

Получение списка товаров.

**Query параметры:**
- `page` (опционально) - номер страницы (по умолчанию 1)
- `limit` (опционально) - количество товаров на странице (по умолчанию 20)
- `category` (опционально) - фильтр по категории

**Пример:**
```
GET /api/products?page=1&limit=10&category=Клавиатуры
```

**Response 200:**
```json
[
  {
    "id": 1,
    "title": "Клавиатура mchose jet75",
    "description": "Высококачественные датчики Холла...",
    "price": 9000,
    "stock": 15,
    "image": "/assets/imgs/mchosejet75.webp",
    "category": "Клавиатуры",
    "created_at": "2024-01-01 12:00:00",
    "updated_at": "2024-01-01 12:00:00"
  }
]
```

---

### GET /api/products/:id

Получение товара по ID.

**Response 200:**
```json
{
  "id": 1,
  "title": "Клавиатура mchose jet75",
  "description": "Высококачественные датчики Холла...",
  "price": 9000,
  "stock": 15,
  "image": "/assets/imgs/mchosejet75.webp",
  "category": "Клавиатуры"
}
```

**Ошибки:**
- `404` - Товар не найден

---

### POST /api/products

Создание товара (требуется авторизация администратора).

**Headers:**
```
Authorization: Bearer <accessToken>
```

**Request:**
```json
{
  "title": "Новый товар",
  "description": "Описание товара",
  "price": 5000,
  "stock": 10,
  "image": "/assets/imgs/product.jpg",
  "category": "Категория"
}
```

**Response 201:**
```json
{
  "id": 7,
  "title": "Новый товар",
  "description": "Описание товара",
  "price": 5000,
  "stock": 10,
  "image": "/assets/imgs/product.jpg",
  "category": "Категория",
  "created_at": "2024-01-01 12:00:00"
}
```

**Ошибки:**
- `400` - Название и цена обязательны
- `401` - Токен доступа отсутствует
- `403` - Требуются права администратора

---

### PUT /api/products/:id

Обновление товара (требуется авторизация администратора).

**Headers:**
```
Authorization: Bearer <accessToken>
```

**Request:**
```json
{
  "title": "Обновленное название",
  "price": 6000
}
```

**Response 200:**
```json
{
  "id": 1,
  "title": "Обновленное название",
  "price": 6000,
  ...
}
```

---

### DELETE /api/products/:id

Удаление товара (требуется авторизация администратора).

**Headers:**
```
Authorization: Bearer <accessToken>
```

**Response 200:**
```json
{
  "message": "Товар успешно удален"
}
```

---

## Orders Service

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

**Response 201:**
```json
{
  "orderId": 12,
  "status": "created"
}
```

**Ошибки:**
- `400` - Заказ должен содержать хотя бы один товар
- `400` - Некорректная сумма заказа
- `400` - Адрес доставки обязателен
- `401` - Токен доступа отсутствует
- `403` - Недостаточно прав

---

### GET /api/orders

Получение списка заказов пользователя.

**Headers:**
```
Authorization: Bearer <accessToken>
```

**Query параметры:**
- `userId` (опционально) - ID пользователя (по умолчанию текущий пользователь)

**Response 200:**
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

---

### GET /api/orders/:id

Получение заказа по ID.

**Headers:**
```
Authorization: Bearer <accessToken>
```

**Response 200:**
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

---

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

**Response 200:**
```json
{
  "id": 1,
  "status": "processing",
  ...
}
```

---

## Коды ошибок

- `400` - Неверный запрос (валидация данных)
- `401` - Не авторизован
- `403` - Доступ запрещен
- `404` - Ресурс не найден
- `500` - Внутренняя ошибка сервера

## Аутентификация

JWT токены используются для аутентификации. Токен должен быть передан в заголовке:

```
Authorization: Bearer <accessToken>
```

Токен хранится в `localStorage` на клиенте. При истечении токена необходимо использовать `/api/auth/refresh` для получения нового токена.

