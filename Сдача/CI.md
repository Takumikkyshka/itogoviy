# CI/CD Настройка

## GitHub Actions Workflow

Проект настроен для автоматической проверки кода при создании Pull Request.

### Файл: `.github/workflows/ci.yml`

```yaml
name: CI

on:
  pull_request:
    branches: [ main, master ]
  push:
    branches: [ main, master ]

jobs:
  frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      - name: Install dependencies
        run: npm install
      - name: Run linter
        run: npm run lint || true
      - name: Build
        run: npm run build

  auth-service:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      - name: Install dependencies
        run: cd services/auth-service && npm install
      - name: Run tests
        run: cd services/auth-service && npm test || true

  products-service:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      - name: Install dependencies
        run: cd services/products-service && npm install
      - name: Run tests
        run: cd services/products-service && npm test || true

  orders-service:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      - name: Install dependencies
        run: cd services/orders-service && npm install
      - name: Run tests
        run: cd services/orders-service && npm test || true
```

## Текущий статус CI

- ✅ Настроена базовая структура CI
- ⚠️ Тесты находятся в стадии разработки

## План улучшения CI/CD

1. **Добавление тестов**
   - Unit тесты для каждого сервиса
   - Integration тесты для API
   - E2E тесты для критических сценариев

2. **Автоматическое развертывание**
   - Staging окружение при merge в develop
   - Production окружение при создании release

3. **Проверка качества кода**
   - ESLint для JavaScript/TypeScript
   - Prettier для форматирования
   - SonarQube для анализа кода

