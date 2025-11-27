const express = require('express')
const { db } = require('../database')
const { authenticateToken } = require('../middleware/auth')

const router = express.Router()

// Создание заказа
router.post('/', authenticateToken, (req, res) => {
  try {
    const { userId, items, total, address } = req.body

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Заказ должен содержать хотя бы один товар' })
    }

    if (!total || total <= 0) {
      return res.status(400).json({ message: 'Некорректная сумма заказа' })
    }

    if (!address) {
      return res.status(400).json({ message: 'Адрес доставки обязателен' })
    }

    // Проверяем, что userId совпадает с текущим пользователем
    if (parseInt(userId) !== req.user.id) {
      return res.status(403).json({ message: 'Недостаточно прав' })
    }

    db.serialize(() => {
      // Создаем заказ
      db.run(
        'INSERT INTO orders (user_id, total, address, status) VALUES (?, ?, ?, ?)',
        [userId, total, address, 'created'],
        function(err) {
          if (err) {
            console.error('Ошибка создания заказа:', err)
            return res.status(500).json({ 
              message: 'Ошибка создания заказа',
              error: err.message 
            })
          }

          const orderId = this.lastID

          // Добавляем элементы заказа
          const stmt = db.prepare(
            'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)'
          )

          let itemsProcessed = 0
          let hasError = false

          if (items.length === 0) {
            return res.status(400).json({ message: 'Заказ должен содержать хотя бы один товар' })
          }

          items.forEach((item) => {
            if (hasError) return

            stmt.run([orderId, item.productId, item.quantity, item.price], (err) => {
              if (err) {
                if (!hasError) {
                  hasError = true
                  console.error('Ошибка добавления элемента заказа:', err)
                  // Удаляем созданный заказ
                  db.run('DELETE FROM orders WHERE id = ?', [orderId], () => {
                    res.status(500).json({ 
                      message: 'Ошибка создания заказа',
                      error: err.message 
                    })
                  })
                }
                return
              }

              itemsProcessed++
              if (itemsProcessed === items.length && !hasError) {
                stmt.finalize((err) => {
                  if (err) {
                    console.error('Ошибка финализации statement:', err)
                    db.run('DELETE FROM orders WHERE id = ?', [orderId], () => {
                      res.status(500).json({ 
                        message: 'Ошибка создания заказа',
                        error: err.message 
                      })
                    })
                    return
                  }

                  res.status(201).json({
                    orderId,
                    status: 'created'
                  })
                })
              }
            })
          })
        }
      )
    })
  } catch (error) {
    console.error('Ошибка создания заказа:', error)
    res.status(500).json({ message: 'Ошибка сервера' })
  }
})

// Получение списка заказов пользователя
router.get('/', authenticateToken, (req, res) => {
  try {
    const { userId } = req.query
    const currentUserId = req.user.id

    // Пользователь может видеть только свои заказы
    const queryUserId = userId ? parseInt(userId) : currentUserId

    if (queryUserId !== currentUserId && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Недостаточно прав' })
    }

    db.all(
      `SELECT o.*, 
       (SELECT json_group_array(
         json_object('productId', oi.product_id, 'quantity', oi.quantity, 'price', oi.price)
       )) as items
       FROM orders o
       LEFT JOIN order_items oi ON o.id = oi.order_id
       WHERE o.user_id = ?
       GROUP BY o.id
       ORDER BY o.created_at DESC`,
      [queryUserId],
      (err, orders) => {
        if (err) {
          console.error('Ошибка получения заказов:', err)
          return res.status(500).json({ message: 'Ошибка сервера' })
        }

        // Парсим JSON строки items
        const ordersWithItems = orders.map(order => {
          try {
            order.items = order.items ? JSON.parse(order.items) : []
          } catch (e) {
            order.items = []
          }
          return order
        })

        res.json(ordersWithItems)
      }
    )
  } catch (error) {
    console.error('Ошибка получения заказов:', error)
    res.status(500).json({ message: 'Ошибка сервера' })
  }
})

// Получение заказа по ID
router.get('/:id', authenticateToken, (req, res) => {
  try {
    const { id } = req.params

    db.get('SELECT * FROM orders WHERE id = ?', [id], (err, order) => {
      if (err) {
        console.error('Ошибка получения заказа:', err)
        return res.status(500).json({ message: 'Ошибка сервера' })
      }

      if (!order) {
        return res.status(404).json({ message: 'Заказ не найден' })
      }

      // Проверяем права доступа
      if (order.user_id !== req.user.id && req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Недостаточно прав' })
      }

      // Получаем элементы заказа
      db.all(
        'SELECT * FROM order_items WHERE order_id = ?',
        [id],
        (err, items) => {
          if (err) {
            return res.status(500).json({ message: 'Ошибка сервера' })
          }

          res.json({
            ...order,
            items: items.map(item => ({
              productId: item.product_id,
              quantity: item.quantity,
              price: item.price
            }))
          })
        }
      )
    })
  } catch (error) {
    console.error('Ошибка получения заказа:', error)
    res.status(500).json({ message: 'Ошибка сервера' })
  }
})

// Обновление статуса заказа (только для администраторов)
router.put('/:id/status', authenticateToken, (req, res) => {
  try {
    const { id } = req.params
    const { status } = req.body

    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Требуются права администратора' })
    }

    const allowedStatuses = ['created', 'processing', 'shipped', 'delivered', 'cancelled']
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: 'Некорректный статус' })
    }

    db.run(
      'UPDATE orders SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [status, id],
      function(err) {
        if (err) {
          console.error('Ошибка обновления статуса:', err)
          return res.status(500).json({ message: 'Ошибка обновления статуса' })
        }

        if (this.changes === 0) {
          return res.status(404).json({ message: 'Заказ не найден' })
        }

        db.get('SELECT * FROM orders WHERE id = ?', [id], (err, order) => {
          if (err) {
            return res.status(500).json({ message: 'Ошибка получения заказа' })
          }
          res.json(order)
        })
      }
    )
  } catch (error) {
    console.error('Ошибка обновления статуса:', error)
    res.status(500).json({ message: 'Ошибка сервера' })
  }
})

module.exports = router

