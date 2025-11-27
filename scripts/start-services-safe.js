const { spawn } = require('child_process')
const path = require('path')
const fs = require('fs')

const services = [
  { name: 'Auth Service', dir: 'services/auth-service', port: 4001 },
  { name: 'Products Service', dir: 'services/products-service', port: 4002 },
  { name: 'Orders Service', dir: 'services/orders-service', port: 4003 },
]

console.log('🔍 Проверка сервисов перед запуском...\n')

// Проверяем наличие node_modules в каждом сервисе
services.forEach(service => {
  const servicePath = path.join(__dirname, '..', service.dir)
  const nodeModulesPath = path.join(servicePath, 'node_modules')
  
  if (!fs.existsSync(servicePath)) {
    console.error(`❌ Директория ${service.dir} не найдена!`)
    process.exit(1)
  }
  
  if (!fs.existsSync(nodeModulesPath)) {
    console.warn(`⚠️  ${service.name}: node_modules не найдены`)
    console.log(`   Запустите: npm run install:all`)
    console.log(`   Или: cd ${service.dir} && npm install\n`)
  } else {
    console.log(`✅ ${service.name}: зависимости установлены`)
  }
})

console.log('\n🚀 Запуск сервисов...\n')

const processes = services.map(service => {
  const servicePath = path.join(__dirname, '..', service.dir)
  
  console.log(`📦 Запуск ${service.name} на порту ${service.port}...`)
  
  const proc = spawn('npm', ['start'], {
    cwd: servicePath,
    stdio: 'inherit',
    shell: true,
    env: { ...process.env }
  })

  proc.on('error', (err) => {
    console.error(`❌ Ошибка запуска ${service.name}:`, err.message)
    console.error(`   Проверьте, что зависимости установлены: cd ${service.dir} && npm install`)
  })

  proc.on('exit', (code) => {
    if (code !== 0 && code !== null) {
      console.error(`❌ ${service.name} завершился с кодом ${code}`)
    }
  })

  return { name: service.name, process: proc, port: service.port }
})

// Обработка завершения
process.on('SIGINT', () => {
  console.log('\n🛑 Остановка всех сервисов...')
  processes.forEach(({ process: proc }) => {
    proc.kill('SIGINT')
  })
  setTimeout(() => {
    processes.forEach(({ process: proc }) => {
      proc.kill('SIGTERM')
    })
    process.exit(0)
  }, 2000)
})

console.log('\n✅ Сервисы запускаются...')
console.log('   Нажмите Ctrl+C для остановки\n')

