const path = require('path')
const { initDatabase, db, closeDatabase } = require(path.join(__dirname, '..', 'services', 'products-service', 'database'))

const newProducts = [
  {
    title: 'Игровые наушники с микрофоном',
    description: 'Высококачественные игровые наушники с шумоподавлением и встроенным микрофоном. Объемный звук 7.1 для полного погружения в игру.',
    price: 5500,
    stock: 18,
    image: '/assets/imgs/mchosek7ultra.webp',
    category: 'Аксессуары'
  },
  {
    title: 'Веб-камера Full HD 1080p',
    description: 'Профессиональная веб-камера с автофокусом и встроенным микрофоном. Идеальна для видеозвонков, стриминга и видеоконференций.',
    price: 4500,
    stock: 22,
    image: '/assets/imgs/mchosejet75.webp',
    category: 'Аксессуары'
  },
  {
    title: 'USB-концентратор 4 порта',
    description: 'Компактный USB-концентратор с 4 портами USB 3.0. Питание от сети для стабильной работы всех подключенных устройств.',
    price: 1200,
    stock: 35,
    image: '/assets/imgs/mchosek7ultra.webp',
    category: 'Аксессуары'
  }
]

async function addProducts() {
  try {
    await initDatabase()
    
    console.log('Добавление новых товаров...')
    
    const stmt = db.prepare(`
      INSERT INTO products (title, description, price, stock, image, category)
      VALUES (?, ?, ?, ?, ?, ?)
    `)
    
    newProducts.forEach((product) => {
      stmt.run([
        product.title,
        product.description,
        product.price,
        product.stock,
        product.image,
        product.category
      ])
    })
    
    stmt.finalize((err) => {
      if (err) {
        console.error('Ошибка добавления товаров:', err)
      } else {
        console.log(`✅ Добавлено ${newProducts.length} новых товаров`)
      }
      closeDatabase().then(() => process.exit(0))
    })
  } catch (error) {
    console.error('Ошибка:', error)
    closeDatabase().then(() => process.exit(1))
  }
}

addProducts()

