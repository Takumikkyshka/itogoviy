import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { removeFromCart, updateQuantity, clearCart } from '../store/slices/cartSlice'
import { ordersAPI } from '../api/orders'

function Cart() {
  const { items } = useSelector((state) => state.cart)
  const { user, isAuthenticated } = useSelector((state) => state.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [address, setAddress] = useState('')
  const [loading, setLoading] = useState(false)

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const handleRemove = (productId) => {
    dispatch(removeFromCart(productId))
  }

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity > 0) {
      dispatch(updateQuantity({ productId, quantity: newQuantity }))
    }
  }

  const handleCheckout = async () => {
    if (!isAuthenticated || !user) {
      navigate('/login')
      return
    }

    if (!user.id) {
      alert('Ошибка: пользователь не найден. Пожалуйста, войдите снова.')
      navigate('/login')
      return
    }

    if (!address.trim()) {
      alert('Пожалуйста, укажите адрес доставки')
      return
    }

    try {
      setLoading(true)
      const orderData = {
        userId: user.id,
        items: items.map(item => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.price,
        })),
        total: total,
        address: address,
      }

      await ordersAPI.createOrder(orderData)
      dispatch(clearCart())
      alert('Заказ успешно оформлен!')
      navigate('/')
    } catch (error) {
      console.error('Ошибка оформления заказа:', error)
      const errorMessage = error.message || 'Ошибка оформления заказа. Попробуйте позже.'
      alert(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  if (items.length === 0) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <h2 className="textcolor">Корзина пуста</h2>
        <button 
          onClick={() => navigate('/')}
          style={{
            marginTop: '20px',
            background: 'linear-gradient(135deg, #1E90FF, #00BFFF)',
            color: 'white',
            border: 'none',
            padding: '15px 30px',
            borderRadius: '25px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          Перейти к покупкам
        </button>
      </div>
    )
  }

  return (
    <div style={{ padding: '40px', maxWidth: '1000px', margin: '0 auto' }}>
      <h2 className="textcolor" style={{ marginBottom: '30px' }}>Корзина</h2>
      
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
        <div style={{ flex: '2', minWidth: '400px' }}>
          {items.map((item) => (
            <div 
              key={item.productId}
              style={{
                background: 'white',
                borderRadius: '15px',
                padding: '20px',
                marginBottom: '20px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
                display: 'flex',
                gap: '20px',
                alignItems: 'center'
              }}
            >
              <div style={{ flex: '1' }}>
                <h3>{item.title}</h3>
                <p style={{ color: '#1E90FF', fontSize: '18px', marginTop: '10px' }}>
                  {item.price} руб. × {item.quantity} = {item.price * item.quantity} руб.
                </p>
              </div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <button
                  onClick={() => handleQuantityChange(item.productId, item.quantity - 1)}
                  style={{
                    background: '#1E90FF',
                    color: 'white',
                    border: 'none',
                    padding: '5px 15px',
                    borderRadius: '5px',
                    cursor: 'pointer'
                  }}
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() => handleQuantityChange(item.productId, item.quantity + 1)}
                  style={{
                    background: '#1E90FF',
                    color: 'white',
                    border: 'none',
                    padding: '5px 15px',
                    borderRadius: '5px',
                    cursor: 'pointer'
                  }}
                >
                  +
                </button>
                <button
                  onClick={() => handleRemove(item.productId)}
                  style={{
                    background: '#ff4444',
                    color: 'white',
                    border: 'none',
                    padding: '5px 15px',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    marginLeft: '10px'
                  }}
                >
                  Удалить
                </button>
              </div>
            </div>
          ))}
        </div>

        <div style={{ flex: '1', minWidth: '300px' }}>
          <div style={{
            background: 'white',
            borderRadius: '15px',
            padding: '20px',
            boxShadow: '0 5px 20px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ color: '#1E90FF', marginBottom: '20px' }}>Оформление заказа</h3>
            <div className="form-group">
              <label className="form-label">Адрес доставки:</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="form-input"
                placeholder="Введите адрес доставки"
              />
            </div>
            <div style={{ marginTop: '20px', marginBottom: '20px' }}>
              <h3>Итого: <span style={{ color: '#1E90FF' }}>{total} руб.</span></h3>
            </div>
            <button
              onClick={handleCheckout}
              disabled={loading}
              className="submit-btn"
            >
              {loading ? 'Оформление...' : 'Оформить заказ'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart

