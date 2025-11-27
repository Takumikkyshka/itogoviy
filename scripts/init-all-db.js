const { execSync } = require('child_process')
const path = require('path')
const fs = require('fs')

const services = [
  { name: 'auth-service', script: 'init-db' },
  { name: 'products-service', script: 'init-db' },
  { name: 'orders-service', script: 'init-db' }
]

console.log('🗄️  Инициализация всех баз данных...\n')

services.forEach(({ name, script }) => {
  const servicePath = path.join(__dirname, '..', 'services', name)
  
  if (!fs.existsSync(servicePath)) {
    console.error(`❌ Директория ${servicePath} не найдена`)
    return
  }

  console.log(`📊 Инициализация БД для ${name}...`)
  
  try {
    execSync(`npm run ${script}`, {
      cwd: servicePath,
      stdio: 'inherit',
      shell: true
    })
    console.log(`✅ ${name} - БД инициализирована\n`)
  } catch (error) {
    console.error(`❌ Ошибка инициализации БД для ${name}:`, error.message)
  }
})

console.log('✅ Все базы данных инициализированы!')

