# Исправление Orders Service

## Проблема
```
Error: Cannot find module 'jsonwebtoken'
```

## Решение

Выполните в PowerShell (из корня проекта):

```powershell
Set-Location services\orders-service
npm install jsonwebtoken
Set-Location ..\..
```

Или одной командой:

```powershell
npm install --prefix services/orders-service jsonwebtoken
```

После установки перезапустите проект:

```bash
npm run dev
```

## Альтернативное решение

Если команды выше не работают, выполните:

```powershell
cd services
cd orders-service
npm install jsonwebtoken
cd ..
cd ..
npm run dev
```

Готово! 🎉

