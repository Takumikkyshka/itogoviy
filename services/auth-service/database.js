const sqlite3 = require('sqlite3').verbose()
const path = require('path')
const fs = require('fs')

const DB_PATH = process.env.DB_PATH || path.join(__dirname, 'auth.db')

// Создаем директорию если её нет
const dbDir = path.dirname(DB_PATH)
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true })
}

const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) {
    console.error('Ошибка подключения к БД:', err.message)
  } else {
    console.log('Подключено к SQLite БД:', DB_PATH)
  }
})

// Инициализация таблиц
const initDatabase = () => {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // Включаем внешние ключи
      db.run('PRAGMA foreign_keys = ON')
      
      // Создание таблицы users
      db.run(`
        CREATE TABLE IF NOT EXISTS users (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          email TEXT UNIQUE NOT NULL,
          password_hash TEXT NOT NULL,
          name TEXT NOT NULL,
          role TEXT DEFAULT 'user' CHECK(role IN ('user', 'admin')),
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `, (err) => {
        if (err) {
          console.error('Ошибка создания таблицы users:', err)
          reject(err)
          return
        }
        console.log('Таблица users создана/проверена')
      })

      // Создание индексов
      db.run(`
        CREATE INDEX IF NOT EXISTS idx_users_email ON users(email)
      `, (err) => {
        if (err) {
          console.error('Ошибка создания индекса:', err)
        }
      })

      db.run(`
        CREATE INDEX IF NOT EXISTS idx_users_role ON users(role)
      `, (err) => {
        if (err) {
          console.error('Ошибка создания индекса:', err)
        } else {
          resolve()
        }
      })
    })
  })
}

// Закрытие соединения
const closeDatabase = () => {
  return new Promise((resolve, reject) => {
    db.close((err) => {
      if (err) {
        reject(err)
      } else {
        console.log('Соединение с БД закрыто')
        resolve()
      }
    })
  })
}

module.exports = {
  db,
  initDatabase,
  closeDatabase
}

