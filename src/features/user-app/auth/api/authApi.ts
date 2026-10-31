import http from "@/lib/http/client";
import type { AuthUser } from "@/lib/store/authStore";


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


export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
}


export const authApi = {
  login: (credentials: LoginCredentials) =>
    http.post<AuthResponse>("/auth/user-signin", credentials).then((r) => r.data),

  register: (credentials: RegisterCredentials) =>
    http.post<AuthResponse>("/auth/register", credentials).then((r) => r.data),

  refresh: () =>
    http.post<AuthResponse>("/auth/refresh").then((r) => r.data),

  logout: () =>
    http.post<LogoutResponse>("/auth/logout").then((r) => r.data),
};
