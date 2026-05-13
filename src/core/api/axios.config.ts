import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import type { ApiResponse } from "./api.types"

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || '/api',
    timeout: 10000,
    headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('rc_token')
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

api.interceptors.response.use(
    (response) => response,
    (error: AxiosError<ApiResponse>) => {
        const message =
            error.response?.data?.error ||
            error.response?.data?.errors ||
            error.message ||
            'Error de conexión'

        if (error.response?.status === 401) {
            localStorage.removeItem('rc_token')
            localStorage.removeItem('rc_user')
            window.location.href = '/login'
        }

        return Promise.reject(message)
    }
)

export default api