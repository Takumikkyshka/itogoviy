# Быстрое исправление: отсутствует jsonwebtoken

## Проблема
```
Error: Cannot find module 'jsonwebtoken'
```

## Решение

Выполните в терминале:

```bash
cd services/products-service
npm install jsonwebtoken
cd ../orders-service
npm install jsonwebtoken
cd ../..
```

Или проще - переустановите все зависимости:

```bash
npm run install:all
```

После этого запустите:

```bash
npm run dev
```

Готово! 🎉

