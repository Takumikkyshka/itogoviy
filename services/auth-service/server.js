require('dotenv').config()
const express = require('express')
const cors = require('cors')
const { initDatabase, db } = require('./database')
const authRoutes = require('./routes/auth')

const app = express()
const PORT = process.env.PORT || 4001

// Middleware
app.use(cors())
app.use(express.json())

// Инициализация БД
initDatabase().then(() => {
  // Health check
  app.get('/health', (req, res) => {
    res.json({ status: 'ok', service: 'auth-service' })
  })

  // API info
  app.get('/api', (req, res) => {
    res.json({
      service: 'auth-service',
      version: '1.0.0',
      endpoints: {
        auth: '/api/auth',
        health: '/health'
      }
    })
  })

  // Routes
  app.use('/api/auth', authRoutes)

  // 404 handler
  app.use((req, res) => {
    res.status(404).json({ message: 'Маршрут не найден', path: req.path })
  })

  // Запуск сервера
  app.listen(PORT, () => {
    console.log(`Auth Service запущен на порту ${PORT}`)
    console.log(`API доступен по адресу: http://localhost:${PORT}/api/auth`)
  })
}).catch((err) => {
  console.error('Ошибка инициализации БД:', err)
  process.exit(1)
})

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\nЗавершение работы сервера...')
  await require('./database').closeDatabase()
  process.exit(0)
})

