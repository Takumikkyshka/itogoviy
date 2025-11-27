# Products Service

Сервис управления товарами.

## Функциональность

- Получение списка товаров (с пагинацией и фильтрацией)
- Получение товара по ID
- Создание товара (только для администраторов)
- Обновление товара (только для администраторов)
- Удаление товара (только для администраторов)

## Установка и запуск

```bash
npm install
npm run init-db  # Создание БД и добавление начальных товаров
npm start
```

Для разработки с автоперезагрузкой:
```bash
npm run dev
```

## API Endpoints

### GET /api/products
Получение списка товаров.

**Query параметры:**
- `page` - номер страницы (по умолчанию 1)
- `limit` - количество товаров на странице (по умолчанию 20)
- `category` - фильтр по категории

**Пример:**
```
GET /api/products?page=1&limit=10&category=Клавиатуры
```

**Response (200):**
```json
[
  {
    "id": 1,
    "title": "Клавиатура mchose jet75",
    "description": "...",
    "price": 9000,
    "stock": 15,
    "image": "/assets/imgs/mchosejet75.webp",
    "category": "Клавиатуры",
    "created_at": "2024-01-01 12:00:00",
    "updated_at": "2024-01-01 12:00:00"
  }
]
```

### GET /api/products/:id
Получение товара по ID.

**Response (200):**
```json
{
  "id": 1,
  "title": "Клавиатура mchose jet75",
  "description": "...",
  "price": 9000,
  "stock": 15,
  "image": "/assets/imgs/mchosejet75.webp",
  "category": "Клавиатуры"
}
```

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

**Response (201):**
```json
{
  "id": 7,
  "title": "Новый товар",
  ...
}
```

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

**Response (200):**
```json
{
  "id": 1,
  "title": "Обновленное название",
  ...
}
```

### DELETE /api/products/:id
Удаление товара (требуется авторизация администратора).

**Headers:**
```
Authorization: Bearer <accessToken>
```

**Response (200):**
```json
{
  "message": "Товар успешно удален"
}
```

## Переменные окружения

Создайте файл `.env`:

```env
PORT=4002
DB_PATH=./products.db
AUTH_SERVICE_URL=http://localhost:4001
JWT_SECRET=your-secret-key-change-in-production
```

**Важно:** `JWT_SECRET` должен совпадать с секретом в Auth Service!

