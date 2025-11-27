require('dotenv').config()
const { initDatabase, db, closeDatabase } = require('./database')

const products = [
  {
    title: 'Клавиатура mchose jet75',
    description: 'Высококачественные датчики Холла обеспечивают точное линейное считывание, сверхвысокую чувствительность и исключительную отзывчивость. Идеальный выбор для геймеров и профессионалов.',
    price: 9000,
    stock: 15,
    image: '/assets/imgs/mchosejet75.webp',
    category: 'Клавиатуры'
  },
  {
    title: 'Компьютерная мышь mchose k7 ultra',
    description: 'Сверхлёгкая беспроводная игровая мышь MCHOSE K7 Ultra - это идеальный выбор для тех, кто любит играть в компьютерные игры. Она обладает максимальным разрешением датчика 42000 DPI, что позволяет вам быстро перемещаться по экрану и точно контролировать курсор.',
    price: 8500,
    stock: 20,
    image: '/assets/imgs/mchosek7ultra.webp',
    category: 'Мыши'
  },
  {
    title: 'Игровая клавиатура RGB механическая',
    description: 'Механическая клавиатура с RGB подсветкой, переключателями Cherry MX, полноразмерная раскладка. Идеальна для игр и работы.',
    price: 12000,
    stock: 10,
    image: '/assets/imgs/mchosejet75.webp',
    category: 'Клавиатуры'
  },
  {
    title: 'Беспроводная мышь Logitech MX Master 3',
    description: 'Эргономичная беспроводная мышь для продуктивной работы. Высокая точность, долгая работа от батареи, поддержка нескольких устройств.',
    price: 7500,
    stock: 25,
    image: '/assets/imgs/mchosek7ultra.webp',
    category: 'Мыши'
  },
  {
    title: 'Игровой коврик для мыши XXL',
    description: 'Большой игровой коврик с прорезиненной основой. Идеален для точных движений мыши в играх.',
    price: 1500,
    stock: 50,
    image: '/assets/imgs/mchosejet75.webp',
    category: 'Аксессуары'
  },
  {
    title: 'Механическая клавиатура 60%',
    description: 'Компактная механическая клавиатура без цифрового блока. Идеальна для путешествий и экономии места на столе.',
    price: 8000,
    stock: 12,
    image: '/assets/imgs/mchosejet75.webp',
    category: 'Клавиатуры'
  },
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

async function init() {
  try {
    await initDatabase()
    
    // Проверяем, есть ли уже товары
    db.get('SELECT COUNT(*) as count FROM products', async (err, result) => {
      if (err) {
        console.error('Ошибка проверки товаров:', err)
        await closeDatabase()
        process.exit(1)
      }
      
      if (result.count === 0) {
        console.log('Добавление начальных товаров...')
        
        const stmt = db.prepare(`
          INSERT INTO products (title, description, price, stock, image, category)
          VALUES (?, ?, ?, ?, ?, ?)
        `)
        
        products.forEach((product) => {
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
            console.log(`Добавлено ${products.length} товаров`)
          }
          closeDatabase().then(() => process.exit(0))
        })
      } else if (result.count < products.length) {
        // Если товаров меньше, чем должно быть, добавляем недостающие
        console.log(`В БД есть ${result.count} товаров, добавляем недостающие...`)
        
        // Проверяем, какие товары уже есть
        db.all('SELECT title FROM products', (err, existingProducts) => {
          if (err) {
            console.error('Ошибка проверки товаров:', err)
            closeDatabase().then(() => process.exit(0))
            return
          }
          
          const existingTitles = existingProducts.map(p => p.title)
          const newProducts = products.filter(p => !existingTitles.includes(p.title))
          
          if (newProducts.length > 0) {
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
                console.log(`Добавлено ${newProducts.length} новых товаров`)
              }
              closeDatabase().then(() => process.exit(0))
            })
          } else {
            console.log('Все товары уже добавлены')
            closeDatabase().then(() => process.exit(0))
          }
        })
      } else {
        console.log(`В БД уже есть ${result.count} товаров`)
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

