import http from "@/lib/http/client";
import type { AuthUser } from "@/lib/store/authStore";

// ─── Response shapes ──────────────────────────────────────────────────────────

export interface AuthResponse {
  success: boolean;
  data: {
    accessToken: string;
    user: AuthUser;
  };
}

export interface LogoutResponse {
  success: boolean;
  data: { message: string };
}

export interface MeResponse {
  success: boolean;
  data: {
    user: AuthUser & { createdAt: string; updatedAt: string };
  };
}

// ─── Request shapes ───────────────────────────────────────────────────────────

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
}

// ─── API object ───────────────────────────────────────────────────────────────

export const authApi = {
  /** POST /api/auth/user-signin */
  login: (credentials: LoginCredentials) =>
    http.post<AuthResponse>("/auth/user-signin", credentials).then((r) => r.data),

  /** POST /api/auth/register */
  register: (credentials: RegisterCredentials) =>
    http.post<AuthResponse>("/auth/register", credentials).then((r) => r.data),

  /** POST /api/auth/admin-signin */
  adminLogin: (credentials: LoginCredentials) =>
    http.post<AuthResponse>("/auth/admin-signin", credentials).then((r) => r.data),

  /** POST /api/auth/refresh — cookie sent automatically */
  refresh: () =>
    http.post<AuthResponse>("/auth/refresh").then((r) => r.data),

  /** POST /api/auth/logout */
  logout: () =>
    http.post<LogoutResponse>("/auth/logout").then((r) => r.data),

  /** GET /api/admin/me */
  me: () =>
    http.get<MeResponse>("/admin/me").then((r) => r.data),
};
