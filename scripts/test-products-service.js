const http = require('http')

console.log('🔍 Проверка Products Service...\n')

// Проверка health endpoint
const options = {
  hostname: 'localhost',
  port: 4002,
  path: '/health',
  method: 'GET',
  timeout: 3000
}

const req = http.request(options, (res) => {
  let data = ''
  
  res.on('data', (chunk) => {
    data += chunk
  })
  
  res.on('end', () => {
    if (res.statusCode === 200) {
      console.log('✅ Products Service работает!')
      console.log('📊 Ответ:', data)
      
      // Проверяем /api/products
      const productsReq = http.request({
        hostname: 'localhost',
        port: 4002,
        path: '/api/products',
        method: 'GET',
        timeout: 3000
      }, (productsRes) => {
        let productsData = ''
        productsRes.on('data', (chunk) => { productsData += chunk })
        productsRes.on('end', () => {
          try {
            const products = JSON.parse(productsData)
            console.log(`\n📦 Товаров в БД: ${products.length}`)
            if (products.length > 0) {
              console.log('✅ Товары загружены успешно!')
            } else {
              console.log('⚠️  БД пустая. Запустите: npm run init:all')
            }
          } catch (e) {
            console.log('⚠️  Ошибка парсинга ответа:', productsData)
          }
          process.exit(0)
        })
      })
      
      productsReq.on('error', (err) => {
        console.log('❌ Ошибка запроса товаров:', err.message)
        process.exit(1)
      })
      
      productsReq.on('timeout', () => {
        console.log('❌ Timeout при запросе товаров')
        productsReq.destroy()
        process.exit(1)
      })
      
      productsReq.end()
    } else {
      console.log(`❌ Сервис вернул код: ${res.statusCode}`)
      process.exit(1)
    }
  })
})

req.on('error', (err) => {
  if (err.code === 'ECONNREFUSED') {
    console.log('❌ Products Service не запущен!')
    console.log('\n💡 Решение:')
    console.log('   1. Убедитесь, что сервис запущен: npm run dev')
    console.log('   2. Проверьте логи в консоли')
    console.log('   3. Проверьте, что порт 4002 свободен')
  } else {
    console.log('❌ Ошибка подключения:', err.message)
  }
  process.exit(1)
})

req.on('timeout', () => {
  console.log('❌ Timeout при подключении к сервису')
  req.destroy()
  process.exit(1)
})

req.end()

