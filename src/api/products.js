import axios from 'axios'

const API_URL = import.meta.env.VITE_PRODUCTS_API_URL || 'http://localhost:4002/api'

const productsApi = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Добавляем токен к запросам
productsApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const productsAPI = {
  getProducts: async (params = {}) => {
    try {
      const response = await productsApi.get('/products', { params })
      return response.data
    } catch (error) {
      if (error.code === 'ECONNREFUSED') {
        throw new Error('Сервис товаров недоступен. Убедитесь, что сервис запущен.')
      }
      throw new Error(error.response?.data?.message || 'Ошибка получения товаров')
    }
  },

  getProduct: async (id) => {
    try {
      const response = await productsApi.get(`/products/${id}`)
      return response.data
    } catch (error) {
      if (error.code === 'ECONNREFUSED') {
        throw new Error('Сервис товаров недоступен. Убедитесь, что сервис запущен.')
      }
      throw new Error(error.response?.data?.message || 'Ошибка получения товара')
    }
  },

  createProduct: async (productData) => {
    try {
      const response = await productsApi.post('/products', productData)
      return response.data
    } catch (error) {
      if (error.code === 'ECONNREFUSED') {
        throw new Error('Сервис товаров недоступен. Убедитесь, что сервис запущен.')
      }
      throw new Error(error.response?.data?.message || 'Ошибка создания товара')
    }
  },

  updateProduct: async (id, productData) => {
    try {
      const response = await productsApi.put(`/products/${id}`, productData)
      return response.data
    } catch (error) {
      if (error.code === 'ECONNREFUSED') {
        throw new Error('Сервис товаров недоступен. Убедитесь, что сервис запущен.')
      }
      throw new Error(error.response?.data?.message || 'Ошибка обновления товара')
    }
  },

  deleteProduct: async (id) => {
    try {
      const response = await productsApi.delete(`/products/${id}`)
      return response.data
    } catch (error) {
      if (error.code === 'ECONNREFUSED') {
        throw new Error('Сервис товаров недоступен. Убедитесь, что сервис запущен.')
      }
      throw new Error(error.response?.data?.message || 'Ошибка удаления товара')
    }
  },
}

