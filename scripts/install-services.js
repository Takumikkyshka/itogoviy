const { execSync } = require('child_process')
const path = require('path')
const fs = require('fs')

const services = [
  'auth-service',
  'products-service',
  'orders-service'
]

console.log('📦 Установка зависимостей для всех сервисов...\n')

services.forEach(service => {
  const servicePath = path.join(__dirname, '..', 'services', service)
  
  if (!fs.existsSync(servicePath)) {
    console.error(`❌ Директория ${servicePath} не найдена`)
    return
  }

  console.log(`📥 Установка зависимостей для ${service}...`)
  
  try {
    // Проверяем package.json на наличие jsonwebtoken
    const packageJsonPath = path.join(servicePath, 'package.json')
    if (fs.existsSync(packageJsonPath)) {
      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'))
      if (packageJson.dependencies && packageJson.dependencies.jsonwebtoken) {
        console.log(`   Установка jsonwebtoken...`)
        execSync('npm install jsonwebtoken', {
          cwd: servicePath,
          stdio: 'inherit',
          shell: true
        })
      }
    }
    
    execSync('npm install', {
      cwd: servicePath,
      stdio: 'inherit',
      shell: true
    })
    console.log(`✅ ${service} - зависимости установлены\n`)
  } catch (error) {
    console.error(`❌ Ошибка установки зависимостей для ${service}:`, error.message)
  }
})

console.log('✅ Все зависимости установлены!')

