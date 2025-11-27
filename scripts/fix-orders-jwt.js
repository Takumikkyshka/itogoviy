const { execSync } = require('child_process')
const path = require('path')
const fs = require('fs')

const ordersServicePath = path.join(__dirname, '..', 'services', 'orders-service')

console.log('🔧 Исправление установки jsonwebtoken в orders-service...\n')

// Проверяем наличие node_modules/jsonwebtoken
const jwtPath = path.join(ordersServicePath, 'node_modules', 'jsonwebtoken')
if (fs.existsSync(jwtPath)) {
  console.log('✅ jsonwebtoken найден в node_modules')
} else {
  console.log('❌ jsonwebtoken НЕ найден, устанавливаем...')
  
  try {
    execSync('npm install jsonwebtoken', {
      cwd: ordersServicePath,
      stdio: 'inherit',
      shell: true
    })
    console.log('✅ jsonwebtoken установлен')
  } catch (error) {
    console.error('❌ Ошибка установки:', error.message)
    process.exit(1)
  }
}

// Проверяем package.json
const packageJsonPath = path.join(ordersServicePath, 'package.json')
if (fs.existsSync(packageJsonPath)) {
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'))
  if (!packageJson.dependencies || !packageJson.dependencies.jsonwebtoken) {
    console.log('⚠️  jsonwebtoken не указан в package.json, добавляем...')
    if (!packageJson.dependencies) {
      packageJson.dependencies = {}
    }
    packageJson.dependencies.jsonwebtoken = '^9.0.2'
    fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2))
    console.log('✅ package.json обновлен')
  } else {
    console.log('✅ jsonwebtoken указан в package.json')
  }
}

console.log('\n✅ Готово! Перезапустите сервис: npm run dev')

