const sqlite3 = require('sqlite3').verbose()
const path = require('path')
const fs = require('fs')

const DB_PATH = process.env.DB_PATH || path.join(__dirname, 'products.db')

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
      
      // Создание таблицы products
      db.run(`
        CREATE TABLE IF NOT EXISTS products (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          title TEXT NOT NULL,
          description TEXT,
          price REAL NOT NULL CHECK(price >= 0),
          stock INTEGER DEFAULT 0 CHECK(stock >= 0),
          image TEXT,
          category TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `, (err) => {
        if (err) {
          console.error('Ошибка создания таблицы products:', err)
          reject(err)
          return
        }
        console.log('Таблица products создана/проверена')
      })

      // Создание индексов
      db.run(`
        CREATE INDEX IF NOT EXISTS idx_products_category ON products(category)
      `, (err) => {
        if (err) {
          console.error('Ошибка создания индекса category:', err)
        }
      })

      db.run(`
        CREATE INDEX IF NOT EXISTS idx_products_price ON products(price)
      `, (err) => {
        if (err) {
          console.error('Ошибка создания индекса price:', err)
        }
      })

      db.run(`
        CREATE INDEX IF NOT EXISTS idx_products_created_at ON products(created_at)
      `, (err) => {
        if (err) {
          console.error('Ошибка создания индекса created_at:', err)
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

