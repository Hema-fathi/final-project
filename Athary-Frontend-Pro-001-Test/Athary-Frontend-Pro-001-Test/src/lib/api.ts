import axios, { type InternalAxiosRequestConfig, type AxiosError } from 'axios';
import { env } from './env';
import { tokenStorage } from './token-storage';

const api = axios.create({
  baseURL: env.VITE_API_BASE_URL,
  timeout: 15000,
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (value: unknown) => void;
  reject: (reason?: unknown) => void;
}> = [];

const processQueue = (error: unknown) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(undefined);
    }
  });
  failedQueue = [];
};

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = tokenStorage.getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then(() => api(originalRequest))
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const refreshToken = tokenStorage.getRefreshToken();
        if (!refreshToken) throw new Error('No refresh token available');
        const refreshResponse = await axios.post<{ accessToken: string; refreshToken: string }>(
          `${env.VITE_API_BASE_URL}/auth/refresh`,
          { refreshToken }
        );
        if (refreshResponse.data.accessToken) {
          tokenStorage.setTokens(refreshResponse.data.accessToken, refreshResponse.data.refreshToken);
          originalRequest.headers.Authorization = `Bearer ${refreshResponse.data.accessToken}`;
        }
        processQueue(null);
        return api(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError);
        tokenStorage.clear();
        if (window.location.pathname !== '/auth') {
          window.location.href = '/auth';
        }
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    const status = error.response?.status;
    const data = error.response?.data as any;
    const message = data?.message || data?.error || error.message;

    if (status) {
      console.error(`API Error [${status}]: ${message}`);
    }

    // If the profile no longer exists in the database (e.g. wiped DB), log them out
    if (status === 404 && originalRequest.url?.includes('/profile/me')) {
      tokenStorage.clear();
      if (window.location.pathname !== '/auth') {
        window.location.href = '/auth';
      }
    }

    return Promise.reject(error);
  },
);

export default api;

