import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import type { ApiResponse } from './api.types';
import { ApiError } from './api.error';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10_000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem('rc_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiResponse>) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('rc_token');
      localStorage.removeItem('rc_user');
      window.dispatchEvent(new CustomEvent('rc:unauthorized'));
    }

    const responseData = error.response?.data;

    const message =
      responseData?.error ??
      error.message ??
      'Error de conexión con el servidor';

    const fieldErrors: Record<string, string[]> = responseData?.errors ?? {};

    const statusCode = error.response?.status ?? 0;

    return Promise.reject(new ApiError(message, fieldErrors, statusCode));
  },
);

export default api;