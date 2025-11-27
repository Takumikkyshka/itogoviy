const http = require('http')

const services = [
  { name: 'Auth Service', port: 4001, path: '/health' },
  { name: 'Products Service', port: 4002, path: '/health' },
  { name: 'Orders Service', port: 4003, path: '/health' },
]

function checkService(service) {
  return new Promise((resolve) => {
    const options = {
      hostname: 'localhost',
      port: service.port,
      path: service.path,
      method: 'GET',
      timeout: 2000
    }

    const req = http.request(options, (res) => {
      let data = ''
      res.on('data', (chunk) => { data += chunk })
      res.on('end', () => {
        resolve({ 
          name: service.name, 
          port: service.port, 
          status: 'ok',
          response: data 
        })
      })
    })

    req.on('error', (err) => {
      resolve({ 
        name: service.name, 
        port: service.port, 
        status: 'error',
        error: err.message 
      })
    })

    req.on('timeout', () => {
      req.destroy()
      resolve({ 
        name: service.name, 
        port: service.port, 
        status: 'timeout',
        error: 'Timeout' 
      })
    })

    req.end()
  })
}

async function checkAllServices() {
  console.log('🔍 Проверка доступности сервисов...\n')
  
  const results = await Promise.all(services.map(checkService))
  
  results.forEach((result) => {
    if (result.status === 'ok') {
      console.log(`✅ ${result.name} (порт ${result.port}) - работает`)
    } else {
      console.log(`❌ ${result.name} (порт ${result.port}) - ${result.error || 'недоступен'}`)
    }
  })
  
  const allOk = results.every(r => r.status === 'ok')
  
  if (!allOk) {
    console.log('\n⚠️  Некоторые сервисы недоступны.')
    console.log('Убедитесь, что все сервисы запущены: npm run dev')
    process.exit(1)
  } else {
    console.log('\n✅ Все сервисы работают!')
    process.exit(0)
  }
}

checkAllServices()

