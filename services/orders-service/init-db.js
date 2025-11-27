require('dotenv').config()
const { initDatabase, closeDatabase } = require('./database')

async function init() {
  try {
    await initDatabase()
    console.log('База данных заказов инициализирована')
    await closeDatabase()
    process.exit(0)
  } catch (error) {
    console.error('Ошибка инициализации:', error)
    await closeDatabase()
    process.exit(1)
  }
}

init()

