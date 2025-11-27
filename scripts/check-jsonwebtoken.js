const fs = require('fs')
const path = require('path')

const services = ['auth-service', 'products-service', 'orders-service']

console.log('🔍 Проверка наличия jsonwebtoken в сервисах...\n')

services.forEach(service => {
  const servicePath = path.join(__dirname, '..', 'services', service)
  const nodeModulesPath = path.join(servicePath, 'node_modules', 'jsonwebtoken')
  const packageJsonPath = path.join(servicePath, 'package.json')
  
  console.log(`📦 ${service}:`)
  
  // Проверка в node_modules
  if (fs.existsSync(nodeModulesPath)) {
    console.log('   ✅ jsonwebtoken установлен в node_modules')
  } else {
    console.log('   ❌ jsonwebtoken НЕ найден в node_modules')
  }
  
  // Проверка в package.json
  if (fs.existsSync(packageJsonPath)) {
    try {
      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'))
      if (packageJson.dependencies && packageJson.dependencies.jsonwebtoken) {
        console.log('   ✅ jsonwebtoken указан в package.json')
      } else {
        console.log('   ⚠️  jsonwebtoken НЕ указан в package.json')
      }
    } catch (e) {
      console.log('   ❌ Ошибка чтения package.json')
    }
  }
  
  console.log('')
})

console.log('💡 Если jsonwebtoken не установлен, выполните:')
console.log('   cd services/products-service && npm install jsonwebtoken')
console.log('   cd services/orders-service && npm install jsonwebtoken')

