const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { db } = require('../database')
const { authenticateToken } = require('../middleware/auth')

const router = express.Router()

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key'
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'your-refresh-secret-key'
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1h'
const JWT_REFRESH_EXPIRES_IN = process.env.JWT_REFRESH_EXPIRES_IN || '7d'

// Информация о сервисе
router.get('/', (req, res) => {
  res.json({
    service: 'auth-service',
    version: '1.0.0',
    endpoints: {
      register: 'POST /api/auth/register',
      login: 'POST /api/auth/login',
      refresh: 'POST /api/auth/refresh',
      me: 'GET /api/auth/me'
    }
  })
})

// Регистрация
router.post('/register', async (req, res) => {
  try {
    const { email, password, name } = req.body

    if (!email || !password || !name) {
      return res.status(400).json({ message: 'Все поля обязательны' })
    }

    // Проверка существования пользователя
    db.get('SELECT id FROM users WHERE email = ?', [email], async (err, user) => {
      if (err) {
        return res.status(500).json({ message: 'Ошибка сервера' })
      }

      if (user) {
        return res.status(400).json({ message: 'Пользователь с таким email уже существует' })
      }

      // Хеширование пароля
      const passwordHash = await bcrypt.hash(password, 10)

      // Создание пользователя
      db.run(
        'INSERT INTO users (email, password_hash, name, role) VALUES (?, ?, ?, ?)',
        [email, passwordHash, name, 'user'],
        function(err) {
          if (err) {
            return res.status(500).json({ message: 'Ошибка создания пользователя' })
          }

          res.status(201).json({
            id: this.lastID,
            email,
            name
          })
        }
      )
    })
  } catch (error) {
    console.error('Ошибка регистрации:', error)
    res.status(500).json({ message: 'Ошибка сервера' })
  }
})

// Вход
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ message: 'Email и пароль обязательны' })
    }

    db.get('SELECT * FROM users WHERE email = ?', [email], async (err, user) => {
      if (err) {
        return res.status(500).json({ message: 'Ошибка сервера' })
      }

      if (!user) {
        return res.status(401).json({ message: 'Неверный email или пароль' })
      }

      // Проверка пароля
      const isValidPassword = await bcrypt.compare(password, user.password_hash)
      if (!isValidPassword) {
        return res.status(401).json({ message: 'Неверный email или пароль' })
      }

      // Генерация токенов
      const accessToken = jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRES_IN }
      )

      const refreshToken = jwt.sign(
        { id: user.id },
        JWT_REFRESH_SECRET,
        { expiresIn: JWT_REFRESH_EXPIRES_IN }
      )

      res.json({
        accessToken,
        refreshToken,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role
        }
      })
    })
  } catch (error) {
    console.error('Ошибка входа:', error)
    res.status(500).json({ message: 'Ошибка сервера' })
  }
})

// Обновление токена
router.post('/refresh', (req, res) => {
  try {
    const { refreshToken } = req.body

    if (!refreshToken) {
      return res.status(400).json({ message: 'Refresh token обязателен' })
    }

    jwt.verify(refreshToken, JWT_REFRESH_SECRET, (err, decoded) => {
      if (err) {
        return res.status(401).json({ message: 'Недействительный refresh token' })
      }

      db.get('SELECT * FROM users WHERE id = ?', [decoded.id], (err, user) => {
        if (err || !user) {
          return res.status(401).json({ message: 'Пользователь не найден' })
        }

        const accessToken = jwt.sign(
          { id: user.id, email: user.email, role: user.role },
          JWT_SECRET,
          { expiresIn: JWT_EXPIRES_IN }
        )

        res.json({ accessToken })
      })
    })
  } catch (error) {
    console.error('Ошибка обновления токена:', error)
    res.status(500).json({ message: 'Ошибка сервера' })
  }
})

// Получение текущего пользователя
router.get('/me', authenticateToken, (req, res) => {
  db.get('SELECT id, email, name, role FROM users WHERE id = ?', [req.user.id], (err, user) => {
    if (err) {
      return res.status(500).json({ message: 'Ошибка сервера' })
    }

    if (!user) {
      return res.status(404).json({ message: 'Пользователь не найден' })
    }

    res.json(user)
  })
})

module.exports = router

