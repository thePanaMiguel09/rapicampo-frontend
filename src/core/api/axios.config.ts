import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import type { ApiResponse } from './api.types';
import { ApiError } from './api.error';

const BASE_URL = import.meta.env.VITE_API_URL || '/api';

// Instancia principal con interceptores
const api = axios.create({
    baseURL: BASE_URL,
    timeout: 10_000,
    headers: { 'Content-Type': 'application/json' },
});

// Instancia sin interceptores exclusiva para refrescar el token.
// Evita bucles infinitos cuando el access token expira.
const refreshApi = axios.create({
    baseURL: BASE_URL,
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
    async (error: AxiosError<ApiResponse>) => {
        const original = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

        if (error.response?.status === 401 && !original._retry) {
            const refreshToken = localStorage.getItem('rc_refresh_token');

            if (refreshToken) {
                original._retry = true;
                try {
                    const { data } = await refreshApi.post<ApiResponse<{ accessToken: string; refreshToken: string }>>(
                        '/auth/refresh',
                        { refreshToken },
                    );

                    const newAccess = data.data?.accessToken;
                    const newRefresh = data.data?.refreshToken;

                    if (newAccess && newRefresh) {
                        localStorage.setItem('rc_token', newAccess);
                        localStorage.setItem('rc_refresh_token', newRefresh);
                        original.headers.Authorization = `Bearer ${newAccess}`;
                        return api(original);
                    }
                } catch {
                    // El refresh falló — sesión expirada
                }
            }

            localStorage.removeItem('rc_token');
            localStorage.removeItem('rc_user');
            localStorage.removeItem('rc_refresh_token');
            window.dispatchEvent(new CustomEvent('rc:unauthorized'));
        }

        const responseData = error.response?.data;
        const message =
            responseData?.error ?? error.message ?? 'Error de conexión con el servidor';
        const fieldErrors: Record<string, string[]> = responseData?.errors ?? {};
        const statusCode = error.response?.status ?? 0;

        return Promise.reject(new ApiError(message, fieldErrors, statusCode));
    },
);

export default api;
