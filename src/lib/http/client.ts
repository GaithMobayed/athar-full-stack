import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import { useAuthStore } from "@/lib/store/authStore";

// ─── Axios instance ───────────────────────────────────────────────────────────

const http = axios.create({
  baseURL: "/api",
  withCredentials: true, // sends HTTP-only cookie on every request
  headers: { "Content-Type": "application/json" },
});

// ─── Request interceptor — attach access token ────────────────────────────────

http.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = useAuthStore.getState().accessToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ─── Refresh state — prevents concurrent refresh races ───────────────────────

let isRefreshing = false;
let refreshQueue: Array<(token: string) => void> = [];

function processQueue(newToken: string) {
  refreshQueue.forEach((resolve) => resolve(newToken));
  refreshQueue = [];
}

// ─── Response interceptor — silent refresh on 401 ────────────────────────────

http.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    // Only intercept 401s that haven't already been retried
    if (error.response?.status !== 401 || originalRequest._retry) {
      return Promise.reject(error);
    }

    // Don't try to refresh if the failing request IS the refresh endpoint
    if (originalRequest.url?.includes("/auth/refresh")) {
      useAuthStore.getState().clearSession();
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    // If a refresh is already in flight, queue this request
    if (isRefreshing) {
      return new Promise<string>((resolve) => {
        refreshQueue.push(resolve);
      }).then((newToken) => {
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return http(originalRequest);
      });
    }

    isRefreshing = true;

    try {
      // Cookie is sent automatically (withCredentials: true)
      const { data } = await http.post<{
        success: boolean;
        data: { accessToken: string; user: import("@/lib/store/authStore").AuthUser };
      }>("/auth/refresh");

      const { accessToken, user } = data.data;
      useAuthStore.getState().setSession(accessToken, user);
      processQueue(accessToken);

      originalRequest.headers.Authorization = `Bearer ${accessToken}`;
      return http(originalRequest);
    } catch {
      // Refresh failed — session is truly expired
      useAuthStore.getState().clearSession();
      refreshQueue = [];
      return Promise.reject(error);
    } finally {
      isRefreshing = false;
    }
  }
);

export default http;
