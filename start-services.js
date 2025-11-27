#!/usr/bin/env node

/**
 * Скрипт для запуска всех микросервисов
 * Использование: node start-services.js
 */

const { spawn } = require('child_process')
const path = require('path')

const services = [
  { name: 'Auth Service', dir: 'services/auth-service', port: 4001 },
  { name: 'Products Service', dir: 'services/products-service', port: 4002 },
  { name: 'Orders Service', dir: 'services/orders-service', port: 4003 },
]

console.log('🚀 Запуск всех микросервисов...\n')

const processes = services.map(service => {
  const servicePath = path.join(__dirname, service.dir)
  
  console.log(`📦 Запуск ${service.name} на порту ${service.port}...`)
  
  const proc = spawn('npm', ['start'], {
    cwd: servicePath,
    stdio: 'inherit',
    shell: true
  })

  proc.on('error', (err) => {
    console.error(`❌ Ошибка запуска ${service.name}:`, err)
  })

  return { name: service.name, process: proc }
})

// Обработка завершения
process.on('SIGINT', () => {
  console.log('\n🛑 Остановка всех сервисов...')
  processes.forEach(({ process: proc }) => {
    proc.kill()
  })
  process.exit(0)
})

console.log('\n✅ Все сервисы запущены!')
console.log('Нажмите Ctrl+C для остановки\n')

