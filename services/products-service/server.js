require('dotenv').config()
const express = require('express')
const cors = require('cors')
const { initDatabase } = require('./database')
const productsRoutes = require('./routes/products')

const app = express()
const PORT = process.env.PORT || 4002

// Middleware
app.use(cors())
app.use(express.json())

// Обработка ошибок
process.on('uncaughtException', (err) => {
  console.error('Необработанное исключение:', err)
})

process.on('unhandledRejection', (reason, promise) => {
  console.error('Необработанный rejection:', reason)
})

// Инициализация БД
console.log('🔄 Инициализация Products Service...')
initDatabase()
  .then(() => {
    console.log('✅ База данных инициализирована')
    
    // Health check
    app.get('/health', (req, res) => {
      res.json({ status: 'ok', service: 'products-service' })
    })

    // API info
    app.get('/api', (req, res) => {
      res.json({
        service: 'products-service',
        version: '1.0.0',
        endpoints: {
          products: '/api/products'
        }
      })
    })

    // Routes
    app.use('/api/products', productsRoutes)

    // 404 handler
    app.use((req, res) => {
      res.status(404).json({ message: 'Маршрут не найден', path: req.path })
    })

    // Обработчик ошибок Express
    app.use((err, req, res, next) => {
      console.error('Ошибка Express:', err)
      res.status(500).json({ 
        message: 'Внутренняя ошибка сервера',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
      })
    })

    // Запуск сервера
    const server = app.listen(PORT, () => {
      console.log(`✅ Products Service запущен на порту ${PORT}`)
      console.log(`📡 API доступен по адресу: http://localhost:${PORT}/api/products`)
      console.log(`🏥 Health check: http://localhost:${PORT}/health`)
    })

    server.on('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        console.error(`❌ Порт ${PORT} уже занят!`)
        console.error('   Закройте другой процесс или измените PORT в .env')
      } else {
        console.error('❌ Ошибка запуска сервера:', err)
      }
      process.exit(1)
    })
  })
  .catch((err) => {
    console.error('❌ Ошибка инициализации БД:', err)
    console.error('   Убедитесь, что:')
    console.error('   1. База данных инициализирована: npm run init:all')
    console.error('   2. Есть права на запись в директорию сервиса')
    process.exit(1)
  })

