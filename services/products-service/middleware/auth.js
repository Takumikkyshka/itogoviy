const jwt = require('jsonwebtoken')

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key'

// Для упрощения проверяем токен локально
// В продакшене лучше валидировать через Auth Service
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization']
  const token = authHeader && authHeader.split(' ')[1]

  if (!token) {
    return res.status(401).json({ message: 'Токен доступа отсутствует' })
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Недействительный токен' })
    }

    req.user = user
    next()
  })
}

// Проверка роли администратора
const requireAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next()
  } else {
    res.status(403).json({ message: 'Требуются права администратора' })
  }
}

module.exports = { authenticateToken, requireAdmin }

