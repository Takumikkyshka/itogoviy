const fs = require('fs')
const path = require('path')

const services = [
  { name: 'Auth Service', dir: 'services/auth-service', files: ['server.js', 'package.json', 'database.js'] },
  { name: 'Products Service', dir: 'services/products-service', files: ['server.js', 'package.json', 'database.js'] },
  { name: 'Orders Service', dir: 'services/orders-service', files: ['server.js', 'package.json', 'database.js'] },
]

console.log('🔍 Проверка структуры сервисов...\n')

let allOk = true

services.forEach(service => {
  const servicePath = path.join(__dirname, '..', service.dir)
  
  console.log(`📁 ${service.name}:`)
  
  // Проверка директории
  if (!fs.existsSync(servicePath)) {
    console.error(`   ❌ Директория не найдена: ${service.dir}`)
    allOk = false
    return
  }
  
  // Проверка файлов
  service.files.forEach(file => {
    const filePath = path.join(servicePath, file)
    if (fs.existsSync(filePath)) {
      console.log(`   ✅ ${file}`)
    } else {
      console.error(`   ❌ ${file} не найден`)
      allOk = false
    }
  })
  
  // Проверка node_modules
  const nodeModulesPath = path.join(servicePath, 'node_modules')
  if (fs.existsSync(nodeModulesPath)) {
    console.log(`   ✅ node_modules установлены`)
  } else {
    console.warn(`   ⚠️  node_modules не найдены`)
    console.log(`      Запустите: cd ${service.dir} && npm install`)
    allOk = false
  }
  
  // Проверка package.json
  const packageJsonPath = path.join(servicePath, 'package.json')
  if (fs.existsSync(packageJsonPath)) {
    try {
      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'))
      if (packageJson.scripts && packageJson.scripts.start) {
        console.log(`   ✅ package.json корректен`)
      } else {
        console.error(`   ❌ package.json не содержит скрипт start`)
        allOk = false
      }
    } catch (e) {
      console.error(`   ❌ Ошибка чтения package.json: ${e.message}`)
      allOk = false
    }
  }
  
  console.log('')
})

if (allOk) {
  console.log('✅ Все сервисы готовы к запуску!')
  process.exit(0)
} else {
  console.log('❌ Обнаружены проблемы. Исправьте их перед запуском.')
  console.log('\n💡 Решение:')
  console.log('   1. Установите зависимости: npm run install:all')
  console.log('   2. Инициализируйте БД: npm run init:all')
  console.log('   3. Запустите проект: npm run dev')
  process.exit(1)
}

