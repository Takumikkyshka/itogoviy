import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { productsAPI } from '../api/products'
import { addToCart } from '../store/slices/cartSlice'

function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    loadProduct()
  }, [id])

  const loadProduct = async () => {
    try {
      setLoading(true)
      const data = await productsAPI.getProduct(id)
      setProduct(data)
    } catch (err) {
      console.error(err)
      // Моковые данные для демонстрации
      setProduct({
        id: parseInt(id),
        title: 'Клавиатура mchose jet75',
        description: 'Высококачественные датчики Холла обеспечивают точное линейное считывание, сверхвысокую чувствительность и исключительную отзывчивость.',
        price: 9000,
        stock: 10,
        image: '/assets/imgs/mchosejet75.webp'
      })
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = () => {
    dispatch(addToCart({
      productId: product.id,
      quantity: quantity,
      price: product.price,
      title: product.title,
    }))
    navigate('/cart')
  }

  if (loading) {
    return <div className="products"><h2>Загрузка...</h2></div>
  }

  if (!product) {
    return <div className="products"><h2>Товар не найден</h2></div>
  }

  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
        <div style={{ flex: '1', minWidth: '300px' }}>
          <img 
            src={product.image || '/assets/imgs/mchosejet75.webp'} 
            alt={product.title}
            style={{ width: '100%', borderRadius: '15px' }}
          />
        </div>
        <div style={{ flex: '1', minWidth: '300px' }}>
          <h1 style={{ color: '#1E90FF', marginBottom: '20px' }}>{product.title}</h1>
          <p style={{ marginBottom: '20px', lineHeight: '1.6' }}>{product.description}</p>
          <div style={{ marginBottom: '20px' }}>
            <b style={{ color: '#1E90FF', fontSize: '24px' }}>{product.price} рублей</b>
            <p>В наличии: {product.stock} шт.</p>
          </div>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '10px' }}>Количество:</label>
            <input
              type="number"
              min="1"
              max={product.stock}
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
              style={{ padding: '10px', borderRadius: '8px', border: '2px solid rgba(30, 144, 255, 0.2)', width: '100px' }}
            />
          </div>
          <button 
            onClick={handleAddToCart}
            style={{
              background: 'linear-gradient(135deg, #1E90FF, #00BFFF)',
              color: 'white',
              border: 'none',
              padding: '15px 30px',
              borderRadius: '25px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              width: '100%'
            }}
          >
            Добавить в корзину
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail

