import axios from 'axios'

const AUTH_URL = import.meta.env.VITE_AUTH_URL || 'http://localhost:3000'

const authApi = axios.create({
  baseURL: AUTH_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
})

export const authService = {
  async login({ telefono, password }) {
    const { data } = await authApi.post('/auth/login', { telefono, password })
    return data
  },
  async register({ nombre, telefono, password }) {
    const { data } = await authApi.post('/auth/registro', { nombre, telefono, password })
    return data
  },
  async me(token) {
    const { data } = await authApi.get('/auth/me', {
      headers: { Authorization: `Bearer ${token}` },
    })
    return data
  },
}
