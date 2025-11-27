const express = require('express')
const { db } = require('../database')
const { authenticateToken, requireAdmin } = require('../middleware/auth')

const router = express.Router()

// Получение списка товаров
router.get('/', (req, res) => {
  try {
    const { page = 1, limit = 20, category } = req.query
    const offset = (page - 1) * limit

    let query = 'SELECT * FROM products'
    let params = []

    if (category) {
      query += ' WHERE category = ?'
      params.push(category)
    }

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?'
    params.push(parseInt(limit), parseInt(offset))

    db.all(query, params, (err, products) => {
      if (err) {
        console.error('Ошибка получения товаров:', err)
        return res.status(500).json({ 
          message: 'Ошибка сервера',
          error: err.message 
        })
      }

      // Если товаров нет, возвращаем пустой массив
      res.json(products || [])
    })
  } catch (error) {
    console.error('Ошибка получения товаров:', error)
    res.status(500).json({ 
      message: 'Ошибка сервера',
      error: error.message 
    })
  }
})

// Получение товара по ID
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params

    db.get('SELECT * FROM products WHERE id = ?', [id], (err, product) => {
      if (err) {
        console.error('Ошибка получения товара:', err)
        return res.status(500).json({ message: 'Ошибка сервера' })
      }

      if (!product) {
        return res.status(404).json({ message: 'Товар не найден' })
      }

      res.json(product)
    })
  } catch (error) {
    console.error('Ошибка получения товара:', error)
    res.status(500).json({ message: 'Ошибка сервера' })
  }
})

// Создание товара (только для администраторов)
router.post('/', authenticateToken, requireAdmin, (req, res) => {
  try {
    const { title, description, price, stock, image, category } = req.body

    if (!title || !price) {
      return res.status(400).json({ message: 'Название и цена обязательны' })
    }

    db.run(
      'INSERT INTO products (title, description, price, stock, image, category) VALUES (?, ?, ?, ?, ?, ?)',
      [title, description || null, price, stock || 0, image || null, category || null],
      function(err) {
        if (err) {
          console.error('Ошибка создания товара:', err)
          return res.status(500).json({ message: 'Ошибка создания товара' })
        }

        db.get('SELECT * FROM products WHERE id = ?', [this.lastID], (err, product) => {
          if (err) {
            return res.status(500).json({ message: 'Ошибка получения созданного товара' })
          }
          res.status(201).json(product)
        })
      }
    )
  } catch (error) {
    console.error('Ошибка создания товара:', error)
    res.status(500).json({ message: 'Ошибка сервера' })
  }
})

// Обновление товара (только для администраторов)
router.put('/:id', authenticateToken, requireAdmin, (req, res) => {
  try {
    const { id } = req.params
    const { title, description, price, stock, image, category } = req.body

    db.run(
      `UPDATE products 
       SET title = COALESCE(?, title),
           description = COALESCE(?, description),
           price = COALESCE(?, price),
           stock = COALESCE(?, stock),
           image = COALESCE(?, image),
           category = COALESCE(?, category),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`,
      [title, description, price, stock, image, category, id],
      function(err) {
        if (err) {
          console.error('Ошибка обновления товара:', err)
          return res.status(500).json({ message: 'Ошибка обновления товара' })
        }

        if (this.changes === 0) {
          return res.status(404).json({ message: 'Товар не найден' })
        }

        db.get('SELECT * FROM products WHERE id = ?', [id], (err, product) => {
          if (err) {
            return res.status(500).json({ message: 'Ошибка получения обновленного товара' })
          }
          res.json(product)
        })
      }
    )
  } catch (error) {
    console.error('Ошибка обновления товара:', error)
    res.status(500).json({ message: 'Ошибка сервера' })
  }
})

// Удаление товара (только для администраторов)
router.delete('/:id', authenticateToken, requireAdmin, (req, res) => {
  try {
    const { id } = req.params

    db.run('DELETE FROM products WHERE id = ?', [id], function(err) {
      if (err) {
        console.error('Ошибка удаления товара:', err)
        return res.status(500).json({ message: 'Ошибка удаления товара' })
      }

      if (this.changes === 0) {
        return res.status(404).json({ message: 'Товар не найден' })
      }

      res.json({ message: 'Товар успешно удален' })
    })
  } catch (error) {
    console.error('Ошибка удаления товара:', error)
    res.status(500).json({ message: 'Ошибка сервера' })
  }
})

module.exports = router

