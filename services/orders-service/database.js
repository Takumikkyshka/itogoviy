const sqlite3 = require('sqlite3').verbose()
const path = require('path')
const fs = require('fs')

const DB_PATH = process.env.DB_PATH || path.join(__dirname, 'orders.db')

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
      
      // Таблица заказов
      db.run(`
        CREATE TABLE IF NOT EXISTS orders (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          user_id INTEGER NOT NULL,
          total REAL NOT NULL CHECK(total >= 0),
          address TEXT NOT NULL,
          status TEXT DEFAULT 'created' CHECK(status IN ('created', 'processing', 'shipped', 'delivered', 'cancelled')),
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `, (err) => {
        if (err) {
          console.error('Ошибка создания таблицы orders:', err)
          reject(err)
          return
        }
        console.log('Таблица orders создана/проверена')
      })

      // Таблица элементов заказа
      db.run(`
        CREATE TABLE IF NOT EXISTS order_items (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          order_id INTEGER NOT NULL,
          product_id INTEGER NOT NULL,
          quantity INTEGER NOT NULL CHECK(quantity > 0),
          price REAL NOT NULL CHECK(price >= 0),
          FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
        )
      `, (err) => {
        if (err) {
          console.error('Ошибка создания таблицы order_items:', err)
          reject(err)
          return
        }
        console.log('Таблица order_items создана/проверена')
      })

      // Создание индексов
      db.run(`
        CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id)
      `, (err) => {
        if (err) {
          console.error('Ошибка создания индекса user_id:', err)
        }
      })

      db.run(`
        CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status)
      `, (err) => {
        if (err) {
          console.error('Ошибка создания индекса status:', err)
        }
      })

      db.run(`
        CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at)
      `, (err) => {
        if (err) {
          console.error('Ошибка создания индекса created_at:', err)
        }
      })

      db.run(`
        CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id)
      `, (err) => {
        if (err) {
          console.error('Ошибка создания индекса order_id:', err)
        }
      })

      db.run(`
        CREATE INDEX IF NOT EXISTS idx_order_items_product_id ON order_items(product_id)
      `, (err) => {
        if (err) {
          console.error('Ошибка создания индекса product_id:', err)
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

