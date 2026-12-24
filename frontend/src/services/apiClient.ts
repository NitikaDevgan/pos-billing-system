import axios from 'axios';
import { authToken } from './authToken';

declare module 'axios' {
  interface AxiosRequestConfig { retryStartedAt?: number }
}

export const apiClient = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000/api/v1', headers: { 'Content-Type': 'application/json' } });

apiClient.interceptors.request.use((config) => {
  const token = authToken.get();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// The free Render backend sleeps when idle and can take a couple of minutes to wake. Until then requests fail
// with no readable response or a gateway error, so keep retrying reads for a while before giving up.
// Only GETs are retried: repeating a POST could create the same order twice.
const RETRY_DELAY_MS = 3000;
const RETRY_WINDOW_MS = 240000;
const GATEWAY_ERRORS = [502, 503, 504];

apiClient.interceptors.response.use(undefined, async (error) => {
  if (!axios.isAxiosError(error) || !error.config || axios.isCancel(error)) return Promise.reject(error);
  const { config, response } = error;
  const isWaking = !response || GATEWAY_ERRORS.includes(response.status);
  if (config.method !== 'get' || !isWaking || !navigator.onLine) return Promise.reject(error);
  const startedAt = config.retryStartedAt ?? Date.now();
  if (Date.now() - startedAt > RETRY_WINDOW_MS) return Promise.reject(error);
  config.retryStartedAt = startedAt;
  await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
  return apiClient.request(config);
});

let onUnauthorized: (() => void) | undefined;
/** Lets the auth layer react (log out) when the server rejects the current token. */
export function setUnauthorizedHandler(handler: (() => void) | undefined) { onUnauthorized = handler; }

apiClient.interceptors.response.use(undefined, (error) => {
  if (axios.isAxiosError(error) && error.response?.status === 401 && authToken.get()) {
    authToken.clear();
    onUnauthorized?.();
  }
  return Promise.reject(error);
});

/** Envelope returned by every backend endpoint: `{ success, data }`. */
export interface ApiResponse<T> {
  success: boolean;
  data: T;
}

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) return `Can't reach the server at ${apiClient.defaults.baseURL}. Is the backend running?`;
    return error.response.data?.message ?? error.message;
  }
  return error instanceof Error ? error.message : 'Something went wrong.';
}
