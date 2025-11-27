require('dotenv').config()
const { initDatabase, closeDatabase } = require('./database')
const bcrypt = require('bcryptjs')

async function init() {
  try {
    await initDatabase()
    
    // Создаем тестового администратора
    const { db } = require('./database')
    const adminEmail = 'admin@example.com'
    const adminPassword = 'admin123'
    const adminName = 'Администратор'
    
    // Проверяем, существует ли уже админ
    db.get('SELECT id FROM users WHERE email = ?', [adminEmail], async (err, user) => {
      if (err) {
        console.error('Ошибка проверки администратора:', err)
        await closeDatabase()
        process.exit(1)
      }
      
      if (!user) {
        const passwordHash = await bcrypt.hash(adminPassword, 10)
        db.run(
          'INSERT INTO users (email, password_hash, name, role) VALUES (?, ?, ?, ?)',
          [adminEmail, passwordHash, adminName, 'admin'],
          async (err) => {
            if (err) {
              console.error('Ошибка создания администратора:', err)
            } else {
              console.log('Администратор создан:')
              console.log('Email:', adminEmail)
              console.log('Пароль:', adminPassword)
            }
            await closeDatabase()
            process.exit(0)
          }
        )
      } else {
        console.log('Администратор уже существует')
        await closeDatabase()
        process.exit(0)
      }
    })
  } catch (error) {
    console.error('Ошибка инициализации:', error)
    await closeDatabase()
    process.exit(1)
  }
}

init()

