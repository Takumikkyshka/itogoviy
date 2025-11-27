import { useState, useEffect } from 'react'
import { productsAPI } from '../api/products'

function Admin() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    stock: '',
  })

  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = async () => {
    try {
      setLoading(true)
      const data = await productsAPI.getProducts()
      setProducts(data)
    } catch (err) {
      console.error('Ошибка загрузки товаров:', err)
      // Моковые данные для демонстрации
      setProducts([
        {
          id: 1,
          title: 'Клавиатура mchose jet75',
          description: 'Высококачественные датчики Холла',
          price: 9000,
          stock: 10,
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingProduct) {
        await productsAPI.updateProduct(editingProduct.id, formData)
      } else {
        await productsAPI.createProduct(formData)
      }
      setShowForm(false)
      setEditingProduct(null)
      setFormData({ title: '', description: '', price: '', stock: '' })
      loadProducts()
    } catch (err) {
      console.error('Ошибка сохранения товара:', err)
      alert('Ошибка сохранения товара')
    }
  }

  const handleEdit = (product) => {
    setEditingProduct(product)
    setFormData({
      title: product.title,
      description: product.description,
      price: product.price.toString(),
      stock: product.stock.toString(),
    })
    setShowForm(true)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Удалить товар?')) return
    try {
      await productsAPI.deleteProduct(id)
      loadProducts()
    } catch (err) {
      console.error('Ошибка удаления товара:', err)
      alert('Ошибка удаления товара')
    }
  }

  return (
    <div style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h2 className="textcolor">Панель администратора</h2>
        <button
          onClick={() => {
            setShowForm(!showForm)
            setEditingProduct(null)
            setFormData({ title: '', description: '', price: '', stock: '' })
          }}
          className="submit-btn"
          style={{ width: 'auto', padding: '10px 20px' }}
        >
          {showForm ? 'Отмена' : 'Добавить товар'}
        </button>
      </div>

      {showForm && (
        <div style={{
          background: 'white',
          borderRadius: '15px',
          padding: '30px',
          marginBottom: '30px',
          boxShadow: '0 5px 20px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ color: '#1E90FF', marginBottom: '20px' }}>
            {editingProduct ? 'Редактировать товар' : 'Новый товар'}
          </h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Название:</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Описание:</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="form-input"
                required
                rows="4"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Цена:</label>
              <input
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="form-input"
                required
                min="0"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Количество:</label>
              <input
                type="number"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                className="form-input"
                required
                min="0"
              />
            </div>
            <button type="submit" className="submit-btn">
              {editingProduct ? 'Сохранить' : 'Создать'}
            </button>
          </form>
        </div>
      )}

      <div>
        <h3 style={{ color: '#1E90FF', marginBottom: '20px' }}>Список товаров</h3>
        {loading ? (
          <p>Загрузка...</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {products.map((product) => (
              <div
                key={product.id}
                style={{
                  background: 'white',
                  borderRadius: '15px',
                  padding: '20px',
                  boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div>
                  <h4>{product.title}</h4>
                  <p style={{ color: '#666', marginTop: '5px' }}>{product.description}</p>
                  <p style={{ color: '#1E90FF', marginTop: '10px' }}>
                    {product.price} руб. | В наличии: {product.stock}
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    onClick={() => handleEdit(product)}
                    style={{
                      background: '#1E90FF',
                      color: 'white',
                      border: 'none',
                      padding: '8px 15px',
                      borderRadius: '5px',
                      cursor: 'pointer'
                    }}
                  >
                    Редактировать
                  </button>
                  <button
                    onClick={() => handleDelete(product.id)}
                    style={{
                      background: '#ff4444',
                      color: 'white',
                      border: 'none',
                      padding: '8px 15px',
                      borderRadius: '5px',
                      cursor: 'pointer'
                    }}
                  >
                    Удалить
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Admin

