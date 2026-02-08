import axios from 'axios'

const API_BASE = 'http://localhost:8000/api'

export const api = {
  products: {
    list: () => axios.get(`${API_BASE}/products`),
    get: (id) => axios.get(`${API_BASE}/products/${id}`),
    create: (data) => axios.post(`${API_BASE}/products`, data),
    update: (id, data) => axios.put(`${API_BASE}/products/${id}`, data),
    delete: (id) => axios.delete(`${API_BASE}/products/${id}`)
  },
  orders: {
    list: () => axios.get(`${API_BASE}/orders`),
    get: (id) => axios.get(`${API_BASE}/orders/${id}`),
    create: (userId, data) => axios.post(`${API_BASE}/orders?user_id=${userId}`, data)
  },
  users: {
    register: (data) => axios.post(`${API_BASE}/users/register`, data),
    get: (id) => axios.get(`${API_BASE}/users/${id}`)
  }
}
