import axios from 'axios'

const API_URL = import.meta.env.VITE_ORDERS_API_URL || 'http://localhost:4003/api'

const ordersApi = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Добавляем токен к запросам
ordersApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const ordersAPI = {
  createOrder: async (orderData) => {
    try {
      const response = await ordersApi.post('/orders', orderData)
      return response.data
    } catch (error) {
      if (error.code === 'ECONNREFUSED') {
        throw new Error('Сервис заказов недоступен. Убедитесь, что сервис запущен.')
      }
      throw new Error(error.response?.data?.message || 'Ошибка создания заказа')
    }
  },

  getOrders: async (userId) => {
    try {
      const response = await ordersApi.get('/orders', { params: { userId } })
      return response.data
    } catch (error) {
      if (error.code === 'ECONNREFUSED') {
        throw new Error('Сервис заказов недоступен. Убедитесь, что сервис запущен.')
      }
      throw new Error(error.response?.data?.message || 'Ошибка получения заказов')
    }
  },

  getOrder: async (id) => {
    try {
      const response = await ordersApi.get(`/orders/${id}`)
      return response.data
    } catch (error) {
      if (error.code === 'ECONNREFUSED') {
        throw new Error('Сервис заказов недоступен. Убедитесь, что сервис запущен.')
      }
      throw new Error(error.response?.data?.message || 'Ошибка получения заказа')
    }
  },

  updateOrderStatus: async (id, status) => {
    try {
      const response = await ordersApi.put(`/orders/${id}/status`, { status })
      return response.data
    } catch (error) {
      if (error.code === 'ECONNREFUSED') {
        throw new Error('Сервис заказов недоступен. Убедитесь, что сервис запущен.')
      }
      throw new Error(error.response?.data?.message || 'Ошибка обновления статуса заказа')
    }
  },
}

