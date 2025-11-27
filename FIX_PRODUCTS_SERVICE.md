# Решение проблемы с Products Service

Если видите ошибку "Ошибка получения товаров", выполните следующие шаги:

## Шаг 1: Проверьте, запущен ли сервис

```bash
npm run test:products
```

Этот скрипт проверит:
- Доступность сервиса на порту 4002
- Количество товаров в БД

## Шаг 2: Если сервис не запущен

### Вариант A: Запуск всех сервисов

```bash
npm run dev
```

Должны запуститься:
- Frontend (порт 3000)
- Auth Service (порт 4001)
- Products Service (порт 4002) ← этот нужен
- Orders Service (порт 4003)

### Вариант B: Запуск только Products Service

```bash
cd services/products-service
npm start
```

В консоли должно появиться:
```
✅ Products Service запущен на порту 4002
📡 API доступен по адресу: http://localhost:4002/api/products
```

## Шаг 3: Если порт занят

Если видите ошибку "Порт 4002 уже занят":

1. Найдите процесс, использующий порт:
   ```bash
   # Windows PowerShell
   netstat -ano | findstr :4002
   
   # Linux/Mac
   lsof -i :4002
   ```

2. Закройте процесс или измените порт в `.env`:
   ```env
   PORT=4003
   ```

## Шаг 4: Если БД не инициализирована

```bash
npm run init:all
```

Или только для products-service:
```bash
cd services/products-service
npm run init-db
```

## Шаг 5: Если зависимости не установлены

```bash
npm run install:all
```

Или только для products-service:
```bash
cd services/products-service
npm install
```

## Шаг 6: Проверка в браузере

Откройте в браузере:
- http://localhost:4002/health - должен вернуть `{"status":"ok","service":"products-service"}`
- http://localhost:4002/api/products - должен вернуть массив товаров

## Частые проблемы

### Проблема: "Ошибка инициализации БД"
**Решение:** 
1. Убедитесь, что есть права на запись в папку сервиса
2. Удалите файл `products.db` и запустите `npm run init-db` снова

### Проблема: Сервис запускается, но товары не загружаются
**Решение:**
1. Проверьте, что БД инициализирована: `npm run init:all`
2. Проверьте количество товаров: `npm run test:products`

### Проблема: Сервис не виден в concurrently
**Решение:**
1. Проверьте логи в консоли - там должны быть сообщения от всех сервисов
2. Убедитесь, что в `package.json` правильно настроены скрипты
3. Попробуйте запустить сервис отдельно для диагностики

## Диагностика

Для полной диагностики выполните:

```bash
# 1. Проверка всех сервисов
npm run check:services

# 2. Проверка конкретно Products Service
npm run test:products

# 3. Проверка БД
cd services/products-service
npm run init-db
```

Если проблема не решена, проверьте логи в консоли при запуске `npm run dev` - там будет детальная информация об ошибках.

