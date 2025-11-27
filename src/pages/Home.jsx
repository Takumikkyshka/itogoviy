import { useState, useEffect } from 'react'
import { productsAPI } from '../api/products'
import ProductCard from '../components/ProductCard'

function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await productsAPI.getProducts()
      if (data && data.length > 0) {
        setProducts(data)
      } else {
        // Если БД пустая, используем моковые данные
        setProducts([
          {
            id: 1,
            title: 'Клавиатура mchose jet75',
            description: 'Высококачественные датчики Холла обеспечивают точное линейное считывание, сверхвысокую чувствительность и исключительную отзывчивость.',
            price: 9000,
            stock: 10,
            image: '/assets/imgs/mchosejet75.webp'
          },
          {
            id: 2,
            title: 'Компьютерная мышь mchose k7 ultra',
            description: 'Сверхлёгкая беспроводная игровая мышь MCHOSE K7 Ultra - это идеальный выбор для тех, кто любит играть в компьютерные игры.',
            price: 8500,
            stock: 15,
            image: '/assets/imgs/mchosek7ultra.webp'
          },
        ])
      }
    } catch (err) {
      const errorMessage = err.message || 'Ошибка загрузки товаров'
      setError(errorMessage)
      console.error('Ошибка загрузки товаров:', err)
      
      // Используем моковые данные при ошибке
      setProducts([
        {
          id: 1,
          title: 'Клавиатура mchose jet75',
          description: 'Высококачественные датчики Холла обеспечивают точное линейное считывание, сверхвысокую чувствительность и исключительную отзывчивость.',
          price: 9000,
          stock: 10,
          image: '/assets/imgs/mchosejet75.webp'
        },
        {
          id: 2,
          title: 'Компьютерная мышь mchose k7 ultra',
          description: 'Сверхлёгкая беспроводная игровая мышь MCHOSE K7 Ultra - это идеальный выбор для тех, кто любит играть в компьютерные игры.',
          price: 8500,
          stock: 15,
          image: '/assets/imgs/mchosek7ultra.webp'
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="products"><h2>Загрузка...</h2></div>
  }

  if (error && products.length === 0) {
    return (
      <div className="products" style={{ padding: '40px', textAlign: 'center' }}>
        <h2 className="textcolor" style={{ marginBottom: '20px' }}>{error}</h2>
        <p style={{ color: '#666', marginBottom: '20px' }}>
          Проверьте, что Products Service запущен на порту 4002
        </p>
        <p style={{ color: '#666' }}>
          Откройте: <a href="http://localhost:4002/health" target="_blank" rel="noopener noreferrer">http://localhost:4002/health</a>
        </p>
      </div>
    )
  }

  return (
    <section className="products">
      <h2 className="textcolor">Популярные товары</h2>
      {error && (
        <div style={{
          background: '#fff3cd',
          border: '1px solid #ffc107',
          borderRadius: '8px',
          padding: '15px',
          margin: '20px auto',
          maxWidth: '600px',
          textAlign: 'center'
        }}>
          <strong style={{ color: '#856404' }}>⚠️ {error}</strong>
          <p style={{ color: '#856404', marginTop: '10px', fontSize: '14px' }}>
            Используются демонстрационные данные. Убедитесь, что Products Service запущен.
          </p>
        </div>
      )}
      <div>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}

export default Home

